import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { from, switchMap } from 'rxjs';

import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);

  return from(auth.getToken()).pipe(
    switchMap((token) => {
      const headers = token ? req.headers.set('Authorization', `Bearer ${token}`) : req.headers;
      const authReq = req.clone({ headers });
      return next(authReq);
    })
  );
};
