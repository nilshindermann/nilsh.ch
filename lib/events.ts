import dayjs, { Dayjs } from 'dayjs';
import localeDE from 'dayjs/locale/de';
import duration from 'dayjs/plugin/duration';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import relativeTime from 'dayjs/plugin/relativeTime';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';
import { CountdownEvent } from '@/models/events';

// DayJS Plugins
dayjs.extend(localizedFormat);
dayjs.extend(duration);
dayjs.extend(relativeTime);
dayjs.extend(timezone);
dayjs.extend(utc);

// Default locale: DE
dayjs.locale(localeDE);

export const getDayJsFromEvent = (event: CountdownEvent): Dayjs => {
    const parseDate: Dayjs = dayjs(event.date);
    const now: Dayjs = dayjs();
    const isYearDefined: boolean = parseDate.year() !== 1900;
    const target: Dayjs = parseDate.set(
        'year',
        isYearDefined ? parseDate.year() : now.year(),
    );
    const eventEnd: Dayjs = dayjs(target).add(dayjs.duration(event.duration));

    if (now.isBefore(target, 'seconds')) {
        // current time is before the event
        return target;
    }

    if (now.isBefore(eventEnd, 'seconds')) {
        // current time is during the event (current year)
        return now;
    }

    return isYearDefined ? now : target.add(1, 'year');
};

export const formatDate = (date: Dayjs): string => {
    const template: string =
        date.hour() !== 0 || date.minute() !== 0 || date.second() !== 0
            ? 'LLL'
            : 'LL';

    return date.tz(dayjs.tz.guess()).format(template);
};

export interface Countdown {
    /** Next start of the event */
    target: Dayjs;
    /** Whether the event is happening now */
    isActive: boolean;
    /** Part of the wait that is over, from 0 to 1 */
    progress: number;
}

export const getCountdown = (
    event: CountdownEvent,
    timestamp: number,
): Countdown => {
    const target: Dayjs = getDayJsFromEvent(event);
    const start: Dayjs = event.start
        ? dayjs(event.start)
        : target.subtract(1, 'year');
    const isActive: boolean = target.diff(timestamp, 'second') <= 0;
    const progress: number = (timestamp - +start) / (+target - +start);

    return {
        target,
        isActive,
        progress: isActive ? 1 : Math.max(progress, 0),
    };
};
