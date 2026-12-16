export const sources = ["direct", "google", "bing", "chatgpt", "perplexity", "claude", "gemini", "other"] as const;
export type Source = typeof sources[number];

export function referralSource(referrer: string): Source {
  if (!referrer) return "direct";
  const host = new URL(referrer).hostname;
  const domains: [string, Source][] = [
    ["chatgpt.com", "chatgpt"], ["chat.openai.com", "chatgpt"], ["perplexity.ai", "perplexity"],
    ["claude.ai", "claude"], ["gemini.google.com", "gemini"], ["bing.com", "bing"],
    ["google.com", "google"], ["google.co.in", "google"], ["google.co.uk", "google"],
  ];
  return domains.find(([domain]) => host === domain || host.endsWith("." + domain))?.[1] ?? "other";
}
