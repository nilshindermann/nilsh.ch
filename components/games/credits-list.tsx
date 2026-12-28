import { ReactElement } from 'react';
import GameSection from '@/components/games/game-section';

export interface Credit {
    name: string;
    role: string;
}

export default function CreditsList({
    credits,
}: {
    credits: Array<Credit>;
}): ReactElement {
    return (
        <GameSection
            title="Credits"
            text={<p>Diese Parteien haben zu diesem Spiel beigetragen:</p>}
        >
            <ul className="divide-y border-y">
                {credits.map(({ name, role }) => (
                    <li
                        key={name}
                        className="grid gap-x-8 gap-y-1 py-5 text-lg sm:grid-cols-2"
                    >
                        <span className="font-semibold hyphens-auto">
                            {name}
                        </span>
                        <span className="text-muted-foreground">{role}</span>
                    </li>
                ))}
            </ul>
        </GameSection>
    );
}
