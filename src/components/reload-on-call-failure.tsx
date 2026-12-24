"use client";

import { useEffect } from "react";

const callFailurePattern = /^\[dialora\] (recaptcha_failed|call_error)\b/;
const microphoneDeniedCodes = [31401, 31402];
const reloadDelayMs = 1500;

function isCallFailure([message, reason]: unknown[]) {
  return (
    typeof message === "string" &&
    callFailurePattern.test(message) &&
    !microphoneDeniedCodes.includes(reason as number)
  );
}

export function ReloadOnCallFailure() {
  useEffect(() => {
    const originalWarn = console.warn;
    let reloadTimer: number | undefined;

    console.warn = (...details: unknown[]) => {
      originalWarn(...details);
      if (reloadTimer === undefined && isCallFailure(details)) {
        reloadTimer = window.setTimeout(
          () => window.location.reload(),
          reloadDelayMs,
        );
      }
    };

    return () => {
      console.warn = originalWarn;
      window.clearTimeout(reloadTimer);
    };
  }, []);

  return null;
}
