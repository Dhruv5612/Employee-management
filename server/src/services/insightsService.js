import { ApiError } from '../utils/ApiError.js';

// Respan hosted gateway (OpenAI-compatible). Only the server-side RESPAN_API_KEY is required;
// provider keys live in the Respan dashboard.
const DEFAULT_GATEWAY_URL = 'https://api.respan.ai/api';
const DEFAULT_MODEL = 'gpt-5.5';
const REQUEST_TIMEOUT_MS = 30000;

const SYSTEM_PROMPT = [
  'You are a people-analytics assistant for an HR team.',
  'Given a workforce headcount report, write a short executive briefing of 3 to 5 sentences.',
  'Highlight concentration risks, status concerns and one concrete recommendation.',
  'Use only the numbers provided and do not invent data.',
].join(' ');

export class InsightsService {
  static isConfigured() {
    return Boolean(process.env.RESPAN_API_KEY);
  }

  static resolveGatewayUrl() {
    // Enterprise deployments point RESPAN_BASE_URL at their own endpoint.
    return (process.env.RESPAN_BASE_URL || DEFAULT_GATEWAY_URL).replace(/\/+$/, '');
  }

  static buildPrompt(summary) {
    const statuses = (summary.statusBreakdown || [])
      .map((status) => `${status.status}: ${status.count}`)
      .join(', ');
    const departments = (summary.deptBreakdown || [])
      .map((dept) => `${dept.departmentName} (${dept.departmentCode}): ${dept.count}`)
      .join('; ');

    return [
      `Total employees: ${summary.totalEmployees ?? 0}`,
      `Status breakdown: ${statuses || 'none'}`,
      `Department breakdown: ${departments || 'none'}`,
      'Write the executive briefing now.',
    ].join('\n');
  }

  static async generateWorkforceInsights(summary) {
    const apiKey = process.env.RESPAN_API_KEY;

    if (!apiKey) {
      throw new ApiError(
        503,
        'AI insights are unavailable: RESPAN_API_KEY is not configured on the server'
      );
    }

    const model = process.env.RESPAN_MODEL || DEFAULT_MODEL;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(`${InsightsService.resolveGatewayUrl()}/v1/chat/completions`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model,
          temperature: 0.3,
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            { role: 'user', content: InsightsService.buildPrompt(summary) },
          ],
        }),
        signal: controller.signal,
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok) {
        const detail = payload?.error?.message || `HTTP ${response.status}`;
        throw new ApiError(502, `Respan gateway request failed: ${detail}`);
      }

      const insight = payload?.choices?.[0]?.message?.content?.trim();

      if (!insight) {
        throw new ApiError(502, 'Respan gateway returned an empty insight');
      }

      return {
        insight,
        model: payload?.model || model,
        usage: payload?.usage || null,
        respanLogId: response.headers.get('x-respan-log-id') || null,
      };
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      if (error.name === 'AbortError') {
        throw new ApiError(504, 'Respan gateway request timed out');
      }
      throw new ApiError(502, `Respan gateway request failed: ${error.message}`);
    } finally {
      clearTimeout(timeout);
    }
  }
}
