import { geocacheFinds } from '@/data/geocaching';

export interface Hobby {
    name: string;
    description: string;
    href: string;
    linkLabel: string;
}

export const hobbies: Array<Hobby> = [
    {
        name: 'Orientierungslauf',
        description:
            'Seit 2012 laufe ich mit Karte und Kompass durch den Wald. Ich bin Mitglied bei der OLG Stäfa.',
        href: '/orienteering',
        linkLabel: 'Meine Saisons',
    },
    {
        name: 'Geocaching',
        description: `Seit Mai 2018 suche ich Caches, hauptsächlich in der Schweiz. Über ${geocacheFinds} habe ich schon gefunden.`,
        href: '/geocaching',
        linkLabel: 'Meine Statistiken',
    },
    {
        name: 'Fotografie',
        description:
            'In meiner Freizeit fotografiere ich gerne. Einige Fotos poste ich auf Instagram.',
        href: 'https://l.nilsh.ch/ig',
        linkLabel: 'Zu den Fotos',
    },
];
