import { type Page, type Dialog } from "@playwright/test";

import { extend as extendLocator } from "./locator.plugins";

export interface ExtendedPage {
  dialogAccept(promptText?: string): Promise<Dialog>;
  dialogDismiss(): Promise<Dialog>;
  dialogHandle(accept: boolean, promptText?: string): Promise<Dialog>;
  scrollToTop(): Promise<void>;
  scrollToBottom(): Promise<void>;
  setLocalStorageItem(key: string, value: string): Promise<void>;
}

function pageCommands(self: Page) {
  const dialogAccept = async (promptText?: string) => {
    const dialogPromise = await self.waitForEvent("dialog");
    await dialogPromise.accept(promptText);
    return dialogPromise;
  };

  const dialogDismiss = async () => {
    const dialogPromise = await self.waitForEvent("dialog");
    await dialogPromise.dismiss();
    return dialogPromise;
  };

  const dialogHandle = async (accept: boolean, promptText?: string) => {
    if (accept) {
      return await dialogAccept(promptText);
    } else {
      return await dialogDismiss();
    }
  };

  const scrollToTop = async () => {
    await self.evaluate(() => window.scrollTo(0, 0));
  };

  const scrollToBottom = async () => {
    await self.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  };

  const setLocalStorageItem = async (key: string, value: string) => {
    await self.evaluate(
      ([key, value]) => {
        localStorage.setItem(key, value);
      },
      [key, value],
    );
  };

  const commands = {
    dialogAccept,
    dialogDismiss,
    dialogHandle,
    scrollToTop,
    scrollToBottom,
    setLocalStorageItem,
  };

  return commands;
}

export function extend(source: Page) {
  Object.assign(source, pageCommands(source));
  extendLocator(source);
}
