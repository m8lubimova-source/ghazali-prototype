import React, { useEffect, useState } from "react";
import {
  ChevronDown,
  LayoutGrid,
  Shapes,
  Palette,
  MousePointer2,
  TextCursorInput,
  ListChecks,
  ShoppingBag,
  Truck,
  Star,
  Compass,
  MessageCircle,
  PanelsTopLeft,
  Search,
  RotateCcw,
  ArrowUpRight,
  Link2,
  Check,
} from "lucide-react";
import * as K from "../src/kit";
import {
  Status,
  NavMenu,
  Scale,
  Delivery,
  CityWindow,
  Notice,
  Bill,
  Pager,
} from "./Examples";
import { SizeMenu, Sorting, MenuStates, Dropdown } from "./Dropdown";
import * as B from "./Base.stories";
import * as C from "./Catalog.stories";
import * as D from "./Choice.stories";

import * as M from "./Messages.stories";
import * as N from "./Navigation.stories";
import * as O from "./Order.stories";
import * as R from "./Reviews.stories";
import CardsLab, { Photos, Toggle } from "./CardsLab";
import { fields, states } from "./fieldTypes";
import { InputPreview } from "./InputPreview";
import "./fields.css";
import "./kit-lab.css";
const fieldsUrl = !location.pathname.endsWith("iframe.html")
  ? "./?fields"
  : "./iframe.html?id=fields--gallery&viewMode=story";
function Inputs() {
  const [key, set] = useState("text"),
    [state, choose] = useState("empty");
  return (
    <div className="kit-stack">
      <div className="gh-controls">
        <Dropdown
          compact
          label="Поле"
          items={fields.map((f) => ({ label: f.title, value: f.id }))}
          value={key}
          onChange={set}
        />
        <Dropdown
          compact
          label="Состояние"
          items={Object.entries(states).map(([value, label]) => ({
            value,
            label,
          }))}
          value={state}
          onChange={choose}
        />
      </div>
      <div className="gl">
        <InputPreview
          key={key + state}
          field={fields.find((f) => f.id === key)}
          state={state}
          live
        />
      </div>
      <a className="gh-link" href={fieldsUrl}>
        Сравнить все состояния полей <ArrowUpRight size={17} />
      </a>
    </div>
  );
}
function Buttons() {
  const [size, set] = useState("M"),
    [n, add] = useState(0),
    [full, expand] = useState(false);
  return (
    <div className="kit-stack">
      <div className="gh-controls">
        <Toggle
          label="Размер"
          values={["S", "M", "L"]}
          value={size}
          set={set}
        />
        <Toggle
          label="Ширина"
          values={["По тексту", "На всю ширину"]}
          value={full ? "На всю ширину" : "По тексту"}
          set={(v) => expand(v === "На всю ширину")}
        />
      </div>
      {["primary", "secondary"].map((v) => (
        <div key={v} className="kit-row">
          {["default", "loading", "disabled"].map((state) => (
            <K.Button
              key={state}
              variant={v}
              size={{ L: "lg", M: "md", S: "sm" }[size]}
              fullWidth={full}
              state={state}
              onClick={() => add(n + 1)}
            >
              В корзину
            </K.Button>
          ))}
        </div>
      ))}
      {n > 0 && <div role="status">В корзине · {n}</div>}
    </div>
  );
}
function Actions() {
  const [liked, set] = useState(false),
    [count, add] = useState(1),
    [open, show] = useState(false);
  return (
    <div className="kit-row">
      <K.LinkButton icon="right" onClick={() => add(count + 1)}>
        Добавить товар
      </K.LinkButton>
      <K.IconButton
        icon="cart"
        label={"Очистить корзину, " + count}
        count={count}
        onClick={() => add(0)}
      />
      <K.IconButton
        icon="heart"
        label="Избранное"
        active={liked}
        onClick={() => set(!liked)}
      />
      <K.OverlayButton icon="zoom" count="4 фото" onClick={() => show(true)} />
      <K.Modal open={open} title="Фотографии" onClose={() => show(false)}>
        <Photos />
      </K.Modal>
    </div>
  );
}
function ColorScale() {
  const [copied, set] = useState("");
  return (
    <>
      {[
        "bg-page bg-surface bg-surface-muted bg-surface-hover bg-surface-pressed",
        "fg-primary fg-secondary fg-disabled fg-size fg-link",
        "bg-accent-subtle bg-accent-subtle-hover bg-accent bg-accent-hover bg-accent-pressed",
        "bg-danger-subtle fg-danger bg-warning fg-warning fg-success",
        "textarea-surface textarea-hover textarea-focus textarea-ring",
      ].map((line) => (
        <div className="gh-swatches" key={line}>
          {line.split(" ").map((name) => {
            const color = getComputedStyle(document.documentElement)
              .getPropertyValue("--" + name)
              .trim();
            return (
              <button
                key={name}
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(color);
                    set(name);
                  } catch {
                    set("");
                  }
                }}
              >
                <i style={{ background: color }} />
                {name}
                <span>{copied === name ? "Скопировано" : color}</span>
              </button>
            );
          })}
        </div>
      ))}
    </>
  );
}
function Sizes() {
  const [count, set] = useState(4),
    [width, resize] = useState(193);
  return (
    <div className="kit-stack">
      <Toggle
        label="Размеры"
        values={[1, 2, 4, 12, 24]}
        value={count}
        set={set}
      />
      <label className="gh-controls">
        Ширина · {width} px
        <input
          type="range"
          min="112"
          max="450"
          value={width}
          onChange={(e) => resize(+e.target.value)}
        />
      </label>
      <C.SizeTags.render count={count} width={width} />
    </div>
  );
}
function Track() {
  const [status, set] = useState(2);
  return (
    <div className="kit-stack">
      <Toggle
        label="Этап заказа"
        values={[1, 2, 3, 4, 5]}
        value={status + 1}
        set={(n) => set(n - 1)}
      />
      <O.OrderTimeline.render status={status} />
      <div className="kit-row">
        {["accepted", "packed", "shipped", "delivered", "delayed"].map((s) => (
          <Status key={s} status={s} />
        ))}
      </div>
    </div>
  );
}
function Summary() {
  const [mode, set] = useState("Пункт выдачи"),
    [paid, next] = useState(false);
  return (
    <div className="kit-stack">
      <Toggle
        label="Доставка"
        values={["Пункт выдачи", "Курьер"]}
        value={mode}
        set={(v) => {
          next(false);
          set(v);
        }}
      />
      <K.CheckoutSteps step={paid ? "payment" : "delivery"} />
      {paid ? (
        <K.LinkButton onClick={() => next(false)}>
          Вернуться к доставке
        </K.LinkButton>
      ) : (
        <Bill courier={mode === "Курьер"} onNext={() => next(true)} />
      )}
    </div>
  );
}

