import { afterEach, describe, expect, test, vi } from "vitest";

import { isSecureCookie } from "../src/lib/secure-cookie";

describe("isSecureCookie", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  test("requires HTTPS in production by default", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_COOKIE_SECURE", "");
    expect(isSecureCookie()).toBe(true);
  });

  test("allows plain HTTP only when NEXT_COOKIE_SECURE is explicitly false", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_COOKIE_SECURE", "false");
    expect(isSecureCookie()).toBe(false);
  });

  test("stays secure for any other override value, including a typo", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_COOKIE_SECURE", "0");
    expect(isSecureCookie()).toBe(true);
  });

  test("is not secure outside production", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("NEXT_COOKIE_SECURE", "");
    expect(isSecureCookie()).toBe(false);
  });
});
