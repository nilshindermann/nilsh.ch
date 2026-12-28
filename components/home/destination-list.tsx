import { ReactElement } from 'react';
import LinkList from '@/components/link-list';
import { destinations } from '@/data/destinations';

/** Links to the pages of the website */
export default function DestinationList(): ReactElement {
    return (
        <LinkList
            items={destinations.map(({ icon: Icon, ...destination }) => ({
                ...destination,
                marker: <Icon aria-hidden className="size-6 sm:size-7" />,
            }))}
        />
    );
}