function IconLibrary() {
  const [size, set] = useState(24);
  return (
    <div className="kit-stack">
      <Toggle
        label="Размер иконок"
        values={[16, 20, 24, 32, 48]}
        value={size}
        set={set}
      />
      <div className="gh-icons">
        {"reset clear card undo shield file chat list maximize heart search cart menu pin location chevron-down chevron-right chevron-left plus minus check truck phone mail arrow-right arrow-left arrow-up-right filter star upload trash share copy package empty-favorites empty-search empty-cart load-error maintenance success not-found order-lookup camera map info circle-alert alert loader clock"
          .split(" ")
          .map((name) => (
            <div key={name}>
              <K.Icon name={name} size={size} />
              {name}
            </div>
          ))}
      </div>
    </div>
  );
}
function FilterFields() {
  return (
    <form className="kit-filter-fields" onSubmit={(e) => e.preventDefault()}>
      <div className="two">
        <K.FilterField prefix="от" placeholder="1 400" aria-label="Цена от" />
        <K.FilterField prefix="до" placeholder="108 000" aria-label="Цена до" />
      </div>
      <div className="two">
        <K.FilterField label="Длина" placeholder="0" />
        <K.FilterField label="Ширина" placeholder="0" />
      </div>
      <K.FilterReset type="reset" />
    </form>
  );
}
function Checkboxes() {
  return (
    <div id="filter-draft">
      <div className="facet">
        <K.Checkbox label="Гостиная" count={180} />
        <K.Checkbox label="Спальня" count={92} defaultChecked />
        <K.Checkbox label="Кабинет" count={0} disabled />
      </div>
    </div>
  );
}
function Typography() {
  return (
    <div className="kit-stack">
      {[
        [
          "Заголовок страницы",
          "500 36px/1.2 playfair-display,serif",
          "Playfair Display · 36",
        ],
        ["Заголовок раздела", "600 20px/26px Inter", "Inter · 20/26"],
        ["Основной текст", "400 16px/22px Inter", "Inter · 16/22"],
        ["Кнопка L", "600 18px/24px Inter", "Inter · 18/24"],
        ["Кнопка M", "600 16px/22px Inter", "Inter · 16/22"],
        ["Кнопка S", "600 14px/20px Inter", "Inter · 14/20"],
        ["Подпись поля", "500 14px/20px Inter", "Inter · 14/20"],
        ["Подсказка", "400 14px/20px Inter", "Inter · 14/20"],
        ["Размер ковра", "500 12px/16px Inter", "Inter · 12/16"],
      ].map(([label, font, info]) => (
        <div key={label} className="gh-controls">
          <span style={{ font, color: "var(--fg-primary)" }}>{label}</span>
          {info}
        </div>
      ))}
    </div>
  );
}
function Screens() {
  const options = {
    Избранное: [
      "empty-favorites",
      "В избранном пока пусто",
      "Нажмите на сердечко на странице товара.",
    ],
    Корзина: ["empty-cart", "Корзина пуста"],
    Поиск: ["empty-search", "Ничего не найдено"],
    Ошибка: ["load-error", "Не удалось загрузить товары"],
    404: ["not-found", "Страница не найдена"],
    Успех: ["success", "Заказ оформлен"],
  };
  const [choice, set] = useState("Избранное");
  const [variant, title, description] = options[choice];
  return (
    <div className="kit-stack">
      <Toggle
        label="Состояние экрана"
        values={Object.keys(options)}
        value={choice}
        set={set}
      />
      <K.StatusMessage {...{ variant, title, description }}>
        <K.Button href="#catalog">Перейти в каталог</K.Button>
      </K.StatusMessage>
    </div>
  );
}
const groups = [
  [
    "catalog",
    "Карточки товара",
    LayoutGrid,
    [["Каталог и избранное", CardsLab, "товар ковёр размеры"]],
  ],
  [
    "product",
    "Страница товара",
    ShoppingBag,
    [
      ["Галерея и миниатюры", Photos],
      ["Выбор размера", SizeMenu],
      ["Размеры в одну строку", Sizes],
      [
        "Метки",
        () => (
          <div className="kit-row">
            <K.Tag>130×200</K.Tag>
            <K.Tag tone="success">В наличии</K.Tag>
          </div>
        ),
      ],
      C.SpecsList,
    ],
  ],
  [
    "buttons",
    "Кнопки",
    MousePointer2,
    [
      ["Шкала размеров и бейдж корзины", Scale],
      ["Основные и второстепенные", Buttons, "загрузка недоступно"],
      ["Ссылки, иконки и счётчики", Actions, "корзина фотография избранное"],
    ],
  ],
  [
    "fields",
    "Поля ввода",
    TextCursorInput,
    [["Поля и состояния", Inputs, fields.map((f) => f.title).join(" ")]],
  ],
  [
    "dropdowns",
    "Выпадающие списки",
    ChevronDown,
    [
      ["Сортировка", Sorting],
      ["Размер, описание и цена", SizeMenu],
      ["Ошибка и недоступное поле", MenuStates],
    ],
  ],
  [
    "filters",
    "Фильтры и выбор",
    ListChecks,
    [
      ["Поля фильтра", FilterFields],
      D.Chip,
      ["Чекбоксы", Checkboxes],
      D.Radio,
      ["Способ доставки", Delivery],
    ],
  ],
  [
    "navigation",
    "Навигация",
    Compass,
    [
      N.Tabs,
      ["Страницы", Pager],
      N.Breadcrumbs,
      ["Меню", NavMenu],
      ["Город", () => <CityWindow trigger />],
      [
        "Ссылка подвала",
        () => (
          <K.FooterLink className="g-footer" href="#checkout">
            Доставка и оплата
          </K.FooterLink>
        ),
      ],
    ],
  ],
  [
    "checkout",
    "Корзина и доставка",
    Truck,
    [
      O.QuantityStepper,
      ["Оформление и итог", Summary, "оплата шаги курьер"],
      O.MapPin,
      ["Статусы и отслеживание", Track, "заказ"],
    ],
  ],
  [
    "reviews",
    "Отзывы и фото",
    Star,
    [
      R.ReviewCard,
      R.RatingInput,
      R.RatingStars,
      R.PhotoUpload,
      R.PhotoThumbnail,
    ],
  ],
  [
    "messages",
    "Сообщения",
    MessageCircle,
    [
      ["Уведомления", Notice, "ошибка предупреждение"],
      M.Note,
      M.FaqItem,
      ["Пустой экран и подтверждение", Screens, "успех избранное статус"],
    ],
  ],
  [
    "dialogs",
    "Окна и панели",
    PanelsTopLeft,
    [
      ["Диалог", CityWindow],
      ["Нижняя панель", () => <CityWindow sheet />],
    ],
  ],
  [
    "brand",
    "Цвета и шрифты",
    Palette,
    [
      ["Палитра", ColorScale, "токены"],
      ["Типографика", Typography, "шрифт текст"],
      B.Logo,
    ],
  ],
  ["icons", "Иконки", Shapes, [["Lucide", IconLibrary]]],
].map(([id, title, Icon, items]) => ({
  id,
  title,
  Icon,
  items: items.map((x) =>
    Array.isArray(x) ? { name: x[0], render: x[1], keywords: x[2] } : x,
  ),
}));

