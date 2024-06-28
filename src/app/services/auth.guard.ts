import {ActivatedRouteSnapshot, Router, RouterStateSnapshot} from "@angular/router";
import {inject} from "@angular/core";
import {AuthService} from "./auth.service";
import {ANONYMOUS_USER} from "../models/user.model";

export function authGuard(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
  const router = inject(Router);
  const authService = inject(AuthService);
  const user = authService.userValue;
  if (user != ANONYMOUS_USER) {
    return true;
  }

  router.navigate(['/login'], {queryParams: {returnUrl: state.url}});
  return false;
}
