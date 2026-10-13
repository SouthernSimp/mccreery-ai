export const clamp = (value) => Math.max(0, Math.min(1, value));
export const filmProgress = (top, height, viewport) => clamp(-top / Math.max(1, height - viewport));
export const lerp = (value, target, amount = .2) => value + (target - value) * clamp(amount);
export const pointerOffset = (progress, x, y, enabled) => enabled ? Math.max(-1, Math.min(1, x + y * .35)) * .22 * Math.sin(Math.PI * clamp(progress)) : 0;
// Which two sky shapes the scroll sits between (index of the first) and how far along, 0..1.
// The shape holds still around the middle of each section and morphs in between.
export function shapeAt(centers, center) {
  let k = 0;
  while (k < centers.length - 1 && center >= centers[k + 1]) k++;
  if (k >= centers.length - 1) return [centers.length - 2, 1];
  const t = clamp((clamp((center - centers[k]) / (centers[k + 1] - centers[k])) - .28) / .44);
  return [k, t * t * (3 - 2 * t)];
}
export async function sendBrief(brief, request = fetch) {
  const response = await request('https://os.mccreery.ai/api/contact', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: brief.name, email: brief.email, message: `Desired outcome: ${brief.outcome}\n\nCurrent friction: ${brief.friction}`, source: 'mccreery.ai' }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.detail || 'Your brief could not be sent. Please try again or email Nate.');
  return result.message || 'Your brief has been sent. I’ll be in touch.';
}
