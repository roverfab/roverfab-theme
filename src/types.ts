/** A TextMate token rule, as VS Code reads it from `tokenColors`. */
export interface TokenColor {
  name?: string;
  scope: string | string[];
  settings: {
    foreground?: string;
    background?: string;
    fontStyle?: string;
  };
}

/** A semantic token style: a plain color, or color plus font flags. */
export type SemanticTokenStyle =
  | string
  | {
      foreground?: string;
      bold?: boolean;
      italic?: boolean;
      underline?: boolean;
      strikethrough?: boolean;
    };

/** The subset of VS Code's color-theme schema that Roverfab uses. */
export interface ColorTheme {
  $schema: "vscode://schemas/color-theme";
  name: string;
  type: "dark" | "light";
  /** Workbench and editor colors, keyed by VS Code color id. */
  colors: Record<string, string>;
  tokenColors: TokenColor[];
  semanticHighlighting: boolean;
  semanticTokenColors: Record<string, SemanticTokenStyle>;
}
