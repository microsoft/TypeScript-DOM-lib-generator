// Regression test for #1808: CanvasFillStrokeStyles.createPattern narrows its
// `repetition` argument to the spec's repeat modes (plus the empty-string alias
// and null), not a broad `string`.

declare const ctx: CanvasRenderingContext2D;
declare const image: HTMLCanvasElement;

ctx.createPattern(image, "repeat");
ctx.createPattern(image, "repeat-x");
ctx.createPattern(image, "repeat-y");
ctx.createPattern(image, "no-repeat");
ctx.createPattern(image, null);
// The spec accepts the empty string as an alias for "repeat".
ctx.createPattern(image, "");

// @ts-expect-error -- an invalid repetition value is rejected once narrowed
ctx.createPattern(image, "diagonal");
