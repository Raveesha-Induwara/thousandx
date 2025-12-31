import InterceptorInterface from './InterceptorRunner';

export default class DateToStringInterceptor implements InterceptorInterface {
  filter(): boolean {
    return true;
  }

  map(value: unknown): unknown {
    if (Object.prototype.toString.call(value) === '[object Date]') {
      try {
        return (value as Date).toISOString();
      } catch (e) {
        return value;
      }
    }
    return value;
  }
}
