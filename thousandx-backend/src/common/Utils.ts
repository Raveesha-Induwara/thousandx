import DayJs from 'dayjs';
import updateLocale from 'dayjs/plugin/updateLocale';
import relativeTime from 'dayjs/plugin/relativeTime';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import dayOfYear from 'dayjs/plugin/dayOfYear';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';

export default class Utils{
  static createOtp() {
    // const txt = `000000${Math.round(Math.random() * 1000000)}`;
    // const otp =  txt.substring(txt.length - 6);
    return '1234';
  }
}

DayJs.extend(dayOfYear);
DayJs.extend(customParseFormat);
DayJs.extend(relativeTime);
DayJs.extend(updateLocale);
DayJs.extend(timezone);
DayJs.extend(utc);
export const DefaultTimeZone = 'Australia/Sydney';
DayJs.tz.setDefault(DefaultTimeZone);

DayJs.updateLocale('en', {
  relativeTime: {
    future: 'in %s',
    past: '%s ago',
    s: 'a few seconds',
    m: 'a minute',
    mm: '%d minutes',
    h: 'an hour',
    hh: '%d hours',
    d: 'a day',
    dd: '%d days',
    M: 'a month',
    MM: '%d months',
    y: 'a year',
    yy: '%d years',
  },
});

export const dayjs = DayJs.tz;
export { DayJs };
