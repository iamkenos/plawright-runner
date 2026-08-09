import { type Page, type Locator } from "@playwright/test";
import { DemoPage } from "~/pages/demo.page";

export class FormElementsPage extends DemoPage {
  tfName: Locator;
  tfEmail: Locator;
  tfPassword: Locator;
  tfTextArea: Locator;
  tfFile: Locator;

  ddlSingleOption: Locator;
  tfSingleOption: Locator;
  ddlMultiOption: Locator;
  tfMultiOption: Locator;
  ddlOptionGroup: Locator;

  cbxOption: (label?: string) => Locator;

  rdOption: (label?: string) => Locator;

  lnkLocator: (label?: string) => Locator;
  lnkInternalPath: Locator;
  lnkExternalPath: Locator;
  lnkSamePageRef: Locator;
  lnkMailTo: Locator;
  lnkTel: Locator;
  lnkJS: Locator;

  constructor(protected page: Page) {
    super(page);

    this.navSection = "II. Form Elements";

    this.tfName = this.page.locator("#input-text");
    this.tfEmail = this.page.locator("#input-email");
    this.tfPassword = this.page.locator("#input-password");
    this.tfTextArea = this.page.locator("#input-text-area");
    this.tfFile = this.page.locator("#input-file");

    this.ddlSingleOption = this.page.locator("#input-select");
    this.tfSingleOption = this.ddlSingleOption.locator("//preceding-sibling::input");

    this.ddlMultiOption = this.page.locator("#input-select-multi");
    this.tfMultiOption = this.ddlMultiOption.locator("//preceding-sibling::input");

    this.ddlOptionGroup = this.page.locator("#input-select-groups");

    this.cbxOption = (label?: string) => this.elCard("Checkboxes").locator("//input[@type='checkbox']/following-sibling::*").filter({ hasText: label });

    this.rdOption = (label?: string) => this.elCard("Radio options").locator("//input[@type='radio']/following-sibling::*").filter({ hasText: label });

    this.lnkLocator = (label?: string) => this.page.getByRole("link", { name: label });
    this.lnkInternalPath = this.lnkLocator("internal path");
    this.lnkExternalPath = this.lnkLocator("external domain");
    this.lnkSamePageRef = this.lnkLocator("same page reference");
    this.lnkMailTo = this.lnkLocator("email address");
    this.lnkTel = this.lnkLocator("phone number");
    this.lnkJS = this.lnkLocator("javascript function");
  }
}
