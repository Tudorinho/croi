/** Recent Node versions ship their own localStorage, which hides the one from jsdom. */
const { jsdom } = globalThis as unknown as { jsdom: { window: Window } };
Object.defineProperty(globalThis, "localStorage", { value: jsdom.window.localStorage, configurable: true });
