import { type Page, type Locator } from "@playwright/test";
import { DemoPage } from "~/pages/demo.page";

export class MouseActionsPage extends DemoPage {
  btnCreate: Locator;
  elCreateResult: Locator;

  btnChangeText: Locator;
  elChangeTextResult: Locator;

  btnChangeValue: Locator;
  elChangeValueResult: Locator;

  btnShow: Locator;
  elShowResult: Locator;

  btnEnable: Locator;
  elEnableResult: Locator;

  btnResize: Locator;
  elResizeResult: Locator;

  btnChangeInner: Locator;
  elChangeInnerResult: Locator;

  elDragStack: Locator;
  elDragSource: Locator;
  elDragDest: Locator;
  elDragDestResult: Locator;

  btnMoveTo: Locator;
  elMoveToResult: Locator;

  elScrollTo: Locator;
  elScrollToResult: Locator;

  constructor(protected page: Page) {
    super(page);

    this.navSection = "I. Mouse Actions";

    this.btnCreate = this.page.locator("#create");
    this.elCreateResult = this.page.locator("#create-result");

    this.btnChangeText = this.page.locator("#change-txt");
    this.elChangeTextResult = this.page.locator("#change-txt-result");

    this.btnChangeValue = this.page.locator("#change-val");
    this.elChangeValueResult = this.page.locator("#change-val-result");

    this.btnShow = this.page.locator("#show");
    this.elShowResult = this.page.locator("#show-result");

    this.btnEnable = this.page.locator("#enable");
    this.elEnableResult = this.page.locator("#enable-result");

    this.btnResize = this.page.locator("#resize");
    this.elResizeResult = this.page.locator("#resize-result");

    this.btnChangeInner = this.page.locator("#change-inner-html");
    this.elChangeInnerResult = this.page.locator("#change-inner-html-result");

    this.elDragStack = this.page.locator("#drag-drop-stack");
    this.elDragSource = this.page.locator("#drag-drop-source");
    this.elDragDest = this.page.locator("#drag-drop-target");
    this.elDragDestResult = this.page.locator("#drag-drop-target-text");

    this.btnMoveTo = this.page.locator("#move-to");
    this.elMoveToResult = this.page.locator("#move-to-result");

    this.elScrollTo = this.page.locator("#scroll-to");
    this.elScrollToResult = this.page.locator("#scroll-to-result");
  }
}
