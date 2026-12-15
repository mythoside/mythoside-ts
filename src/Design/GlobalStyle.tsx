import { FontFaceRules } from "@/Design/Fonts";
import { Color, Overlay, TextStyle, TextStyles } from "@/Design/Tokens";

const Body = TextStyles[TextStyle.BodyMd];

// The few rules inline styles cannot reach (font faces, pseudo-elements, media queries),
// written from the tokens so no raw value lives in a .css file.
const Rules = `
${FontFaceRules}
*, *::before, *::after { box-sizing: border-box; }
html { color-scheme: dark; }
html, body { margin: 0; background: ${Color.Desk}; color: ${Color.Ink}; }
body {
  font-family: ${Body.fontFamily};
  font-size: ${Body.fontSize}px;
  font-weight: ${Body.fontWeight};
  line-height: ${Body.lineHeight};
}
button, input, textarea, select { font: inherit; color: inherit; }
::selection { background: ${Color.AccentSoft}; color: ${Color.Ink}; }
::placeholder { color: ${Color.InkMuted}; opacity: 1; }
dialog::backdrop { background: ${Overlay.Scrim}; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { transition-duration: 0ms !important; animation-duration: 0ms !important; }
}
`;

export function GlobalStyle() {
  return <style>{Rules}</style>;
}
