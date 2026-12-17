import { describe, it, expect } from 'vitest';

// Generated deterministically by Break It (Pack #2: Silent-Failure / ex-Loud Fail)
// Target: src/core/testStatusState.ts:627 (tryReadCachedTestStatusRun)
describe("silent-failure :: tryReadCachedTestStatusRun (src/core/testStatusState.ts:627)", () => {
  it('fails loudly when upstream dependency returns HTTP 500 or throws', async () => {
    const origFetch = globalThis.fetch;
    globalThis.fetch = async () => new Response('upstream boom', { status: 500 });
    try {
      const mod = await import("../../src/core/testStatusState.ts");
      const target = mod["tryReadCachedTestStatusRun"];
      expect(typeof target).toBe('function');
      await expect(Promise.resolve().then(() => target('https://example.invalid/test'))).rejects.toThrow();
    } finally {
      globalThis.fetch = origFetch;
    }
  });
});
