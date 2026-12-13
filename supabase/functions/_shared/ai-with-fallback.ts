interface AiCallOptions {
  model?: string;
  messages: Array<{ role: string; content: any }>;
  signal?: AbortSignal;
  customProviderKeys?: Partial<Record<string, string>>;
}

export async function getCustomProviderKeys(serviceSupabase: any): Promise<Record<string, string>> {
  try {
    const { data, error } = await serviceSupabase
      .from("ai_api_keys")
      .select("provider, api_key");

    if (error || !data) {
      console.warn("Failed to load custom AI keys from database:", error?.message);
      return {};
    }

    return data.reduce((acc: Record<string, string>, row: { provider: string; api_key: string }) => {
      if (row.provider && row.api_key) acc[row.provider] = row.api_key;
      return acc;
    }, {});
  } catch {
    return {};
  }
}

export interface AiCallResult {
  content: string;
  provider: string;
  model: string;
  tokens_input: number;
  tokens_output: number;
}

const PROVIDER_CONFIG: Record<string, {
  baseUrl: string;
  defaultModel: string;
  format: "openai" | "anthropic";
  envKey: string;
  supportsOpenAiContentArray?: boolean;
}> = {
  groq: {
    baseUrl: "https://api.groq.com/openai/v1/chat/completions",
    defaultModel: "llama-3.3-70b-versatile",
    format: "openai",
    envKey: "AI_KEY_GROQ",
    supportsOpenAiContentArray: false,
  },
  openai: {
    baseUrl: "https://api.openai.com/v1/chat/completions",
    defaultModel: "gpt-4o-mini",
    format: "openai",
    envKey: "AI_KEY_OPENAI",
    supportsOpenAiContentArray: true,
  },
  openrouter: {
    baseUrl: "https://openrouter.ai/api/v1/chat/completions",
    defaultModel: "google/gemini-2.5-flash",
    format: "openai",
    envKey: "AI_KEY_OPENROUTER",
    supportsOpenAiContentArray: true,
  },
  google: {
    baseUrl: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
    defaultModel: "gemini-2.5-flash",
    format: "openai",
    envKey: "AI_KEY_GOOGLE",
    supportsOpenAiContentArray: true,
  },
  anthropic: {
    baseUrl: "https://api.anthropic.com/v1/messages",
    defaultModel: "claude-sonnet-5-5",
    format: "anthropic",
    envKey: "AI_KEY_ANTHROPIC",
    supportsOpenAiContentArray: false,
  },
};

interface RawApiResult {
  content: string;
  tokens_input: number;
  tokens_output: number;
}

function hasStructuredContent(messages: Array<{ role: string; content: any }>): boolean {
  return messages.some((message) => Array.isArray(message.content));
}

function providerSupportsMessageFormat(providerId: string, messages: Array<{ role: string; content: any }>): boolean {
  const config = PROVIDER_CONFIG[providerId];
  if (!config) return false;
  if (!hasStructuredContent(messages)) return true;
  if (config.format !== "openai") return false;
  return config.supportsOpenAiContentArray === true;
}

function isTransientProviderError(error: Error): boolean {
  const message = error.message || "";
  return (
    message.includes(" 429") ||
    message.includes(" 500") ||
    message.includes(" 502") ||
    message.includes(" 503") ||
    message.includes(" 504") ||
    message.includes("RATE_LIMIT") ||
    message.includes("UNAVAILABLE") ||
    message.includes("temporarily unavailable") ||
    message.includes("overloaded")
  );
}

async function withRetry<T>(operation: () => Promise<T>, shouldRetry: (error: Error) => boolean, attempts = 3): Promise<T> {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      return await operation();
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err));
      lastError = error;

      if (attempt === attempts || !shouldRetry(error)) {
        throw error;
      }

      const waitMs = attempt * 1200;
      console.warn(`Transient AI provider error on attempt ${attempt}/${attempts}: ${error.message}. Retrying in ${waitMs}ms...`);
      await new Promise((resolve) => setTimeout(resolve, waitMs));
    }
  }

  throw lastError ?? new Error("Unknown AI provider error");
}

