"use client";

import { useEffect, useRef, useState } from "react";

export function useMapPadding() {
  const mapArea = useRef<HTMLElement>(null);
  const searchPanel = useRef<HTMLDivElement>(null);
  const cardPanel = useRef<HTMLDivElement>(null);
  const [padding, setPadding] = useState({ left: 0, top: 0, bottom: 0 });

  useEffect(() => {
    const area = mapArea.current!;
    const search = searchPanel.current!;
    const cards = cardPanel.current!;
    const observer = new ResizeObserver(() => {
      const frame = area.getBoundingClientRect();
      const panel = search.getBoundingClientRect();
      const availableHeight = cards.getBoundingClientRect().top - frame.top;
      // Reserve the search column on wide screens and the search row on phones.
      const column = frame.width - (panel.right - frame.left) >= 360;
      setPadding({
        left: column ? Math.round(panel.right - frame.left) : 0,
        top: column ? 0 : Math.round(Math.min(panel.bottom - frame.top, availableHeight * 0.7)),
        bottom: Math.round(frame.height - availableHeight),
      });
    });
    for (const element of [area, search, cards]) observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { mapArea, searchPanel, cardPanel, padding };
}
