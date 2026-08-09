import { type Page, type Locator } from "@playwright/test";
import { DemoPage } from "~/pages/demo.page";

export class BrowserContextPage extends DemoPage {
  tfKeyPress: Locator;
  elKeyPressResult: Locator;

  tfKeyChords: Locator;
  elKeyChordsResult: Locator;

  btnShowAlert: Locator;
  btnShowConfirm: Locator;
  elShowConfirmResult: Locator;
  btnShowInput: Locator;
  elShowInputResult: Locator;

  btnShowCookies: Locator;
  elShowCookiesResult: Locator;
  btnShowLocalStorage: Locator;
  elShowLocalStorageResult: Locator;
  btnShowSessionStorage: Locator;
  elShowSessionStorageResult: Locator;

  constructor(protected page: Page) {
    super(page);

    this.navSection = "III. Browser Context";

    this.tfKeyPress = this.page.locator("#key-press");
    this.elKeyPressResult = this.page.locator("#key-press-result");

    this.tfKeyChords = this.page.locator("#key-chords");
    this.elKeyChordsResult = this.page.locator("#key-chords-result");

    this.btnShowAlert = this.page.locator("#show-alert-prompt");
    this.btnShowConfirm = this.page.locator("#show-confirm-prompt");
    this.elShowConfirmResult = this.page.locator("#show-confirm-prompt-result");
    this.btnShowInput = this.page.locator("#show-input-prompt");
    this.elShowInputResult = this.page.locator("#show-input-prompt-result");

    this.btnShowCookies = this.page.locator("#show-cookies");
    this.elShowCookiesResult = this.page.locator("#show-cookies-result");

    this.btnShowLocalStorage = this.page.locator("#show-lstorage");
    this.elShowLocalStorageResult = this.page.locator("#show-lstorage-result");

    this.btnShowSessionStorage = this.page.locator("#show-sstorage");
    this.elShowSessionStorageResult = this.page.locator("#show-sstorage-result");
  }
}
