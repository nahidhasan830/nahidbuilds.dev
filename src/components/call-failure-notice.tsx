"use client";

import { CircleAlertIcon } from "lucide-react";
import { useEffect, useState } from "react";

const callFailurePattern = /^\[dialora\] (recaptcha_failed|call_error)\b/;
const microphoneDeniedCodes = [31401, 31402];

function isCallFailure([message, reason]: unknown[]) {
  return (
    typeof message === "string" &&
    callFailurePattern.test(message) &&
    !microphoneDeniedCodes.includes(reason as number)
  );
}

export function CallFailureNotice() {
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    const originalWarn = console.warn;

    console.warn = (...details: unknown[]) => {
      originalWarn(...details);
      if (isCallFailure(details)) setHasFailed(true);
    };

    return () => {
      console.warn = originalWarn;
    };
  }, []);

  return (
    <div aria-live="polite">
      {hasFailed && (
        <div className="mt-4 flex gap-3 rounded-xl bg-deep/8 p-4">
          <CircleAlertIcon aria-hidden className="mt-0.5 size-5 shrink-0" />
          <div>
            <p className="font-semibold">Call didn’t connect?</p>
            <p className="mt-1 text-sm leading-relaxed">
              Press the button again. If it still doesn’t work, reload this
              page.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
