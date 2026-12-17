import React, { useState, useRef, useEffect } from "react";
import {
  LayoutGrid,
  RotateCcw,
  ArrowUpRight,
  SlidersHorizontal,
  Columns2,
  Check,
  ChevronDown,
  MousePointer2,
} from "lucide-react";
import { Logo } from "../src/kit";
import { InputPreview } from "./InputPreview";
import { groups, fields, states } from "./fieldTypes";
import "./fields.css";

function Switch({ value, set, children }) {
  return (
    <button
      type="button"
      className="gl-switch"
      role="switch"
      aria-checked={value}
      onClick={() => set(!value)}
    >
      <i />
      {children}
    </button>
  );
}
export function FieldLab() {
  useEffect(() => {
    if (window.self !== window.top) return;
    const title = document.title;
    document.title = "Поля ввода · Ghazali";
    return () => {
      document.title = title;
    };
  }, []);
  const [type, setType] = useState("text"),
    [compare, toggle] = useState(false),
    [required, requireField] = useState(false),
    [hints, hint] = useState(true);
  const [demo, setDemo] = useState({ preset: "empty", rev: 0 }),
    [current, setCurrent] = useState("empty");
  const area = useRef(null);
  const f = fields.find((x) => x.id === type);
  function pick(state) {
    setDemo((old) => ({ preset: state, rev: old.rev + 1 }));
    setCurrent(state);
    if (state === "focus")
      requestAnimationFrame(() =>
        area.current
          ?.querySelector(
            ".gl-field input:not([hidden]),.gl-field textarea,.gl-file",
          )
          ?.focus({ preventScroll: true }),
      );
  }
  function navigate(next) {
    setType(next);
    pick("empty");
    if (area.current?.getBoundingClientRect().top < 0)
      area.current.scrollIntoView({ block: "start" });
  }
  function reset() {
    requireField(false);
    hint(true);
    pick("empty");
  }
  return (
    <div className="gl">
      <div className="gl-top">
        <div className="gl-width gl-head">
          <Logo />
          <span>UI-кит</span>
          <a
            href={
              location.pathname.endsWith("iframe.html")
                ? "./iframe.html?id=kit--gallery&viewMode=story#fields"
                : "./#fields"
            }
            target="_top"
          >
            <LayoutGrid size={18} />
            <span>Все компоненты</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
      <div className="gl-width gl-content">
        <div className="gl-title">
          <h1>Поля ввода</h1>
          <button type="button" onClick={reset}>
            <RotateCcw size={17} />
            Сбросить
          </button>
        </div>
        <div className="gl-layout">
          <aside aria-label="Виды полей">
            {groups.map(([group, items]) => (
              <section key={group}>
                <h3>{group}</h3>
                {items.map(({ id, title, icon: Icon }) => (
                  <button
                    type="button"
                    key={id}
                    aria-pressed={type === id}
                    onClick={() => navigate(id)}
                  >
                    <Icon size={18} />
                    {title}
                    {type === id && <Check size={16} />}
                  </button>
                ))}
              </section>
            ))}
          </aside>
          <div className="gl-mobile">
            <f.icon size={20} />
            <select
              aria-label="Вид поля"
              onChange={(e) => navigate(e.target.value)}
              value={type}
            >
              {groups.map(([group, items]) => (
                <optgroup key={group} label={group}>
                  {items.map(({ id, title }) => (
                    <option key={id} value={id}>
                      {title}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <ChevronDown size={18} />
          </div>
          <div className="gl-body" ref={area}>
            <div className="gl-panel">
              <div className="gl-bar">
                <h2>{f.title}</h2>
                <div className="gl-tabs">
                  {[false, true].map((c, i) => (
                    <button
                      type="button"
                      key={i}
                      aria-pressed={compare === c}
                      onClick={() => {
                        toggle(c);
                        pick("empty");
                      }}
                    >
                      {c ? <Columns2 size={16} /> : <MousePointer2 size={16} />}
                      {c ? "Сравнить" : "Попробовать"}
                    </button>
                  ))}
                </div>
              </div>
              {compare ? (
                <div className="gl-compare" key={type + demo.rev}>
                  {Object.entries(states).map(([k, title]) => (
                    <section key={k}>
                      <h3>{title}</h3>
                      <InputPreview
                        field={f}
                        state={k}
                        required={required}
                        hints={hints}
                      />
                    </section>
                  ))}
                </div>
              ) : (
                <>
                  <div className="gl-canvas">
                    <div className="gl-sample">
                      <InputPreview
                        key={type + demo.rev}
                        field={f}
                        state={demo.preset}
                        live
                        required={required}
                        hints={hints}
                        onState={setCurrent}
                      />
                    </div>
                  </div>
                  <div className="gl-states">
                    <h3>Состояние</h3>
                    <div>
                      {Object.entries(states).map(([k, title]) => (
                        <button
                          type="button"
                          key={k}
                          aria-pressed={current === k}
                          onClick={() => pick(k)}
                        >
                          {k === "readonly" ? (
                            <>
                              <span className="gl-long">{title}</span>
                              <span className="gl-short">Чтение</span>
                            </>
                          ) : (
                            title
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
              <div className="gl-config">
                <SlidersHorizontal size={17} />
                <Switch value={required} set={requireField}>
                  Обязательное
                </Switch>
                <Switch value={hints} set={hint}>
                  Подсказка
                </Switch>
              </div>
            </div>
            <div className="gl-panel gl-guide">
              <h2>Стиль поля</h2>
              <div className="gl-specs">
                <section>
                  <h3>Подпись</h3>
                  <span>Inter Medium · 14/20</span>
                </section>
                <section>
                  <h3>Текст</h3>
                  <span>Inter Regular · 16/22</span>
                </section>
                <section>
                  <h3>Скругление</h3>
                  <span>12 px</span>
                </section>
                <section>
                  <h3>Фокус</h3>
                  <span>1 px внутри</span>
                </section>
              </div>
              <div className="gl-palette">
                {[
                  ["Фон", "surface"],
                  ["Наведение", "hover"],
                  ["Фокус", "focus"],
                  ["Контур", "ring"],
                ].map(([label, t]) => (
                  <div key={t}>
                    <i style={{ background: "var(--textarea-" + t + ")" }} />
                    <div>
                      {label}
                      <small>
                        {
                          {
                            surface: "#F3F5F8",
                            hover: "#EEF1F5",
                            focus: "#FFFFFF",
                            ring: "#1065CF",
                          }[t]
                        }
                      </small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
