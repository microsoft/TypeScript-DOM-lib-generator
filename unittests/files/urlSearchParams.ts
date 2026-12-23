function assertType<T>(_x: T) {}

const params = new URLSearchParams([
  ["query", "suv"],
  ["miles", 42000],
]);
new URLSearchParams({ query: "suv", miles: 42000 });
declare const pairs: string[][];
new URLSearchParams(pairs);
new URLSearchParams(Object.entries({ miles: 42000 }));

params.append("year", 2023);
params.set("year", 2024);
params.has("year", 2024);
params.delete("year", 2024);

// @ts-expect-error booleans are ambiguous in query strings
params.set("used", true);
// @ts-expect-error booleans are ambiguous in query strings
new URLSearchParams({ used: true });
// @ts-expect-error names are strings
new URLSearchParams([[42, "suv"]]);
// @ts-expect-error a pair has exactly two items
new URLSearchParams([["miles", 42, 3]]);

assertType<string | null>(params.get("miles"));
params.forEach((value) => assertType<string>(value));
