import {
    Camera,
    Code,
    Compass,
    Gamepad2,
    LucideIcon,
    MapPin,
    Timer,
    User,
} from 'lucide-react';
import { geocacheFinds } from '@/data/geocaching';

export interface Destination {
    href: string;
    name: string;
    description: string;
    icon: LucideIcon;
}

/** Pages that the landing page links to */
export const destinations: Array<Destination> = [
    {
        href: '/about',
        name: 'Über mich',
        description: 'Werdegang, Skills und Hobbys',
        icon: User,
    },
    {
        href: '/orienteering',
        name: 'Orientierungslauf',
        description: 'Seit 2012 mit Karte und Kompass im Wald',
        icon: Compass,
    },
    {
        href: '/geocaching',
        name: 'Geocaching',
        description: `Über ${geocacheFinds} gefundene Caches`,
        icon: MapPin,
    },
    {
        href: 'https://l.nilsh.ch/ig',
        name: 'Fotografie',
        description: 'Einige meiner Fotos auf Instagram',
        icon: Camera,
    },
    {
        href: '/projects',
        name: 'Projekte',
        description: 'Was ich programmiert habe',
        icon: Code,
    },
    {
        href: '/games',
        name: 'Games',
        description: 'Vom Covid Game bis Drag Droppy',
        icon: Gamepad2,
    },
    {
        href: '/countdown',
        name: 'Countdown',
        description: 'Wie lange es noch dauert bis Weihnachten',
        icon: Timer,
    },
];
