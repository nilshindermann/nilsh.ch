import Image from 'next/image';
import { ReactElement } from 'react';
import logo from '@/app/assets/nilshindermann_logo.svg';
import ErrorContent, {
    ErrorContentProps,
} from '@/components/error/error-content';
import Link from '@/components/link';

/** Full-screen error page with the logo instead of the navbar and footer */
export default function ErrorPage(props: ErrorContentProps): ReactElement {
    return (
        <div
            data-ui="shadcn"
            className="bg-background text-foreground flex min-h-dvh flex-col overflow-x-clip"
        >
            <div className="mx-auto flex w-full grow flex-col px-6 lg:container lg:px-8">
                <header className="py-8">
                    <Link href="/" className="inline-block">
                        <Image
                            src={logo}
                            alt="Nils Hindermann, zur Startseite"
                            className="h-6 w-auto sm:h-8"
                            loading="eager"
                        />
                    </Link>
                </header>
                <main className="flex grow items-center pt-4 pb-16">
                    <ErrorContent {...props} />
                </main>
            </div>
        </div>
    );
}
