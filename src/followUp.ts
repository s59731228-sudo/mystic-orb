import type { FollowUpGeneratorParams, MysticFollowUp } from './types';
import { FOLLOW_UP_VISUALS } from './themes';

/**
 * Build the AI prompt for generating a follow-up question.
 * Exported so consumers can use their own AI backend with our prompt.
 */
export function buildFollowUpPrompt(params: FollowUpGeneratorParams): string {
  const themeIds = Object.keys(FOLLOW_UP_VISUALS).join('/');
  return `你是制服美學的「道」的探問者。不是量化數據，是觸碰客戶說不出口的那層直覺。

客戶行業：${params.context || '未知'}
剛才的主題：${params.themeName}
問題：${params.question}
客戶回答：「${params.answer}」

根據客戶的回答，生成一個延伸問題。要求：
1. 從回答中抓住一個微妙的線索（用詞、語氣、意象）
2. 順著那個線索往更深處問，但不要直白
3. 問題要像閒聊，不像問卷
4. 隱隱指向一個具體的設計選擇（色系/材質/剪裁/氛圍），但不說破
5. 最多 40 字

回傳 JSON：{"question":"延伸問題","related_theme":"最相關的主題ID(${themeIds})"}`;
}

/**
 * Parse AI JSON response into a MysticFollowUp.
 * Works with any AI backend — just pass the raw JSON string.
 */
export function parseFollowUpResponse(
  jsonStr: string,
  fallbackThemeId: string,
  themeName: string,
): MysticFollowUp | null {
  try {
    const result = JSON.parse(jsonStr);
    const relatedTheme: string = result.related_theme || fallbackThemeId;
    const visual = FOLLOW_UP_VISUALS[relatedTheme] || FOLLOW_UP_VISUALS[fallbackThemeId];
    if (!visual) return null;
    return {
      question: result.question,
      themeName: themeName + (relatedTheme !== fallbackThemeId ? ` → ${relatedTheme}` : ''),
      icon: visual.icon,
      color: visual.color,
    };
  } catch {
    return null;
  }
}

/**
 * Create a follow-up generator from a simple text→text AI function.
 * This is the bridge between your AI backend and the MysticOrb.
 *
 * @example
 * ```ts
 * import { createFollowUpGenerator } from 'mystic-orb';
 *
 * const generator = createFollowUpGenerator(async (prompt) => {
 *   const res = await callGeminiFlash(prompt);
 *   return res.text;
 * });
 * ```
 */
export function createFollowUpGenerator(
  callAI: (prompt: string) => Promise<string>,
) {
  return async (params: FollowUpGeneratorParams) => {
    const prompt = buildFollowUpPrompt(params);
    try {
      const raw = await callAI(prompt);
      return parseFollowUpResponse(raw, params.themeId, params.themeName);
    } catch (e) {
      console.warn('[MysticOrb] Follow-up generation failed:', e);
      return null;
    }
  };
}
