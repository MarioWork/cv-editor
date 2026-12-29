// The answer of a write to the dev server: expected failures are values, not exceptions.
export type ActionResultUtil<Data = undefined> = { success: true; data: Data } | { success: false; error: string };
