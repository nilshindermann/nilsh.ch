export interface CareerStation {
    period: string;
    title: string;
    company?: string;
}

// Newest first
export const careerStations: Array<CareerStation> = [
    {
        period: 'Seit April 2026',
        title: 'Softwareentwickler',
        company: 'OS Works AG',
    },
    {
        period: 'Juni 2025 – März 2026',
        title: 'Auszeit',
    },
    {
        period: 'Januar – Mai 2025',
        title: 'Militärdienst',
    },
    {
        period: 'August – Dezember 2024',
        title: 'Softwareentwickler',
        company: 'Uster Technologies AG',
    },
    {
        period: '2020 – 2024',
        title: 'Lehre als Informatiker EFZ Applikationsentwicklung',
        company: 'Uster Technologies AG',
    },
];
