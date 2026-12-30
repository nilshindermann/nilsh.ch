export interface CountdownEvent {
    slug: string;
    name: string;
    date: string;
    duration: string;
    /** Start of the wait, one year before the event if not set */
    start?: string;
}
