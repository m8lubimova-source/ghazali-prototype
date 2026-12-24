import { Textarea, TextField } from "../src/kit";
import React, { useState, useRef, useId, useEffect } from "react";
import {
  ChevronDown,
  Check,
  Eye,
  EyeOff,
  X,
  LoaderCircle,
  ImagePlus,
  CircleAlert,
  CircleCheck,
  LockKeyhole,
} from "lucide-react";
import { formatPhone } from "./fieldTypes";
export function InputPreview({
  field: f,
  state = "empty",
  required = false,
  hints = true,
  live = false,
  onState,
}) {
  const id = useId(),
    ref = useRef(null),
    fileRef = useRef(null);
  const [value, setValue] = useState(
    ["empty", "focus", "hover"].includes(state)
      ? f.pair
        ? "|"
        : ""
      : state === "error"
        ? (f.bad ?? "")
        : f.example,
  );
  const [mode, setMode] = useState(state),
    [open, show] = useState(false),
    [active, highlight] = useState(0),
    [reveal, expose] = useState(false);
  const disabled = mode === "disabled",
    busy = mode === "loading",
    locked = mode === "readonly" || busy,
    editable = !locked && !disabled;
  const select = f.id === "select",
    file = f.id === "file",
    memo = ["comment", "review"].includes(f.id),
    has = !!(f.pair ? value.replace("|", "") : value).trim();
  const options =
    f.list?.filter(
      (v) => select || v.toLowerCase().includes(value.trim().toLowerCase()),
    ) || [];
  const error = mode === "error",
    success = mode === "success";
  useEffect(() => {
    if (open)
      document
        .getElementById(id + "-" + active)
        ?.scrollIntoView({ block: "nearest" });
  }, [open, active, id]);
  const change = (m) => {
    setMode(m);
    onState?.(m);
  };
  function update(v) {
    setValue(v);
    change((f.pair ? v.replace("|", "") : v) ? "filled" : "empty");
    highlight(0);
  }
  function validate() {
    if (!editable || !live) return;
    if (file) {
      onState?.(mode);
      return;
    }
    if (!has) {
      change(required ? "error" : "empty");
      return;
    }
    change(
      (f.valid ? f.valid(value.trim()) : f.list ? options.length > 0 : true)
        ? "success"
        : "error",
    );
  }
  function choose(v) {
    setValue(v);
    show(false);
    highlight(0);
    ref.current?.focus();
    change("filled");
  }
  function clear() {
    if (fileRef.current) fileRef.current.value = "";
    update(f.pair ? "|" : "");
    ref.current?.focus();
    show(false);
  }
  function handleKey(e) {
    if (!editable) return;
    if (f.list) {
      if (open && (e.key === "Home" || e.key === "End") && options.length) {
        e.preventDefault();
        highlight(e.key === "Home" ? 0 : options.length - 1);
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        show(false);
        return;
      }
      if (["ArrowDown", "ArrowUp"].includes(e.key)) {
        e.preventDefault();
        show(true);
        highlight(
          open && options.length
            ? (active + (e.key === "ArrowDown" ? 1 : -1) + options.length) %
                options.length
            : e.key === "ArrowUp"
              ? Math.max(0, options.length - 1)
              : Math.max(0, options.indexOf(value)),
        );
        return;
      }
      if (e.key === "Enter" || (select && e.key === " ")) {
        e.preventDefault();
        if (!open) show(true);
        else if (options[active]) choose(options[active]);
        else e.target.blur();
        return;
      }
    }
    if (e.key === "Enter" && !memo) e.target.blur();
  }
  const msg = error
    ? !has && required
      ? "Заполните поле."
      : f.error
    : success
      ? "Всё верно"
      : busy
        ? "Проверяем…"
        : disabled
          ? "Поле недоступно"
          : locked
            ? "Только для чтения"
            : hints
              ? f.hint
              : "";
  const shared = {
    disabled,
    readOnly: locked,
    required,
    "aria-invalid": error,
    "aria-describedby": id + "-hint",
    autoComplete: "off",
    onKeyDown: handleKey,
  };
  const Start = f.icon;
  const selectAttrs = f.list
    ? {
        role: "combobox",
        "aria-expanded": open,
        "aria-controls": open ? id + "-options" : undefined,
        "aria-activedescendant":
          open && options[active] ? id + "-" + active : undefined,
        "aria-autocomplete": select ? "none" : "list",
        onClick: () => {
          if (editable) {
            if (!open) highlight(Math.max(0, options.indexOf(value)));
            show(select ? !open : true);
          }
        },
        onFocus: () => {
          if (!select && editable && live && mode !== "focus") show(true);
        },
      }
    : {};
  function control(i = 0) {
    const val = f.pair ? value.split("|")[i] || "" : value;
    const left = ["search", "address", "city", "url"].includes(f.id);
    const attrs = {
      ...shared,
      ...selectAttrs,
      ref: i === 0 ? ref : undefined,
      id: i === 0 ? id : id + "b",
      placeholder: f.placeholder,
      value: val,
      readOnly: locked || select,
      onChange: (e) => {
        let v = e.target.value;
        if (f.numeric)
          v = v.replace(/\D/g, "").slice(0, f.id === "sms" ? 4 : 9);
        if (f.id === "phone")
          v = v === "+7" && value.length > 2 ? "" : formatPhone(v);
        if (f.pair) {
          const both = value.split("|");
          both[i] = v;
          v = both.join("|");
        }
        update(v);
        if (f.list) show(true);
      },
    };
    return (
      <div className="gl-box" data-mode={mode} key={i}>
        {left && <Start className="gl-prefix" size={20} />}
        {memo ? (
          <Textarea
            embedded
            {...attrs}
            maxLength={f.id === "review" ? 500 : undefined}
            rows={3}
          />
        ) : file ? (
          <>
            <button
              ref={ref}
              type="button"
              className="gl-file"
              id={id}
              disabled={disabled}
              aria-disabled={locked}
              aria-describedby={id + "-hint"}
              onClick={() => editable && fileRef.current.click()}
            >
              <ImagePlus size={20} />
              <span>{value || f.placeholder}</span>
            </button>
            <input
              hidden
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(e) => {
                let img = e.target.files[0];
                if (!img) return;
                let ok =
                  ["image/jpeg", "image/webp", "image/png"].includes(
                    img.type,
                  ) && img.size <= 10485760;
                setValue(ok ? img.name : "");
                change(ok ? "success" : "error");
                e.target.value = "";
              }}
            />
          </>
        ) : (
          <TextField
            {...attrs}
            type={reveal ? "text" : f.type || "text"}
            inputMode={f.numeric ? "numeric" : undefined}
            aria-label={f.pair?.[i]}
            spellCheck={false}
          />
        )}
        {f.unit && <span className="gl-unit">{f.unit}</span>}
        {editable && f.id === "password" && (
          <button
            type="button"
            aria-label={reveal ? "Скрыть пароль" : "Показать пароль"}
            onClick={() => expose(!reveal)}
          >
            {reveal ? <EyeOff /> : <Eye />}
          </button>
        )}
        {editable &&
          has &&
          !memo &&
          !f.pair &&
          !select &&
          f.id !== "password" &&
          f.id !== "date" && (
            <button
              type="button"
              aria-label="Очистить"
              onMouseDown={(e) => e.preventDefault()}
              onClick={clear}
            >
              <X />
            </button>
          )}
        {select && <ChevronDown className="gl-tail" size={18} />}
        {busy && i === 0 && (
          <LoaderCircle className="gl-tail gl-spin" size={18} />
        )}
        {mode === "readonly" && i === 0 && (
          <LockKeyhole className="gl-tail" size={16} />
        )}
      </div>
    );
  }
  return (
    <div
      className="gl-field"
      data-type={f.id}
      data-mode={mode}
      onFocus={(e) => {
        if (
          live &&
          editable &&
          !has &&
          !error &&
          e.target.matches("input,textarea,.gl-file")
        )
          onState?.("focus");
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          show(false);
          if (mode !== "error") validate();
        }
      }}
    >
      <label htmlFor={id}>
        {f.label}
        {required && <span> *</span>}
      </label>
      <div className="gl-wrap">
        {f.pair ? (
          <div className="gl-pair">
            {f.pair.map((t, i) => (
              <div key={t}>
                <label htmlFor={i === 0 ? id : id + "b"}>{t}</label>
                {control(i)}
              </div>
            ))}
          </div>
        ) : (
          control()
        )}
        {open && editable && (
          <div
            className="gl-menu"
            id={id + "-options"}
            role="listbox"
            aria-label={f.label}
          >
            {options.map((v, i) => (
              <button
                type="button"
                key={v}
                tabIndex={-1}
                role="option"
                aria-selected={value === v}
                id={id + "-" + i}
                data-active={active === i}
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => highlight(i)}
                onClick={() => choose(v)}
              >
                {v}
                {value === v && <Check size={16} />}
              </button>
            ))}
            {!options.length && (
              <span>
                {f.id === "address"
                  ? "Можно оставить введённый адрес"
                  : "Ничего не найдено"}
              </span>
            )}
          </div>
        )}
      </div>
      <div className="gl-assist" id={id + "-hint"} aria-live="polite">
        {error ? (
          <CircleAlert size={16} />
        ) : success ? (
          <CircleCheck size={16} />
        ) : null}
        <span>{msg}</span>
        {f.id === "review" && <span>{value.length}/500</span>}
      </div>
    </div>
  );
}
