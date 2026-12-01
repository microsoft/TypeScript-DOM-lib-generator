function assertType<T>(_x: T) {}

type Equals<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2
    ? true
    : false;
declare function assertExact<T extends true>(): void;

declare const addressType: WebAssembly.AddressType;

function testMemory32() {
  // 32-bit memories keep using numbers, with or without `address`.
  const memory = new WebAssembly.Memory({ initial: 1, maximum: 2 });
  assertExact<Equals<ReturnType<typeof memory.grow>, number>>();
  assertType<number>(memory.grow(1) + 1);
  assertExact<Equals<typeof memory.buffer, ArrayBuffer>>();

  const explicit = new WebAssembly.Memory({ address: "i32", initial: 1 });
  assertExact<Equals<ReturnType<typeof explicit.grow>, number>>();

  // A plain `WebAssembly.Memory` is a 32-bit memory.
  const plain: WebAssembly.Memory = memory;
  assertType<number>(plain.grow(1) + 1);

  // @ts-expect-error A 32-bit memory takes numbers.
  new WebAssembly.Memory({ initial: 1n });
  // @ts-expect-error A 32-bit memory takes numbers.
  new WebAssembly.Memory({ address: "i32", initial: 1n });
  // @ts-expect-error A 32-bit memory grows by a number.
  memory.grow(1n);
}

function testMemory64() {
  const memory = new WebAssembly.Memory({
    address: "i64",
    initial: 1n,
    maximum: 2n,
  });
  assertExact<Equals<ReturnType<typeof memory.grow>, bigint>>();
  assertType<bigint>(memory.grow(1n));
  assertExact<Equals<typeof memory.buffer, ArrayBuffer>>();

  // @ts-expect-error A 64-bit memory takes bigints.
  new WebAssembly.Memory({ address: "i64", initial: 1 });
  // @ts-expect-error A 64-bit memory takes bigints.
  new WebAssembly.Memory({ address: "i64", initial: 1n, maximum: 2 });
  // @ts-expect-error A 64-bit memory grows by a bigint.
  memory.grow(1);

  // A descriptor that is not inlined keeps the same rules.
  const descriptor = { address: "i64" as const, initial: 1n };
  const fromVariable = new WebAssembly.Memory(descriptor);
  assertExact<Equals<ReturnType<typeof fromVariable.grow>, bigint>>();
  assertExact<Equals<typeof fromVariable.buffer, ArrayBuffer>>();

  const typedDescriptor: WebAssembly.MemoryDescriptor<"i64"> = {
    address: "i64",
    initial: 1n,
  };
  const fromTypedDescriptor = new WebAssembly.Memory(typedDescriptor);
  assertExact<Equals<ReturnType<typeof fromTypedDescriptor.grow>, bigint>>();

  // @ts-expect-error A 64-bit memory is not a plain (32-bit) `WebAssembly.Memory`.
  const plain: WebAssembly.Memory = memory;
  assertType<WebAssembly.Memory>(plain);
}

function testSharedMemory64() {
  const memory = new WebAssembly.Memory({
    address: "i64",
    initial: 1n,
    maximum: 2n,
    shared: true,
  });
  assertExact<Equals<ReturnType<typeof memory.grow>, bigint>>();
  assertExact<Equals<typeof memory.buffer, ArrayBufferLike>>();

  const shared32 = new WebAssembly.Memory({
    initial: 1,
    maximum: 2,
    shared: true,
  });
  assertExact<Equals<ReturnType<typeof shared32.grow>, number>>();
  assertExact<Equals<typeof shared32.buffer, ArrayBufferLike>>();
}

function testTable32() {
  const table = new WebAssembly.Table({ element: "anyfunc", initial: 1 });
  assertExact<Equals<typeof table.length, number>>();
  assertExact<Equals<ReturnType<typeof table.grow>, number>>();
  assertType<number>(table.length + 1);
  table.get(0);
  table.set(0, null);

  // A plain `WebAssembly.Table` is a 32-bit table.
  const plain: WebAssembly.Table = table;
  assertType<number>(plain.length + 1);

  // A descriptor typed as `TableDescriptor` is a 32-bit one.
  const typedDescriptor: WebAssembly.TableDescriptor = {
    element: "externref",
    initial: 1,
  };
  const fromTypedDescriptor = new WebAssembly.Table(typedDescriptor);
  assertExact<Equals<typeof fromTypedDescriptor.length, number>>();

  // @ts-expect-error A 32-bit table takes numbers.
  new WebAssembly.Table({ element: "anyfunc", initial: 1n });
  // @ts-expect-error A 32-bit table is indexed by numbers.
  table.get(0n);
}

function testTable64() {
  const table = new WebAssembly.Table({
    address: "i64",
    element: "anyfunc",
    initial: 1n,
    maximum: 2n,
  });
  assertExact<Equals<typeof table.length, bigint>>();
  assertExact<Equals<ReturnType<typeof table.grow>, bigint>>();
  assertType<bigint>(table.grow(1n));
  table.get(0n);
  table.set(0n, null);

  // @ts-expect-error A 64-bit table takes bigints.
  new WebAssembly.Table({ address: "i64", element: "anyfunc", initial: 1 });
  // @ts-expect-error A 64-bit table is indexed by bigints.
  table.get(0);
  // @ts-expect-error A 64-bit table is indexed by bigints.
  table.set(0, null);
  // @ts-expect-error A 64-bit table grows by a bigint.
  table.grow(1);

  // A descriptor that is not inlined keeps the same rules.
  const descriptor = {
    address: "i64" as const,
    element: "externref" as const,
    initial: 1n,
  };
  const fromVariable = new WebAssembly.Table(descriptor);
  assertExact<Equals<typeof fromVariable.length, bigint>>();
}

function testUnknownAddressType() {
  // When `address` is not known statically, the values can be either.
  const memory = new WebAssembly.Memory({ address: addressType, initial: 1 });
  assertExact<Equals<ReturnType<typeof memory.grow>, number | bigint>>();

  const table = new WebAssembly.Table({
    address: addressType,
    element: "anyfunc",
    initial: 1,
  });
  assertExact<Equals<typeof table.length, number | bigint>>();
}

function testImports() {
  const memory64 = new WebAssembly.Memory({ address: "i64", initial: 1n });
  const table64 = new WebAssembly.Table({
    address: "i64",
    element: "anyfunc",
    initial: 1n,
  });
  const memory32 = new WebAssembly.Memory({ initial: 1 });
  const table32 = new WebAssembly.Table({ element: "anyfunc", initial: 1 });

  // 64-bit memories and tables can be imported, like 32-bit ones.
  const imports: WebAssembly.Imports = {
    env: { memory64, table64, memory32, table32 },
  };
  assertType<WebAssembly.Imports>(imports);
  assertType<WebAssembly.ImportValue>(memory64);
  assertType<WebAssembly.ImportValue>(table64);

  // Exports keep their 32-bit types.
  const exported: WebAssembly.ExportValue = memory32;
  assertType<WebAssembly.ExportValue>(exported);
  assertType<WebAssembly.ExportValue>(table32);
}
