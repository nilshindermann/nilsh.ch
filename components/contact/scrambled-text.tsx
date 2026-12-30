'use client';

import { cn } from 'cn';
import { CSSProperties, ReactElement, useState } from 'react';
import Link from '@/components/link';
import { Glyph, unscramble } from '@/lib/scramble';

interface ScrambledTextProps {
    /** Never pass the plain text, as props are part of the HTML */
    glyphs: Glyph[];
    /** Describes the button that reveals the text */
    label: string;
    isEmail?: boolean;
}

// The button disappears, so keyboard and screen reader users continue at the text
const focusText = (element: HTMLElement | null): void => element?.focus();

/**
 * Text that visitors can read, even without JavaScript, but that is not in the
 * HTML. The characters are in random order and only put in place by CSS. A
 * click replaces them with the real text, which can be selected and copied.
 */
export default function ScrambledText({
    glyphs,
    label,
    isEmail = false,
}: ScrambledTextProps): ReactElement {
    const [text, setText] = useState<string | null>(null);

    function reveal(): void {
        const plainText = unscramble(glyphs);
        setText(plainText);

        if (isEmail) {
            window.location.assign(`mailto:${plainText}`);
        }
    }

    if (text !== null) {
        return (
            <span ref={focusText} tabIndex={-1} className="outline-none">
                {isEmail ? (
                    <Link href={`mailto:${text}`} target="_self">
                        {text}
                    </Link>
                ) : (
                    text
                )}
            </span>
        );
    }

    return (
        <button
            type="button"
            aria-label={label}
            title={label}
            onClick={reveal}
            className={cn(
                'inline-flex cursor-pointer',
                isEmail &&
                    'text-foreground hover:text-primary font-medium transition-colors',
            )}
        >
            {glyphs.map(({ position, content }) => (
                <span
                    key={position}
                    aria-hidden
                    style={
                        {
                            order: position,
                            '--glyph': content,
                        } as CSSProperties
                    }
                    className={cn(
                        'whitespace-pre before:content-(--glyph)',
                        isEmail &&
                            'decoration-primary underline decoration-2 underline-offset-4',
                    )}
                />
            ))}
        </button>
    );
}
