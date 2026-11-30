type TokenKind = "key" | "str" | "kw" | "punc" | "com";
type Token = [text: string, kind?: TokenKind];

const kindClass: Record<TokenKind, string> = {
  key: "tk-key",
  str: "tk-str",
  kw: "tk-kw",
  punc: "tk-punc",
  com: "tk-com",
};

const lines: Token[][] = [
  [["// Monika Sangar", "com"]],
  [["const ", "kw"], ["developer", "key"], [" = {", "punc"]],
  [["  name", "key"], [": ", "punc"], ['"Monika Sangar"', "str"], [",", "punc"]],
  [["  role", "key"], [": ", "punc"], ['"React Native Developer"', "str"], [",", "punc"]],
  [["  experience", "key"], [": ", "punc"], ['"3+ years"', "str"], [",", "punc"]],
  [["  platforms", "key"], [": [", "punc"], ['"iOS"', "str"], [", ", "punc"], ['"Android"', "str"], ["],", "punc"]],
  [["  languages", "key"], [": [", "punc"], ['"TypeScript"', "str"], [", ", "punc"], ['"JavaScript"', "str"], ["],", "punc"]],
  [["  focus", "key"], [": [", "punc"]],
  [["    ", "punc"], ['"Cross-platform development"', "str"], [",", "punc"]],
  [["    ", "punc"], ['"API & SDK integration"', "str"], [",", "punc"]],
  [["    ", "punc"], ['"State management"', "str"], [",", "punc"]],
  [["    ", "punc"], ['"Performance optimization"', "str"], [",", "punc"]],
  [["  ],", "punc"]],
  [["};", "punc"]],
  [],
  [["export ", "kw"], ["default ", "kw"], ["developer", "key"], [";", "punc"]],
];

/** Decorative code window used in place of a profile photo. */
export default function CodeCard() {
  return (
    <div className="code-card" aria-hidden="true">
      <div className="code-card-bar">
        <span className="code-card-dots">
          <span />
          <span />
          <span />
        </span>
        <span className="code-card-file">developer.ts</span>
      </div>

      <pre className="code-card-body">
        <code>
          {lines.map((tokens, lineIndex) => (
            <span key={lineIndex} style={{ display: "block", minHeight: "1.75em" }}>
              {tokens.map(([text, kind], tokenIndex) => (
                <span key={tokenIndex} className={kind ? kindClass[kind] : undefined}>
                  {text}
                </span>
              ))}
            </span>
          ))}
        </code>
      </pre>

      <div className="code-card-footer">
        <span>
          <span className="status-dot" />
          Mobile engineering
        </span>
        <span>TypeScript</span>
        <span>React Native</span>
        <span>iOS &amp; Android</span>
      </div>
    </div>
  );
}
