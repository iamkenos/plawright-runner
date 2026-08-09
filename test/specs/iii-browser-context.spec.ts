import { expect } from "@playwright/test";

import { test } from "~/fixtures/index";

test.describe("Feature: Keyboard events", () => {
  test("Show key: should show the pressed key and the equivalent key code", async ({ page, browserContextPg }) => {
    const input = { key: "Escape", keyCode: 27 };

    await browserContextPg.tfKeyPress.focus();
    await page.keyboard.press(input.key);
    await expect(browserContextPg.tfKeyPress).toHaveValue(input.key);
    await expect(browserContextPg.elKeyPressResult).toHaveText(input.keyCode.toString());

    await page.keyboard.press("Tab");
    await expect(browserContextPg.tfKeyPress).not.toHaveValue(input.key);
    await expect(browserContextPg.elKeyPressResult).not.toHaveText(input.keyCode.toString());
  });

  test("Key chords: should show the pressed keys", async ({ page, browserContextPg }) => {
    const input = { key: "Shift+Insert" };

    await browserContextPg.tfKeyChords.fill("lorem ipsum");
    await browserContextPg.tfKeyChords.focus();
    await page.keyboard.press(input.key);
    await expect(browserContextPg.tfKeyChords).toHaveValue(input.key);

    await page.keyboard.press("Tab");
    await expect(browserContextPg.tfKeyChords).not.toHaveValue(input.key);
  });
});

test.describe("Feature: Browser prompts", () => {
  test("Show alert prompt: should show an alert prompt on click of the action button", async ({ page, browserContextPg }) => {
    const dialogPromise = page.dialogAccept();
    await browserContextPg.btnShowAlert.click();
    const dialog = await dialogPromise;

    expect(dialog).toBeDefined();
    expect(dialog.type()).toBe("alert");
    expect(dialog.message()).toBe("Show alert prompt result");
  });

  [
    { action: "Accept", value: true },
    { action: "Dismiss", value: false },
  ].forEach(({ action, value }) => {
    test(`Show confirm prompt: should show a confirm prompt on click of the action button: ${action}`, async ({ page, browserContextPg }) => {
      const dialogPromise = page.dialogHandle(value);
      await browserContextPg.btnShowConfirm.click();
      const dialog = await dialogPromise;

      expect(dialog).toBeDefined();
      expect(dialog.type()).toBe("confirm");
      expect(dialog.message()).toBe("Show confirm prompt result");
      await expect(browserContextPg.elShowConfirmResult).toHaveText(new RegExp(`${value}`));
    });
  });

  test("Show input prompt: should show an input prompt on click of the action button", async ({ page, browserContextPg }) => {
    const input = "Hello World";
    const dialogPromise = page.dialogAccept(input);
    await browserContextPg.btnShowInput.click();
    const dialog = await dialogPromise;

    expect(dialog).toBeDefined();
    expect(dialog.type()).toBe("prompt");
    expect(dialog.message()).toBe("Show input prompt result");
    await expect(browserContextPg.elShowInputResult).toHaveText(new RegExp(`${input}`));
  });
});

test.describe("Feature: Browser storage", () => {
  test("Show cookies: should show default site cookies on click of the action button", async ({ context, browserContextPg }) => {
    const cookies = await context.cookies();
    const cookiesObject = cookies.reduce((acc, c) => ({ ...acc, [c.name]: c.value }), {});
    const cookiesText = JSON.stringify(cookiesObject, null, 2);

    await browserContextPg.btnShowCookies.click();
    await expect(browserContextPg.elShowCookiesResult).toHaveText(cookiesText, { useInnerText: true });
  });

  test("Show cookies: should show pre-loaded session cookies on click of the action button", async ({ browserContextPg, session }) => {
    const cookiesText = JSON.stringify({ session_id: "123456" }, null, 2);

    await browserContextPg.btnShowCookies.click();
    await expect(browserContextPg.elShowCookiesResult).toHaveText(cookiesText, { useInnerText: true });
  });

  test("Show local storage: should show default local storage content on click of the action button", async ({ context, page, browserContextPg }) => {
    await page.setLocalStorageItem("localStorageKey", "localStorageValue");

    const storageState = await context.storageState();
    const localStorageObject = storageState.origins.reduce((acc, origin) => {
      const localStorage = origin.localStorage.reduce((acc, item) => ({ ...acc, [item.name]: item.value }), {});
      return { ...acc, ...localStorage };
    }, {});

    await browserContextPg.btnShowLocalStorage.click();
    await expect(browserContextPg.elShowLocalStorageResult).toHaveText(JSON.stringify(localStorageObject, null, 2), { useInnerText: true });
  });

  test("Show session storage: should show default session storage content on click of the action button", async ({ page, browserContextPg }) => {
    const sessionStorage = await page.evaluate((() => sessionStorage) as any);

    await browserContextPg.btnShowSessionStorage.click();
    await expect(browserContextPg.elShowSessionStorageResult).toHaveText(JSON.stringify(sessionStorage, null, 2), { useInnerText: true });
  });

  test("Show session storage: should show pre-loaded session storage content on click of the action button", async ({ session, page, browserContextPg }) => {
    const sessionStorage = { session_id: "123456", auth: "_qux!23" };

    await browserContextPg.btnShowSessionStorage.click();
    await expect(browserContextPg.elShowSessionStorageResult).toHaveText(JSON.stringify(sessionStorage, null, 2), { useInnerText: true });
  });
});

test.describe("Feature: REST API", () => {
  test("Rest request: should allow the use of the built-in request client to make API requests", async ({ request }) => {
    const response = await request.get("https://gorest.co.in/public/v2/users/", {
      params: { gender: "female", status: "active" },
      headers: { "Cache-Control": "no-cache", Pragma: "no-cache" },
    });
    const status = response.status();
    const body = await response.json();

    expect(status).toBe(200);
    for (const user of body) {
      expect(user.gender).toBe("female");
      expect(user.status).toBe("active");
    }
  });
});
