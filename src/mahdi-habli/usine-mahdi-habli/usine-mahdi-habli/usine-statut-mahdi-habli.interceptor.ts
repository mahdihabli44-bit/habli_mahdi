import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class UsineStatutMahdiHabliInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map(data => {
        if (Array.isArray(data)) {
          return data.map(item => this.transformItem(item));
        } else {
          return this.transformItem(data);
        }
      })
    );
  }

  private transformItem(item: any): any {
    if (item && typeof item === 'object' && 'statut' in item) {
      if (item.statut) {
        return item;
      } else {
        return { mahdi: 'Mahdi', usine: item.name };
      }
    }
    return item;
  }
}