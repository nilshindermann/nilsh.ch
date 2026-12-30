'use client';

import Autoplay, { AutoplayOptionsType } from 'embla-carousel-autoplay';
import { PauseIcon, PlayIcon } from 'lucide-react';
import Image from 'next/image';
import { ReactElement, useEffect, useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    Carousel,
    CarouselApi,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from '@/components/ui/carousel';

export interface GameCarouselSlide {
    href: string;
    alt: string;
}

interface GameCarouselProps {
    slides: GameCarouselSlide[];
}

const autoplayOptions: AutoplayOptionsType = {
    delay: 5000,
    stopOnInteraction: false,
    stopOnMouseEnter: true,
    // Also pause when the pointer is on the buttons below the slides
    rootNode: (slides) => slides.parentElement,
    breakpoints: { '(prefers-reduced-motion: reduce)': { active: false } },
};

export default function GameCarousel({
    slides,
}: GameCarouselProps): ReactElement {
    const [api, setApi] = useState<CarouselApi>();
    const [selected, setSelected] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);

    const plugins = useMemo(
        () => (isPlaying ? [Autoplay(autoplayOptions)] : []),
        [isPlaying],
    );

    useEffect(() => {
        const onSelect = (): void =>
            setSelected(api?.selectedScrollSnap() ?? 0);

        api?.on('select', onSelect);
        return (): void => {
            api?.off('select', onSelect);
        };
    }, [api]);

    return (
        <Carousel
            aria-label="Bilder des Spiels"
            opts={{ loop: true }}
            plugins={plugins}
            setApi={setApi}
            onFocus={() => api?.plugins().autoplay?.stop()}
            onBlur={() => api?.plugins().autoplay?.play()}
        >
            <CarouselContent>
                {slides.map(({ href, alt }) => (
                    <CarouselItem key={href}>
                        <Image
                            width={1920}
                            height={1200}
                            alt={alt}
                            src={href}
                            className="w-full border"
                        />
                    </CarouselItem>
                ))}
            </CarouselContent>
            <div className="mt-4 flex items-center gap-2">
                <p className="text-muted-foreground mr-auto text-lg tabular-nums">
                    {selected + 1} / {slides.length}
                </p>
                <Button
                    variant="outline"
                    aria-label={
                        isPlaying
                            ? 'Automatischen Wechsel anhalten'
                            : 'Automatischen Wechsel starten'
                    }
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="size-11 motion-reduce:hidden"
                >
                    {isPlaying ? <PauseIcon /> : <PlayIcon />}
                </Button>
                <CarouselPrevious className="static my-0 size-11 rounded-lg" />
                <CarouselNext className="static my-0 size-11 rounded-lg" />
            </div>
        </Carousel>
    );
}
