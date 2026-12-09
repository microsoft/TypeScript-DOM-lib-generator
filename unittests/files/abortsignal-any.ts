// Regression test for #2574: `AbortSignal.any` / `TaskSignal.any` accept any
// iterable of signals (Web IDL `sequence<AbortSignal>`), not just arrays.

const a = {} as AbortSignal;
const b = {} as AbortSignal;

// A non-array iterable (e.g. a Set) must be accepted.
AbortSignal.any(new Set([a, b]));

// A readonly array must be accepted.
const readonlySignals: readonly AbortSignal[] = [a, b];
AbortSignal.any(readonlySignals);

// A plain array must continue to work (backward compatible).
AbortSignal.any([a, b]);

// `TaskSignal.any` shares the same parameter and keeps its optional init argument.
TaskSignal.any(new Set([a, b]));
