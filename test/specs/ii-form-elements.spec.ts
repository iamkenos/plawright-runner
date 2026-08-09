import * as path from "path";

import { expect } from "@playwright/test";

import { test } from "~/fixtures/index";

test.describe("Feature: Input", () => {
  ["Sam Porter", "Cliff Unger"].forEach((input) => {
    test(`Input element - Name: should accept a text input: ${input}`, async ({ formElementsPg }) => {
      await formElementsPg.tfName.fill(input);
      await expect(formElementsPg.tfName).toHaveValue(new RegExp(input));

      await formElementsPg.tfName.clear();
      await expect(formElementsPg.tfName).toHaveValue("");
    });
  });

  [{ username: "sam.porter" }, { username: "cliff.unger" }].forEach(({ username }) => {
    test(`Input element - Email: should only accept an email input: ${username}@bridges.com`, async ({ formElementsPg, page }) => {
      const domain = "@bridges.com";
      const fillInput = async (v: string) => {
        await formElementsPg.tfEmail.clear();
        await formElementsPg.tfEmail.fill(v);
        await page.keyboard.press("Tab");
      };

      await fillInput(username);
      await expect(formElementsPg.tfEmail).toHaveAttribute("class", /invalid/);

      await fillInput(username + domain);
      await expect(formElementsPg.tfEmail).not.toHaveAttribute("class", /invalid/);
    });
  });

  test("Input element - Password: should redact the input", async ({ formElementsPg }) => {
    const input = "d00msbr!dgeBb";
    await formElementsPg.tfPassword.fill(input);
    await expect(formElementsPg.tfPassword).toHaveAttribute("type", "password");
    await expect(formElementsPg.tfPassword).toHaveValue(input);
    await expect(formElementsPg.tfPassword).not.toHaveValue(input.replace(/./g, "*"));
  });

  test("Text area: should accept a multi-line input", async ({ formElementsPg }) => {
    const input = `setting a multi\n\nline value`;

    await formElementsPg.tfTextArea.fill(input);
    await expect(formElementsPg.tfTextArea).toHaveValue(input);

    await formElementsPg.tfTextArea.clear();
    await expect(formElementsPg.tfTextArea).toHaveValue("");
  });

  test("Input file: should accept a file input", async ({ formElementsPg, page }) => {
    const filepath: string = __filename;
    const filename: string = path.basename(__filename);

    await formElementsPg.tfFile.fileUpload(filepath);
    await expect(formElementsPg.tfFile).toHaveValue(new RegExp(filename));
  });
});

test.describe("Feature: Select", () => {
  ["Option 1", "Option 2", "Option 3"].forEach((input) => {
    test(`Select option: should accept a single option: ${input}`, async ({ formElementsPg }) => {
      await formElementsPg.ddlSingleOption.selectOption({ label: input }, { force: true });
      await expect(formElementsPg.tfSingleOption).toHaveValue(input);
    });
  });

  test("Multiple select: should accept multiple options", async ({ formElementsPg, page }) => {
    const input = "Option 2, Option 3";
    await formElementsPg.ddlMultiOption.selectOption(input.split(","), { force: true });
    await expect(formElementsPg.tfMultiOption).toHaveValue(input);
  });

  [
    { group: "Group 1", option: "Option 2", value: "2" },
    { group: "Group 2", option: "Option 3", value: "3" },
  ].forEach(({ group, option, value }) => {
    test(`Option groups: should accept a single option from a group: ${group} - ${option}`, async ({ formElementsPg }) => {
      await formElementsPg.ddlOptionGroup.selectOption({ label: option }, { force: true });
      await expect(formElementsPg.ddlOptionGroup).toHaveValue(value);
    });
  });
});

test.describe("Feature: Checkbox", () => {
  test("Checkboxes: should toggle options on or off", async ({ formElementsPg }) => {
    const input = "Option 2, Option 3";
    await formElementsPg.ddlMultiOption.selectOption(input.split(","), { force: true });
    await expect(formElementsPg.tfMultiOption).toHaveValue(input);
  });

  [
    { label: "Red", checked: true },
    { label: "Yellow", checked: false },
  ].forEach(({ label, checked }) => {
    test(`Checkboxes: should toggle options on or off: ${label}`, async ({ formElementsPg }) => {
      await formElementsPg.cbxOption(label).setChecked(checked);
      await expect(formElementsPg.cbxOption(label)).toBeChecked({ checked: checked });
    });
  });

  [{ label: "Green" }, { label: "Yellow" }].forEach(({ label }) => {
    test(`Radio options: should toggle an option on and the rest off: ${label}`, async ({ formElementsPg }) => {
      await formElementsPg.rdOption(label).click();
      await expect(formElementsPg.rdOption(label)).toBeChecked();

      const rest = await formElementsPg.rdOption().filter({ hasNotText: label }).all();
      await Promise.all(rest.map(async (el) => await expect(el).not.toBeChecked()));
    });
  });
});

test.describe("Feature: Links", () => {
  test("Internal path: should point to an internal path and open on a new window", async ({ formElementsPg }) => {
    await expect(formElementsPg.lnkInternalPath).toHaveAttribute("href", "/iframe.html");
    await expect(formElementsPg.lnkInternalPath).toHaveAttribute("target", "_blank");
  });

  test("External path: should point to an external path and open on the parent frame", async ({ formElementsPg }) => {
    await expect(formElementsPg.lnkExternalPath).toHaveAttribute("href", "https://otherdomain.com/external/path");
    await expect(formElementsPg.lnkExternalPath).toHaveAttribute("target", "_parent");
  });

  test("Same page reference: should point to a same page reference and open on the same window", async ({ formElementsPg }) => {
    await expect(formElementsPg.lnkSamePageRef).toHaveAttribute("href", "#key-press");
    await expect(formElementsPg.lnkSamePageRef).toHaveAttribute("target", "_self");
  });

  test("Mail to: should point to an email address and open on a named frame", async ({ formElementsPg }) => {
    await expect(formElementsPg.lnkMailTo).toHaveAttribute("href", "mailto:someone@example.com");
    await expect(formElementsPg.lnkMailTo).toHaveAttribute("target", "framename");
  });

  test("Tel: should point to a phone number and open on the top frame", async ({ formElementsPg }) => {
    await expect(formElementsPg.lnkTel).toHaveAttribute("href", "tel:+4733378901");
    await expect(formElementsPg.lnkTel).toHaveAttribute("target", "_top");
  });

  test("Javascript: should execute a JavaScript function on click", async ({ formElementsPg, page }) => {
    const dialogPromise = page.dialogAccept();
    await formElementsPg.lnkJS.click();
    const dialog = await dialogPromise;

    expect(dialog).toBeDefined();
    expect(dialog.type()).toBe("alert");
    expect(dialog.message()).toBe("Javascript link result");
  });
});
