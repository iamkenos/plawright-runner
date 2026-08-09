import { type Locator } from "@playwright/test";

export interface ExtendedLocator {
  fileUpload(...filepaths: string[]): Promise<void>;
  dragAndDrop(dest: Locator): Promise<void>;
}

/** Locator factory methods available on Page / Frame / FrameLocator */
const rootFactoryMethods = ["locator", "getByRole", "getByText", "getByLabel", "getByPlaceholder", "getByAltText", "getByTitle", "getByTestId"] as const;
/** Locator factory methods available on a Locator that are chained and produce another Locator */
const chainFactoryMethods = ["first", "last", "nth", "filter", "and", "or"] as const;

function patch<T extends Record<string, any>>(source: T, methods: readonly (keyof T)[]) {
  for (const method of methods) {
    const original = (source[method] as (...args: unknown[]) => Locator).bind(source);
    source[method] = ((...args: unknown[]) => {
      const nested = original(...args);
      return Object.assign(nested, locatorCommands(nested));
    }) as T[keyof T];
  }
}

function locatorCommands(self: Locator) {
  patch(self, [...rootFactoryMethods, ...chainFactoryMethods]);

  const fileUpload = async (...filepaths: string[]) => {
    const page = self.page();

    const fileChooserPromise = page.waitForEvent("filechooser");
    await self.click();

    const fileChooser = await fileChooserPromise;
    await fileChooser.setFiles(filepaths);
  };

  const dragAndDrop = async (dest: Locator) => {
    const page = self.page();

    await self.hover();
    await page.mouse.down();
    await dest.hover();
    await page.mouse.up();
  };

  const commands = {
    fileUpload,
    dragAndDrop,
  };

  return commands;
}

export function extend<T extends Record<string, any>>(source: T) {
  patch(source, rootFactoryMethods);
}
