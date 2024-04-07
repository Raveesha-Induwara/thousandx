export default interface InterceptorInterface {
  filter: (value: unknown, field?: string | number) => boolean;
  map: (value: unknown, field?: string | number) => unknown;
}

export class InterceptorRunner {
  interceptors: InterceptorInterface[] = [];

  constructor(...interceptors: InterceptorInterface[]) {
    this.interceptors = interceptors;
  }

  filter = (value: unknown, field?: string | number): boolean => {
    return !this.interceptors.find((itc) => !itc.filter(value, field));
  };

  map = (value: unknown, field?: string | number): unknown => {
    let val = value;
    for (const itc of this.interceptors) {
      val = itc.map(val, field);
    }
    return val;
  };

  run = <T = unknown>(value: T, field?: string | number): T => {
    if (value !== null && value !== undefined) {
      if (Array.isArray(value)) {
        return value.filter(this.filter).map(this.run) as T;
      } else if (Object.prototype.toString.call(value) === '[object Date]') {
        return this.map(value, field) as T;
      } else if (typeof value === 'object') {
        return Object.fromEntries(
          Object.entries(value)
            .filter((v) => this.filter(v[1], v[0]))
            .map((v) => [v[0], this.run(v[1], v[0])]),
        ) as T;
      } else {
        return this.map(value, field) as T;
      }
    }
    return undefined as T;
  };
}
