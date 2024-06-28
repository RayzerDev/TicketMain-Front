import {ActivatedRouteSnapshot, Router, RouterStateSnapshot} from "@angular/router";
import {ANONYMOUS_USER} from "../models/user.model";
import {AuthService} from "./auth.service";
import {inject} from "@angular/core";

export function actifGuard(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
  const router = inject(Router);
  const authService = inject(AuthService);
  const user = authService.userValue;
  if (user.id !== ANONYMOUS_USER.id && (user.role === "GESTIONNAIRE" ||  user.role === "ADMIN" || user.role === "ACTIF")) {
    return true;
  }

  router.navigate(['/'], {queryParams: {returnUrl: state.url}});
  return false;
}
