import { ReactElement } from 'react';
import ScrambledText from '@/components/contact/scrambled-text';
import { postalAddress } from '@/data/contact';
import { scramble } from '@/lib/scramble';

/** Street and city that are hidden from bots */
export default function PostalAddress(): ReactElement {
    return (
        <>
            <ScrambledText
                glyphs={scramble(postalAddress.street)}
                label="Strasse anzeigen"
            />
            <br />
            <ScrambledText
                glyphs={scramble(postalAddress.city)}
                label="Ort anzeigen"
            />
        </>
    );
}
