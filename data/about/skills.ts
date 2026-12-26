export interface SkillCategory {
    category: string;
    skills: Array<string>;
}

export const skillCategories: Array<SkillCategory> = [
    {
        category: 'Programmiersprachen',
        skills: ['TypeScript', 'JavaScript', 'C#', 'Java', 'SQL', 'HTML & CSS'],
    },
    {
        category: 'Frameworks & Libraries',
        skills: [
            'ASP.NET Core',
            'Entity Framework',
            'WPF',
            'Next.js',
            'React',
            'Tailwind CSS',
        ],
    },
    {
        category: 'Tools & Plattformen',
        skills: [
            'Git',
            'Docker',
            'Azure DevOps',
            'Cloudflare',
            'Visual Studio',
            'JetBrains IDEs',
        ],
    },
];
