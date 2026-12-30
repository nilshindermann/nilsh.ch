import { cn } from 'cn';
import { ReactElement } from 'react';
import Link from '@/components/link';
import { buttonVariants } from '@/components/ui/button';

interface Props {
    variant?: 'default' | 'outline';
}

export default function HomeLink({ variant }: Props): ReactElement {
    return (
        <Link
            href="/"
            className={cn(buttonVariants({ variant }), 'h-11 px-5 text-base')}
        >
            Zurück zum Start
        </Link>
    );
}
