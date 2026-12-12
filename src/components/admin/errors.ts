import type { AdminText } from "@/i18n/messages/admin";

/** Turns an error code from a Server Action into a sentence in the dashboard language. */
export function errorText(t: AdminText, code: string) {
  switch (code) {
    case "required":
      return t.common.required;
    case "slugTaken":
      return t.products.slugTaken;
    case "slugInvalid":
      return t.products.slugInvalid;
    case "wrongLogin":
      return t.login.wrong;
    case "invalidLogin":
      return t.login.invalid;
    case "notAdmin":
      return t.login.notAdmin;
    case "wrongPassword":
      return t.settings.password.wrong;
    case "weakPassword":
      return t.settings.password.tooShort;
    case "loginFailed":
      return t.login.failed;
    default:
      return t.common.error;
  }
}
