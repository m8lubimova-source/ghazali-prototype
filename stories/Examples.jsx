import React, { useEffect, useState } from "react";
import * as K from "../src/kit";
import rug from "../images/rug3.webp";
import { Dropdown } from "./Dropdown";
import { Toggle } from "./CardsLab";

export function Scale() {
  const [count, set] = useState(2);
  return (
    <div className="kit-stack">
      <div className="g-scale">
        {[
          ["sm", "S", 40],
          ["md", "M", 48],
          ["lg", "L", 56],
        ].map(([size, label, height]) => (
          <div key={size}>
            <K.Button size={size} onClick={() => set((n) => n + 1)}>
              В корзину
            </K.Button>
            <span>
              {label} · {height} px
            </span>
          </div>
        ))}
      </div>
      <div className="gh-controls">
        <div className="kit-row">
          <K.IconButton
            label={"Очистить корзину, товаров " + count}
            icon="cart"
            count={count}
            onClick={() => set(0)}
          />
          <span>Товаров в корзине</span>
        </div>
        <Toggle
          label="Количество товаров"
          values={[0, 1, 2, 9, 10, 99, 100]}
          value={count}
          set={set}
        />
      </div>
    </div>
  );
}
export function Rates() {
  const [rate, set] = useState(4);
  return (
    <div className="g-rates">
      <K.RatingInput value={rate} onChange={set} />
      <span role="status">
        {
          [
            "Оцените товар",
            "Очень плохо",
            "Плохо",
            "Нормально",
            "Хорошо",
            "Отлично",
          ][rate]
        }
      </span>
    </div>
  );
}
function Preview({ file, remove }) {
  const [src, set] = useState();
  useEffect(() => {
    const url = URL.createObjectURL(file);
    set(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  return <K.PhotoThumbnail src={src} onRemove={remove} />;
}
export function Upload({ maxFiles = 5, maxSizeMb = 10 }) {
  const [photos, set] = useState([]),
    [error, fail] = useState("");
  return (
    <div className="kit-stack">
      <K.PhotoUpload
        maxFiles={maxFiles}
        maxSizeMb={maxSizeMb}
        onClick={(e) => {
          if (e.target.type === "file") {
            e.target.value = "";
            fail("");
          }
        }}
        onChange={(files) => {
          if (files.some((f) => !f.type.startsWith("image/")))
            return fail("Выберите изображение");
          if (files.length + photos.length > maxFiles)
            return fail("Можно добавить до " + maxFiles + " фото");
          set([...photos, ...files]);
        }}
      />
      {error && <K.Alert>{error}</K.Alert>}
      <div className="kit-row">
        {photos.map((file, i) => (
          <Preview
            key={i}
            file={file}
            remove={() => {
              set(photos.filter((_, k) => i !== k));
              fail("");
            }}
          />
        ))}
        <span className="g-hint">
          {photos.length} из {maxFiles} · до {maxSizeMb} МБ
        </span>
      </div>
    </div>
  );
}
export function Review(props) {
  const [open, show] = useState(false);
  return (
    <div
      className="reviews grid kit-card"
      onClick={(e) => {
        if (e.target.closest(".crop")) show(true);
      }}
    >
      <K.ReviewCard {...props} photos={[rug]}>
        <small>Волна, 200 × 300 см · покупка подтверждена</small>
      </K.ReviewCard>
      <K.Modal open={open} onClose={() => show(false)} title="Фото покупателя">
        <img alt="Волна" src={rug} className="gh-large" />
      </K.Modal>
    </div>
  );
}
export function CityWindow({ sheet = false, trigger = false }) {
  const [open, show] = useState(false),
    [city, set] = useState("Москва"),
    [q, search] = useState("");
  const Panel = sheet ? K.BottomSheet : K.Modal;
  const items = [
    "Москва",
    "Санкт-Петербург",
    "Новосибирск",
    "Екатеринбург",
    "Казань",
  ].filter((c) => c.toLowerCase().includes(q.trim().toLowerCase()));
  const launch = () => {
    search("");
    show(true);
  };
  return (
    <>
      {trigger ? (
        <K.CitySelector onClick={launch}>{city}</K.CitySelector>
      ) : (
        <K.Button variant="secondary" onClick={launch}>
          {city} · Изменить
        </K.Button>
      )}
      <Panel open={open} title="Выберите город" onClose={() => show(false)}>
        <div className="g-locations">
          {!sheet && (
            <>
              <label>
                <K.Icon name="search" />
                <input
                  type="search"
                  aria-label="Город"
                  value={q}
                  placeholder="Город или населённый пункт"
                  onChange={(e) => search(e.target.value)}
                />
              </label>
              <b>{q ? "Результаты поиска" : "Популярные"}</b>
            </>
          )}
          <div>
            {items.map((c) => (
              <button
                type="button"
                aria-pressed={c === city}
                key={c}
                onClick={() => {
                  set(c);
                  show(false);
                }}
              >
                {c}
                {sheet && c === city && <K.Icon name="check" />}
              </button>
            ))}
            {!items.length && <span role="status">Ничего не найдено</span>}
          </div>
          {!sheet && (
            <small>
              По городу показываем цену и срок доставки. Изменить можно в любой
              момент — в шапке сайта.
            </small>
          )}
        </div>
      </Panel>
    </>
  );
}
export function Delivery() {
  const [index, pick] = useState(0);
  return (
    <div className="g-delivery">
      {[
        ["СДЭК", "Курьер · 2–4 дня", "690 ₽"],
        ["ПЭК", "Курьер · 3–5 дней", "890 ₽"],
        ["Почта России", "Размер превышает допустимый", ""],
      ].map(([label, hint, price], i) => (
        <K.OptionCard
          key={i}
          state={i === 2 ? "disabled" : index === i ? "selected" : "default"}
          onClick={() => pick(i)}
        >
          <span>
            {label}
            <small>{hint}</small>
          </span>
          {i === 0 && <K.Tag tone="success">Дешевле всех</K.Tag>}
          <strong>{price}</strong>
        </K.OptionCard>
      ))}
    </div>
  );
}
export function Notice() {
  return (
    <div className="kit-stack">
      {[
        [
          "circle-alert",
          "Не удалось получить тарифы",
          "Попробуйте ещё раз или выберите другой способ доставки.",
        ],
        ["alert", "Заказ не найден", "Проверьте номер заказа и телефон."],
        [
          "info",
          "Доставка",
          "После выбора пункта покажем точную сумму и срок доставки.",
        ],
      ].map(([icon, title, text]) => (
        <div key={icon} className={"g-notice g-" + icon}>
          <K.Icon name={icon} />
          <div>
            <strong>{title}</strong>
            <p>{text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
export function Bill({ courier, onNext }) {
  const [next, change] = useState(false);
  return (
    <section className="g-bill">
      <h3>Ваш заказ</h3>
      <div className="g-line">
        <img width="56" height="56" alt="" src={rug} />
        <span>
          Волна<small>130 × 200 см · Прямоугольный</small>
        </span>
        <strong>6 890 ₽</strong>
      </div>
      <K.SpecsList
        rows={[
          ["Товары (1)", "6 890 ₽"],
          ...(courier
            ? [
                ["Курьер СДЭК", "690 ₽"],
                ["Подъём на этаж", "350 ₽"],
              ]
            : [["Пункт выдачи СДЭК", "450 ₽"]]),
          ["Срок", "2–4 дня"],
          ["Итого", courier ? "7 930 ₽" : "7 340 ₽"],
        ]}
      />
      <K.Button size="lg" fullWidth onClick={onNext || (() => change(!next))}>
        {next ? "Вернуться к заказу" : "Перейти к оплате"}
      </K.Button>
      <small>
        Оплата картой «Мир», через СБП или SberPay — на следующем шаге.
      </small>
    </section>
  );
}
export function Pager() {
  const [page, set] = useState(1);
  return (
    <div className="g-pager">
      <K.IconButton
        label="Предыдущая страница"
        icon="chevron-left"
        disabled={page === 1}
        onClick={() => set(page - 1)}
      />
      <K.Pagination pageCount={12} page={page} onChange={set} />
      <Dropdown
        compact
        label="Страница"
        value={page}
        onChange={set}
        items={Array.from({ length: 12 }, (_, i) => ({
          label: i + 1 + " из 12",
          value: i + 1,
        }))}
      />
      <K.IconButton
        label="Следующая страница"
        icon="chevron-right"
        disabled={page === 12}
        onClick={() => set(page + 1)}
      />
    </div>
  );
}

export function Status({ status }) {
  return (
    <span className={"g-status g-" + status}>
      {
        {
          accepted: "Принят",
          packed: "Собран",
          shipped: "В пути",
          delivered: "Получен",
          delayed: "Задержка",
        }[status]
      }
    </span>
  );
}
export function NavMenu() {
  const [open, show] = useState(false);
  return (
    <div
      className="g-links"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) show(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          show(false);
          e.currentTarget.querySelector("button").focus();
        }
      }}
    >
      <button aria-expanded={open} onClick={() => show(!open)}>
        Каталог <K.Icon name="chevron-down" size={16} />
      </button>
      {open && (
        <div>
          {[
            ["catalog", "Карточки товара"],
            ["product", "Страница товара"],
            ["filters", "Фильтры и выбор"],
          ].map(([id, label]) => (
            <K.NavLink
              key={id}
              href={
                (document.querySelector(".gh-content")
                  ? ""
                  : "./iframe.html?id=kit--gallery&viewMode=story") +
                "#" +
                id
              }
              onClick={() => show(false)}
            >
              {label}
            </K.NavLink>
          ))}
        </div>
      )}
    </div>
  );
}
export function Rating({ value, count }) {
  const n = Number(count),
    last = n % 10;
  const label =
    n % 100 >= 11 && n % 100 <= 14
      ? "отзывов"
      : last === 1
        ? "отзыв"
        : last >= 2 && last <= 4
          ? "отзыва"
          : "отзывов";
  return (
    <div className="g-rating">
      <K.RatingStars value={Math.round(value)} size="sm" />
      {Number(value).toLocaleString("ru-RU")} ({n} {label})
    </div>
  );
}
