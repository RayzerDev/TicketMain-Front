import {inject} from '@angular/core';
import {
  HttpHandlerFn,
  HttpRequest,
} from '@angular/common/http';
import {environment} from "../../environments/environment";
import {AuthService} from "../services/auth.service";
import {User} from "../models/user.model";

export function jwtInterceptor(request: HttpRequest<any>, next: HttpHandlerFn) {
  const authService = inject(AuthService);
  const user: User = authService.userValue;
  const isLoggedIn = !!user.id && !!user.jwtToken;
  const isApiUrl = request.url.startsWith(environment.apiUrl);
  if (isLoggedIn && isApiUrl) {
    request = request.clone({
      setHeaders: {Authorization: `Bearer ${user.jwtToken}`}
    });
  }

  return next(request);
}
