import { ReactElement } from 'react';
import ScrambledText from '@/components/contact/scrambled-text';
import { email } from '@/data/contact';
import { scramble } from '@/lib/scramble';

/** Email address that is hidden from bots */
export default function ContactEmail(): ReactElement {
    return (
        <ScrambledText
            glyphs={scramble(email)}
            label="E-Mail schreiben"
            isEmail
        />
    );
}
