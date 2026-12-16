import React, { useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
const roots = new WeakMap(),
  patches = new WeakMap();
let revision = 0;
// Локальное обновление галереи, цены и результатов сохраняет фокус и введённые данные формы.
export function Region({ children, ...props }) {
  const ref = useRef(null);
  const [patch, setPatch] = useState(null);
  useLayoutEffect(() => {
    const el = ref.current;
    patches.set(el, setPatch);
    return () => patches.delete(el);
  }, []);
  return (
    <div ref={ref} {...props}>
      {patch ? (
        <React.Fragment key={patch.key}>{patch.node}</React.Fragment>
      ) : (
        children
      )}
    </div>
  );
}
export function draw(el, node) {
  const key = ++revision;
  if (patches.has(el)) return flushSync(() => patches.get(el)({ key, node }));
  if (!roots.has(el)) roots.set(el, createRoot(el));
  flushSync(() =>
    roots.get(el).render(<React.Fragment key={key}>{node}</React.Fragment>),
  );
}
