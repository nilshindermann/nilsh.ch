'use client';

import { ReactNode } from 'react';
import dayjs from 'dayjs';
import { useNow } from '@/lib/use-now';

interface Props {
    birthDate: string;
    /** Shown until the page is hydrated */
    initialAge: number;
}

// The page is prerendered, so the age has to be updated in the browser
export default function Age({ birthDate, initialAge }: Props): ReactNode {
    const now = useNow();

    return now === null ? initialAge : dayjs(now).diff(birthDate, 'year');
}
