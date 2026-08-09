import { test as base, BrowserContext } from "@playwright/test";

import { BrowserContextPage } from "~/pages/browser-context/browser-context.page";
import { FormElementsPage } from "~/pages/form-elements/form-elements.page";
import { MouseActionsPage } from "~/pages/mouse-actions/mouse-actions.page";

import { extendPage } from "~/plugins/index";

type PageObjectFixtures = {
  browserContextPg: BrowserContextPage;
  formElementsPg: FormElementsPage;
  mouseActionsPg: MouseActionsPage;
};

type SessionFixtures = {
  session: BrowserContext;
};

export const test = base.extend<PageObjectFixtures & SessionFixtures>({
  context: async ({ context }, use) => {
    context.on("page", (page) => extendPage(page));
    await use(context);
  },
  browserContextPg: async ({ page }, use) => {
    const browserContext = new BrowserContextPage(page);
    await browserContext.goto();
    use(browserContext);
  },
  formElementsPg: async ({ page }, use) => {
    const formElements = new FormElementsPage(page);
    await formElements.goto();
    use(formElements);
  },
  mouseActionsPg: async ({ page }, use) => {
    const mouseActions = new MouseActionsPage(page);
    await mouseActions.goto();
    use(mouseActions);
  },
  session: async ({ context }, use) => {
    await context.clearCookies();
    await context.addCookies([
      {
        name: "session_id",
        value: "123456",
        domain: "localhost",
        path: "/",
      },
    ]);
    await context.addInitScript(() => {
      window.sessionStorage.setItem("session_id", "123456");
      window.sessionStorage.setItem("auth", "_qux!23");
    });
    await use(context);
  },
});