async function callAnthropicApi(apiKey: string, model: string, messages: Array<{ role: string; content: any }>, signal?: AbortSignal): Promise<RawApiResult> {
  const systemMsg = messages.find((m) => m.role === "system");
  const nonSystemMsgs = messages.filter((m) => m.role !== "system");

  const body: any = {
    model,
    max_tokens: 8192,
    messages: nonSystemMsgs,
  };
  if (systemMsg) body.system = systemMsg.content;

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    signal,
  });

  if (!response.ok) {
    const t = await response.text();
    throw new Error(`Anthropic error ${response.status}: ${t}`);
  }

  const data = await response.json();
  // Join every text block: the first block may be non-text (e.g. thinking).
  const text = Array.isArray(data.content)
    ? data.content
        .filter((b: any) => b?.type === "text" && typeof b.text === "string")
        .map((b: any) => b.text)
        .join("")
    : "";
  if (!text) {
    console.warn(
      `Anthropic returned no text. stop_reason=${data.stop_reason}; block types=${
        Array.isArray(data.content) ? data.content.map((b: any) => b?.type).join(",") : "none"
      }`,
    );
  }
  return {
    content: text,
    tokens_input: data.usage?.input_tokens ?? 0,
    tokens_output: data.usage?.output_tokens ?? 0,
  };
}

async function callOpenAiCompatibleApi(baseUrl: string, apiKey: string, model: string, messages: Array<{ role: string; content: any }>, signal?: AbortSignal): Promise<RawApiResult> {
  const response = await fetch(baseUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ model, messages }),
    signal,
  });

  if (!response.ok) {
    const t = await response.text();
    throw new Error(`API error ${response.status}: ${t}`);
  }

  const data = await response.json();
  return {
    content: data.choices?.[0]?.message?.content || "",
    tokens_input: data.usage?.prompt_tokens ?? 0,
    tokens_output: data.usage?.completion_tokens ?? 0,
  };
}

/** @deprecated Use callAiWithFallbackDetailed for new code */
export async function callAiWithFallback(options: AiCallOptions): Promise<string> {
  const result = await callAiWithFallbackDetailed(options);
  return result.content;
}

export async function callAiWithFallbackDetailed(options: AiCallOptions): Promise<AiCallResult> {
  const customKeys: Record<string, string> = {};
  for (const [providerId, config] of Object.entries(PROVIDER_CONFIG)) {
    const val = Deno.env.get(config.envKey);
    if (val) customKeys[providerId] = val;
  }

  for (const [providerId, apiKey] of Object.entries(options.customProviderKeys || {})) {
    if (apiKey) customKeys[providerId] = apiKey;
  }

  // Try custom providers first: Anthropic is primary, Google is the secondary.
  // Anthropic is skipped automatically for requests it can't handle (e.g. structured
  // image/file content arrays), which then fall through to Google.
  const providerOrder = ["anthropic", "google", "groq", "openai", "openrouter"];
  const availableProviders = providerOrder.filter((p) => customKeys[p]);

  for (const providerId of availableProviders) {
    const config = PROVIDER_CONFIG[providerId];
    if (!config) continue;

    if (!providerSupportsMessageFormat(providerId, options.messages)) {
      console.log(`Skipping custom AI provider ${providerId}: unsupported message format`);
      continue;
    }

    try {
      console.log(`Trying custom AI provider: ${providerId}`);
      const raw = await withRetry(async () => {
        if (config.format === "anthropic") {
          return await callAnthropicApi(customKeys[providerId], config.defaultModel, options.messages, options.signal);
        }
        return await callOpenAiCompatibleApi(config.baseUrl, customKeys[providerId], config.defaultModel, options.messages, options.signal);
      }, isTransientProviderError);

      if (raw.content && raw.content.length > 0) {
        console.log(`Success with custom provider: ${providerId}`);
        return {
          content: raw.content,
          provider: providerId,
          model: config.defaultModel,
          tokens_input: raw.tokens_input,
          tokens_output: raw.tokens_output,
        };
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.warn(`Custom provider ${providerId} failed:`, message);
    }
  }

  // Fallback to Lovable AI
  console.log("Falling back to Lovable AI gateway");
  const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
  if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured and no custom AI keys available");

  const modelName = options.model || "google/gemini-2.5-flash";

  const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${LOVABLE_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: modelName,
      messages: options.messages,
    }),
    signal: options.signal,
  });

  if (!response.ok) {
    if (response.status === 429) throw new Error("RATE_LIMIT");
    if (response.status === 402) throw new Error("INSUFFICIENT_CREDITS");
    const t = await response.text();
    console.error("Lovable AI gateway error:", response.status, t);
    throw new Error("Erro no serviço de IA");
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;
  if (!content) throw new Error("Sem resposta da IA");

  return {
    content,
    provider: "lovable",
    model: modelName,
    tokens_input: data.usage?.prompt_tokens ?? 0,
    tokens_output: data.usage?.completion_tokens ?? 0,
  };
}
