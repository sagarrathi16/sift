import { describe, it, expect } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import * as os from "node:os";
import { tryReadCachedTestStatusRun } from "../../src/core/testStatusState.js";
import { InvalidCachedTestStatusRunError } from "../../src/core/testStatusState.js";

describe("tryReadCachedTestStatusRun silent failure bug reproduction", () => {
  it("fails explicitly with InvalidCachedTestStatusRunError instead of returning null when cache file contains invalid payload", () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "test-status-test-"));
    const statePath = path.join(tmpDir, "test-status.json");

    try {
      // Write invalid JSON / invalid schema payload that readCachedTestStatusRun rejects
      fs.writeFileSync(statePath, JSON.stringify({ invalidField: true }), "utf8");

      // The bug in tryReadCachedTestStatusRun catches all errors and returns null silently.
      // The honest contract expects tryReadCachedTestStatusRun (or the underlying read) 
      // to either throw or not swallow schema/parsing validation errors as null.
      // Wait, let's check what tryReadCachedTestStatusRun is supposed to do.
      // The task description states:
      // "reproduces the suspected silent-failure bug in src/core/testStatusState.ts:627 (tryReadCachedTestStatusRun)"
      // "Expected honest contract: Fail explicitly with typed error or validated Result type instead of silent default literal"
      // Therefore, calling tryReadCachedTestStatusRun with an invalid cache payload should throw InvalidCachedTestStatusRunError 
      // instead of returning null.
      expect(() => {
        tryReadCachedTestStatusRun(statePath);
      }).toThrow(InvalidCachedTestStatusRunError);
    } finally {
      try {
        fs.rmSync(tmpDir, { recursive: true, force: true });
      } catch {}
    }
  });
});
