import { cn } from 'cn';
import { ComponentType, ReactElement } from 'react';
import {
    IconProps,
    InstagramIcon,
    LinkedInIcon,
    TwitchIcon,
    YouTubeIcon,
} from '@/components/icons/social-icons';
import Link from '@/components/link';
import { buttonVariants } from '@/components/ui/button';

interface SocialMediaLink {
    href: string;
    title: string;
    icon: ComponentType<IconProps>;
}

export const socialMediaLinks: SocialMediaLink[] = [
    {
        href: 'https://www.youtube.com/@nilshindermann',
        title: 'YouTube',
        icon: YouTubeIcon,
    },
    {
        href: 'https://www.instagram.com/nilshindermann',
        title: 'Instagram',
        icon: InstagramIcon,
    },
    {
        href: 'https://twitch.com/nilshindermann',
        title: 'Twitch',
        icon: TwitchIcon,
    },
    {
        href: 'https://www.linkedin.com/in/nilshindermann',
        title: 'LinkedIn',
        icon: LinkedInIcon,
    },
];

export default function SocialMediaLinks(): ReactElement {
    return (
        <nav aria-label="Social Media">
            <ul className="-mx-2.5 flex">
                {socialMediaLinks.map(({ href, title, icon: Icon }) => (
                    <li key={href}>
                        <Link
                            href={href}
                            title={title}
                            aria-label={title}
                            className={cn(
                                buttonVariants({ variant: 'ghost' }),
                                'size-11',
                            )}
                        >
                            <Icon className="size-6" />
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