const guide = { id: "all", title: "Все компоненты", Icon: LayoutGrid };
const sections = [guide, ...groups];
const current = () =>
  sections.find((g) => g.id === location.hash.slice(1)) || guide;
export default function KitLab() {
  const [group, select] = useState(current),
    [query, search] = useState(""),
    [version, reset] = useState(0),
    [copied, copy] = useState(false);
  useEffect(() => {
    const navigate = () => {
      const target = current();
      select(target);
      search("");
      requestAnimationFrame(() => {
        if (target === guide) window.scrollTo(0, 0);
        else
          document
            .getElementById("group-" + target.id)
            ?.scrollIntoView({ block: "start" });
      });
    };
    navigate();
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);

  useEffect(() => {
    let pending = 0;
    function scroll() {
      if (!pending)
        pending = requestAnimationFrame(() => {
          pending = 0;
          const active = groups
            .filter(
              (g) =>
                document
                  .getElementById("group-" + g.id)
                  ?.getBoundingClientRect().top <= 110,
            )
            .at(-1);
          select(active || guide);
        });
    }
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", scroll);
      cancelAnimationFrame(pending);
    };
  }, []);
  useEffect(() => {
    document.title = "Каталог компонентов · Ghazali";
  }, []);
  const results = groups.filter((g) =>
    [g.title, ...g.items.flatMap((x) => [x.name, x.keywords])]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <div className="gh-kit">
      <div className="gl">
        <div className="gl-top">
          <div className="gl-width gl-head">
            <K.Logo />
            <span>UI-кит</span>
            {location.pathname.endsWith("iframe.html") && (
              <a href="../ui-kit/" target="_top">
                Открыть каталог <ArrowUpRight size={17} />
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="gh-width">
        <div className="gh-title">
          <h1>Каталог компонентов</h1>
          <div>
            <button
              aria-label="Скопировать ссылку"
              title="Скопировать ссылку"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(
                    location.href.split("#")[0] + "#" + group.id,
                  );
                  copy(true);
                  setTimeout(() => copy(false), 1800);
                } catch {
                  window.prompt("Ссылка", location.href);
                }
              }}
            >
              {copied ? <Check /> : <Link2 />}
            </button>
            <button
              aria-label="Сбросить"
              onClick={() => {
                reset(version + 1);
                search("");
              }}
            >
              <RotateCcw />
              <span>Сбросить</span>
            </button>
          </div>
        </div>
        <div className="gh-layout">
          <aside className="gh-nav">
            <label>
              <Search size={18} />
              <input
                aria-label="Поиск компонентов"
                type="search"
                placeholder="Найти компонент"
                value={query}
                onChange={(e) => search(e.target.value)}
              />
            </label>
            <div>
              {(query ? results : sections).map(({ id, title, Icon }) => (
                <a
                  href={"#" + id}
                  key={id}
                  aria-current={id === group.id ? "page" : undefined}
                  onClick={() => {
                    search("");
                    if (id === "all") window.scrollTo(0, 0);
                    else
                      document.getElementById("group-" + id)?.scrollIntoView();
                  }}
                >
                  <Icon size={19} />
                  {title}
                </a>
              ))}
              {!results.length && <p>Ничего не найдено</p>}
            </div>
          </aside>
          <div className="gh-mobile">
            <Dropdown
              label="Раздел"
              compact
              items={sections.map((g) => ({ label: g.title, value: g.id }))}
              value={group.id}
              onChange={(v) => {
                location.hash = v;
                if (v === "all") window.scrollTo(0, 0);
                else document.getElementById("group-" + v)?.scrollIntoView();
              }}
            />
          </div>
          <div
            id="main"
            className="gh-content"
            key={version}
            onClick={(e) => {
              const a = e.target.closest("a");
              if (
                a &&
                !e.defaultPrevented &&
                a.hash &&
                a.hash === location.hash
              )
                document
                  .getElementById("group-" + a.hash.slice(1))
                  ?.scrollIntoView();
              if (a && a.getAttribute("href") === "#") {
                e.preventDefault();
                location.hash = "catalog";
              }
            }}
          >
            {groups.map((g) => (
              <div className="g-group" key={g.id} id={"group-" + g.id}>
                <h2>
                  <a
                    onClick={() =>
                      document.getElementById("group-" + g.id)?.scrollIntoView()
                    }
                    href={"#" + g.id}
                  >
                    {g.title}
                  </a>
                </h2>
                {g.items.map(({ name, render: View, args }) => (
                  <section className="kit-example" key={name}>
                    <h3 className="gh-caption">{name}</h3>
                    <View {...args} />
                  </section>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
