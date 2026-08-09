import { expect } from "@playwright/test";

import { test } from "~/fixtures/index";

test.describe("Feature: Click", () => {
  test("Create element: should create or remove an element on click of the action button", async ({ mouseActionsPg }) => {
    await mouseActionsPg.btnCreate.click();
    await expect(mouseActionsPg.elCreateResult).toHaveCount(1);

    await mouseActionsPg.btnCreate.click();
    await expect(mouseActionsPg.elCreateResult).toHaveCount(0);
    await expect(mouseActionsPg.elCreateResult).not.toHaveCount(1);
  });

  test("Change element text: should change the element text on right click of the action button", async ({ mouseActionsPg }) => {
    await mouseActionsPg.btnChangeText.click({ button: "right" });
    await expect(mouseActionsPg.elChangeTextResult).toHaveText(/Change text result/);

    await mouseActionsPg.btnChangeText.click({ button: "right" });
    await expect(mouseActionsPg.elChangeTextResult).toHaveText("");
    await expect(mouseActionsPg.elChangeTextResult).not.toHaveText(/Change text result/);
  });

  test("Change element value: should change the element value on middle click of the action button", async ({ mouseActionsPg }) => {
    await mouseActionsPg.btnChangeValue.click({ button: "middle" });
    await expect(mouseActionsPg.elChangeValueResult).toHaveValue(/Change value result/);

    await mouseActionsPg.btnChangeValue.click({ button: "middle" });
    await expect(mouseActionsPg.elChangeValueResult).toHaveValue("");
    await expect(mouseActionsPg.elChangeValueResult).not.toHaveValue(/Change value result/);
  });

  test("Show element: should show the element on click of the action button after a delay", async ({ mouseActionsPg }) => {
    await mouseActionsPg.btnShow.click();
    await expect(mouseActionsPg.elShowResult).toBeVisible();

    await mouseActionsPg.btnShow.click();
    await expect(mouseActionsPg.elShowResult).not.toBeVisible();
  });

  test("Enable element: should enable the element on click of the action button after a delay", async ({ mouseActionsPg }) => {
    await mouseActionsPg.btnEnable.click();
    await expect(mouseActionsPg.elEnableResult).not.toHaveAttribute("disabled", "disabled");

    await mouseActionsPg.btnEnable.click();
    await expect(mouseActionsPg.elEnableResult).toHaveAttribute("disabled", "disabled");
  });

  test("Resize element: should resize the element on click of the action button after a delay", async ({ mouseActionsPg }) => {
    const expectSize = expect.poll(async () => {
      const size = await mouseActionsPg.elResizeResult.boundingBox();
      const data = { width: size?.width ? Math.round(size.width) : null, height: size?.height ? Math.round(size.height) : null };
      return data;
    });

    await mouseActionsPg.btnResize.click();
    await expectSize.toEqual({ width: 311, height: 54 });

    await mouseActionsPg.btnResize.click();
    await expectSize.not.toEqual({ width: 311, height: 54 });
  });

  test("Change inner html: should change the inner html of the element on click of the action button", async ({ mouseActionsPg }) => {
    const expectedText = `Change inner html result\nDouble click this element\nto revert the changes made by #change-inner-html`;

    await mouseActionsPg.btnChangeInner.dblclick();
    await expect(mouseActionsPg.elChangeInnerResult).toHaveText(expectedText, { useInnerText: true });

    await mouseActionsPg.elChangeInnerResult.dblclick();
    await expect(mouseActionsPg.elChangeInnerResult).not.toHaveText(expectedText, { useInnerText: true });
  });
});

test.describe("Feature: Drag and Drop", () => {
  test("Draggable box: should change the inner html of the destination when within the drop zone", async ({ mouseActionsPg }) => {
    const expectedText = `This is changed by #drag-drop-source`;

    await mouseActionsPg.elDragSource.dragAndDrop(mouseActionsPg.elDragDest);
    await expect(mouseActionsPg.elDragDestResult).toHaveText(expectedText, { useInnerText: true });

    await mouseActionsPg.elDragSource.dragAndDrop(mouseActionsPg.elDragStack);
    await expect(mouseActionsPg.elDragDestResult).not.toHaveText(expectedText, { useInnerText: true });
  });
});

test.describe("Feature: Move and Scroll", () => {
  test("Show coordinates: should show the mouse coordinates on hover of the action button", async ({ mouseActionsPg }) => {
    const expectedText = /X: 78\d \| Y: 207\d/;
    await mouseActionsPg.btnMoveTo.hover();
    await expect(mouseActionsPg.elMoveToResult).toHaveText(expectedText, { useInnerText: true });

    await mouseActionsPg.elMoveToResult.hover();
    await mouseActionsPg.btnMoveTo.hover({ position: { x: 5, y: 10 } });
    await expect(mouseActionsPg.elMoveToResult).not.toHaveText(expectedText, { useInnerText: true });
  });

  test("Show element location: should show the element location relative to the viewport", async ({ mouseActionsPg, page }) => {
    const expectedText = /Left: 89\d.\d\d? \| Top: 86\d.\d\d?/;
    await mouseActionsPg.elScrollTo.scrollIntoViewIfNeeded();
    await expect(mouseActionsPg.elScrollToResult).toHaveText(expectedText, { useInnerText: true });

    await page.scrollToTop();
    await expect(mouseActionsPg.elScrollToResult).not.toHaveText(expectedText, { useInnerText: true });
    await page.scrollToBottom();
    await expect(mouseActionsPg.elScrollToResult).not.toHaveText(expectedText, { useInnerText: true });
  });
});
