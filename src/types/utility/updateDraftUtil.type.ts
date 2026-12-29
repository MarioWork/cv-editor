// Changes a value by mutating a draft copy of it; the original is never touched.
export type UpdateDraftUtil<Draft> = (mutate: (draft: Draft) => void) => void;
