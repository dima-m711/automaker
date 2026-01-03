/**
 * Model resolution utilities for handling model string mapping
 *
 * Provides centralized model resolution logic:
 * - Maps Claude model aliases to full model strings (Anthropic API or AWS Bedrock)
 * - Provides default models per provider
 * - Handles multiple model sources with priority
 * - Supports environment-based provider selection (USE_BEDROCK=1)
 */

import { getModelMap, shouldUseBedrock, DEFAULT_MODELS } from '@automaker/types';

/**
 * Resolve a model key/alias to a full model string
 *
 * Supports both Anthropic API and AWS Bedrock model IDs based on USE_BEDROCK environment variable.
 *
 * @param modelKey - Model key (e.g., "opus", "sonnet", "haiku", or full model ID)
 * @param defaultModel - Fallback model if modelKey is undefined
 * @returns Full model string (Anthropic API or Bedrock format depending on USE_BEDROCK)
 */
export function resolveModelString(
  modelKey?: string,
  defaultModel: string = DEFAULT_MODELS.claude
): string {
  // No model specified - use default
  if (!modelKey) {
    return defaultModel;
  }

  const useBedrock = shouldUseBedrock();

  // Full model string - pass through unchanged
  // Support both Anthropic API format (claude-*) and Bedrock format (us.anthropic.claude-*)
  if (modelKey.includes('claude-')) {
    console.log(
      `[ModelResolver] Using full model string: ${modelKey} (provider: ${
        useBedrock ? 'Bedrock' : 'Anthropic'
      })`
    );
    return modelKey;
  }

  // Look up model alias using environment-appropriate map
  const modelMap = getModelMap();
  const resolved = modelMap[modelKey];

  if (resolved) {
    console.log(
      `[ModelResolver] Resolved model alias: "${modelKey}" -> "${resolved}" (provider: ${
        useBedrock ? 'Bedrock' : 'Anthropic'
      })`
    );
    return resolved;
  }

  // Unknown model key - use default
  console.warn(`[ModelResolver] Unknown model key "${modelKey}", using default: "${defaultModel}"`);
  return defaultModel;
}

/**
 * Get the effective model from multiple sources
 * Priority: explicit model > session model > default
 *
 * @param explicitModel - Explicitly provided model (highest priority)
 * @param sessionModel - Model from session (medium priority)
 * @param defaultModel - Fallback default model (lowest priority)
 * @returns Resolved model string
 */
export function getEffectiveModel(
  explicitModel?: string,
  sessionModel?: string,
  defaultModel?: string
): string {
  return resolveModelString(explicitModel || sessionModel, defaultModel);
}
