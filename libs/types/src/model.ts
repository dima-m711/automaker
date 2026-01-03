/**
 * Model alias mapping for Claude models (Anthropic API)
 */
export const CLAUDE_MODEL_MAP: Record<string, string> = {
  haiku: 'claude-haiku-4-5-20251001',
  sonnet: 'claude-sonnet-4-5-20250929',
  opus: 'claude-opus-4-5-20251101',
} as const;

/**
 * Model alias mapping for AWS Bedrock
 * Uses cross-region inference (us. prefix) for availability in all AWS regions
 */
export const BEDROCK_MODEL_MAP: Record<string, string> = {
  haiku: 'us.anthropic.claude-haiku-4-5-v2:0',
  sonnet: 'us.anthropic.claude-sonnet-4-5-v2:0',
  opus: 'us.anthropic.claude-opus-4-5-v2:0',
} as const;

/**
 * Determine if AWS Bedrock should be used based on environment variable
 */
export function shouldUseBedrock(): boolean {
  return process.env.USE_BEDROCK === '1';
}

/**
 * Get the appropriate model map based on provider
 * Returns Bedrock model map if USE_BEDROCK=1, otherwise Anthropic model map
 */
export function getModelMap(): Record<string, string> {
  return shouldUseBedrock() ? BEDROCK_MODEL_MAP : CLAUDE_MODEL_MAP;
}

/**
 * Default models per provider
 */
export const DEFAULT_MODELS = {
  claude: 'claude-opus-4-5-20251101',
} as const;

export type ModelAlias = keyof typeof CLAUDE_MODEL_MAP;

/**
 * AgentModel - Alias for ModelAlias for backward compatibility
 * Represents available Claude models: "opus" | "sonnet" | "haiku"
 */
export type AgentModel = ModelAlias;
