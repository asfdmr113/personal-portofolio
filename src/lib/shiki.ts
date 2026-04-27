import { codeToHtml } from "shiki";

export async function renderHighlightedCode(code: string, lang: string) {
  return codeToHtml(code, {
    lang,
    theme: "github-dark-default"
  });
}
