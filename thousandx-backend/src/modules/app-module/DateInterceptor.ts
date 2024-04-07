import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import DateToStringInterceptor from './DateToStringInterceptor';
import { InterceptorRunner } from './InterceptorRunner';

@Injectable()
export class DateInterceptor implements NestInterceptor {
  intercept(_: ExecutionContext, next: CallHandler): Observable<unknown> {
    return next.handle().pipe(
      map((data) => {
        if (data) {
          return new InterceptorRunner(new DateToStringInterceptor()).run(data);
        }
        return data;
      }),
    );
  }
}
