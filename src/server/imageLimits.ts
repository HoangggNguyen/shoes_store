// Per-product image limits (hạng mục 23). Pure module, unit-tested.
export const MIN_IMAGES = 6;
export const MAX_IMAGES = 12;

export const canAddImage = (count: number) => count < MAX_IMAGES;
/** A product may be shown on the public site only with at least MIN_IMAGES images. */
export const canPublish = (count: number) => count >= MIN_IMAGES;
/** Deleting is blocked when it would drop a published product below the minimum. */
export const canRemoveImage = (count: number, productActive: boolean) => !productActive || count - 1 >= MIN_IMAGES;
