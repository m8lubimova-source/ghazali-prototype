import React, { useState, useRef, useId, useLayoutEffect } from "react";
import { Check, ChevronDown } from "lucide-react";
export function Dropdown({
  label,
  items,
  value,
  onChange,
  disabled,
  error,
  placeholder = "Выберите вариант",
  compact = false,
  name,
}) {
  const id = useId(),
    trigger = useRef(null),
    menu = useRef(null),
    prefix = useRef({ key: "", time: 0 });
  const [open, show] = useState(false),
    [active, mark] = useState(0);
  const enabled = items
    .map((item, i) => (item.disabled ? -1 : i))
    .filter((i) => i >= 0);
  const selected = items.findIndex((i) => i.value === value);
  function start(index = selected) {
    mark(enabled.includes(index) ? index : enabled[0]);
    show(true);
  }
  function choose(i) {
    if (!enabled.includes(i)) return;
    show(false);
    trigger.current.focus({ preventScroll: true });
    onChange(items[i].value);
  }
  useLayoutEffect(() => {
    if (!open) return;
    const box = menu.current;
    function place() {
      const rect = trigger.current.getBoundingClientRect();
      const down = innerHeight - rect.bottom - 16,
        up = rect.top - (innerWidth <= 1080 ? 80 : 16);
      const above = down < Math.min(380, box.scrollHeight) && up > down;
      Object.assign(box.style, {
        maxHeight: Math.max(0, Math.min(380, above ? up : down)) + "px",
        bottom: above ? innerHeight - rect.top + 8 + "px" : "auto",
        top: above ? "auto" : rect.bottom + 8 + "px",
        left: rect.left + "px",
        width: rect.width + "px",
      });
    }
    function outside(e) {
      if (!box.contains(e.target) && !trigger.current.contains(e.target))
        show(false);
    }
    place();
    window.addEventListener("resize", place);
    document.addEventListener("scroll", place, true);
    document.addEventListener("pointerdown", outside, true);
    return () => {
      window.removeEventListener("resize", place);
      document.removeEventListener("scroll", place, true);
      document.removeEventListener("pointerdown", outside, true);
    };
  }, [open]);
  useLayoutEffect(() => {
    if (open)
      document
        .getElementById(id + active)
        ?.scrollIntoView({ block: "nearest" });
  }, [active, open, id]);
  function key(e) {
    const n = enabled.indexOf(active);
    if (e.key === "Escape" || e.key === "Tab") {
      if (e.key === "Escape" && open) {
        e.preventDefault();
        e.stopPropagation();
      }
      show(false);
      return;
    }
    if (["Enter", " "].includes(e.key)) {
      e.preventDefault();
      open ? choose(active) : start();
      return;
    }
    if (["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) {
      e.preventDefault();
      const index =
        e.key === "Home"
          ? enabled[0]
          : e.key === "End"
            ? enabled.at(-1)
            : !open
              ? selected >= 0
                ? selected
                : e.key === "ArrowUp"
                  ? enabled.at(-1)
                  : enabled[0]
              : enabled[
                  Math.min(
                    enabled.length - 1,
                    Math.max(0, n + (e.key === "ArrowUp" ? -1 : 1)),
                  )
                ];
      start(index);
      return;
    }
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const time = Date.now(),
        key =
          (time - prefix.current.time < 700 ? prefix.current.key : "") +
          e.key.toLowerCase();
      prefix.current = { key, time };
      const match = enabled.find((i) =>
        items[i].label.toLowerCase().startsWith(key),
      );
      if (match !== undefined) start(match);
    }
  }
  return (
    <div className={"g-select" + (compact ? " g-inline" : "")}>
      {!compact && (
        <label id={id + "label"} htmlFor={id}>
          {label}
        </label>
      )}
      <button
        ref={trigger}
        id={id}
        type="button"
        role="combobox"
        data-field={name}
        aria-label={label}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={open ? id + "list" : undefined}
        aria-activedescendant={open ? id + active : undefined}
        disabled={disabled || !enabled.length}
        aria-invalid={!!error}
        aria-describedby={error ? id + "error" : undefined}
        onBlur={() => show(false)}
        onKeyDown={key}
        onClick={() => (open ? show(false) : start())}
      >
        <span>{items[selected]?.label || placeholder}</span>
        <ChevronDown size={16} />
      </button>
      {error && <small id={id + "error"}>{error}</small>}
      {open && (
        <div
          role="listbox"
          aria-label={label}
          id={id + "list"}
          ref={menu}
          onMouseDown={(e) => e.preventDefault()}
        >
          {items.map(({ label, hint, price, disabled }, i) => (
            <div
              id={id + i}
              key={i}
              role="option"
              aria-selected={i === selected}
              aria-disabled={!!disabled}
              data-highlight={active === i}
              onMouseMove={() => !disabled && mark(i)}
              onClick={() => choose(i)}
            >
              <Check size={16} />
              <span className="g-option-copy">
                <span>{label}</span>
                {hint && <small>{hint}</small>}
              </span>
              {price && <strong>{price}</strong>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
