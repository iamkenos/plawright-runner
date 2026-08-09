import { type ExtendedPage } from "./page.plugins";
import { type ExtendedLocator } from "./locator.plugins";

export { extend as extendPage } from "./page.plugins";

declare module "@playwright/test" {
  interface Page extends ExtendedPage {}
  interface Locator extends ExtendedLocator {}
}
