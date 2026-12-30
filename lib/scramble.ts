export interface Glyph {
    /** Position of the character in the text */
    position: number;
    /** The character as CSS string, e.g. `"\68"` for `h` */
    content: string;
}

const toCssString = (character: string): string =>
    `"\\${character.codePointAt(0)!.toString(16)}"`;

const fromCssString = (content: string): string =>
    String.fromCodePoint(parseInt(content.slice(2, -1), 16));

/** Splits a text into characters in random order */
export function scramble(text: string): Glyph[] {
    const glyphs = Array.from(text, (character, position) => ({
        position,
        content: toCssString(character),
    }));

    // Fisher-Yates shuffle
    for (let i = glyphs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [glyphs[i], glyphs[j]] = [glyphs[j], glyphs[i]];
    }

    return glyphs;
}

export function unscramble(glyphs: Glyph[]): string {
    return [...glyphs]
        .sort((a, b) => a.position - b.position)
        .map(({ content }) => fromCssString(content))
        .join('');
}
