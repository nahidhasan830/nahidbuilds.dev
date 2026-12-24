"use client";

import { LoaderCircleIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const placeholderBars = [
  { id: "far-left", height: "h-8" },
  { id: "left", height: "h-9" },
  { id: "near-left", height: "h-11" },
  { id: "center", height: "h-12" },
  { id: "near-right", height: "h-11" },
  { id: "right", height: "h-9" },
  { id: "far-right", height: "h-8" },
];

function CallWidgetPlaceholder() {
  return (
    <div className="absolute inset-0 flex flex-col items-center px-4 pt-19">
      <div aria-hidden className="flex h-12 animate-pulse items-center gap-2">
        {placeholderBars.map(({ id, height }) => (
          <span key={id} className={`w-2 rounded-sm bg-deep/15 ${height}`} />
        ))}
      </div>
      <p className="mt-26 flex h-10.5 w-full max-w-75 items-center justify-center gap-2 rounded-full bg-deep/10 text-sm">
        <LoaderCircleIcon aria-hidden className="size-4 animate-spin" />
        Loading the agent
      </p>
    </div>
  );
}

export function CallWidget({ widgetKey }: { widgetKey: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new ResizeObserver(([container]) => {
      setIsLoaded(container.contentRect.height > 0);
    });
    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative mt-4 min-h-77.5">
      {!isLoaded && <CallWidgetPlaceholder />}
      <div ref={containerRef} data-dialora-widget={widgetKey} />
    </div>
  );
}
