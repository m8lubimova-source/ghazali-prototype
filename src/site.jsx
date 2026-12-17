import React from "react";
import * as Kit from "./kit";
import { Region, draw } from "./runtime";
import { InformationPage } from "./content";
export { pic, icon, link, wrap, crumbs, help, input, empty, detail, row };

const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)],
  main = $("main"),
  modal = $("dialog");
const icon = (name) => (
  <Kit.Icon
    name={name === "heart-filled" ? "heart" : name}
    filled={name === "heart-filled"}
    size={name.includes("chevron") ? 16 : 24}
  />
);
const pic = (s, alt = "", cls = "") => (
  <img
    className={cls}
    loading={s === "hero" ? "eager" : "lazy"}
    src={"images/" + s + ".webp"}
    alt={alt}
  />
);
const money = (x) => x.toLocaleString("ru-RU") + " ₽";
const link = (route, title, cls = "") => (
  <SiteLink route={route} className={cls}>
    {title}
  </SiteLink>
);
function SiteLink({ route, className, children }) {
  const href = "#" + route;
  if (["primary", "soft"].includes(className))
    return (
      <Kit.Button
        size="md"
        href={href}
        variant={className === "soft" ? "secondary" : "primary"}
      >
        {children}
      </Kit.Button>
    );
  return (
    <a className={className} href={href}>
      {children}
    </a>
  );
}
function Action({ name, className, children, size = "md" }) {
  let [kind, id] = name.split(":");
  let props = {
    "data-a": name,
    "aria-label": {
      close: "Закрыть",
      prev: "Предыдущее фото",
      next: "Следующее фото",
      search: "Поиск",
      menu: "Меню",
      remove: "Удалить товар",
      removePic: "Удалить фото",
    }[kind],
  };
  if (["soft", "primary"].includes(className))
    return (
      <Kit.Button
        {...props}
        size={size}
        variant={className === "soft" ? "secondary" : "primary"}
      >
        {children}
      </Kit.Button>
    );
  if (className.startsWith("choice"))
    return (
      <Kit.OptionCard
        {...props}
        state={className.includes("chosen") ? "selected" : "default"}
        className={className}
      >
        {children}
      </Kit.OptionCard>
    );
  return (
    <button type="button" className={className} {...props}>
      {children}
    </button>
  );
}
const btn = (action, title, cls = "soft", size) => (
  <Action name={action} className={cls} size={size}>
    {title}
  </Action>
);
const wrap = (children, cls = "") => (
  <section className={"panel " + cls}>{children}</section>
);
const row = (a, b) => (
  <div className="row">
    <span>{a}</span>
    <strong>{b}</strong>
  </div>
);
const extraStates = {
  404: [
    "Страница не найдена",
    "Такой страницы не существует. Возможно, она была удалена или вы перешли по неверной ссылке.",
  ],
  maintenance: [
    "Идут технические работы",
    "Сайт заработает сегодня к 15:00 по Москве. Корзина и избранное сохранятся.",
  ],
  unavailable: [
    "Сайт временно не работает",
    "Мы уже чиним. Попробуйте через 10–15 минут — корзина и избранное сохранятся.",
  ],
  load_error: [
    "Ошибка загрузки",
    "Каталог не загрузился. Проверьте интернет и обновите страницу.",
  ],
};
const rooms = [
    "Гостиная",
    "Спальня",
    "Детская",
    "Кухня и столовая",
    "Прихожая",
  ],
  sizes = ["80×150", "130×200", "160×230", "200×300", "200×400"],
  shapes = ["Прямоугольный", "Овальный"],
  styles = ["Современный", "Классический", "Скандинавский", "Минимализм"];
const goods = ["Тишина", "Медальон", "Течение", "Волна"].map((name, id) => ({
  id,
  name,
  price: [9300, 6890, 8490, 6890][id],
  rooms: [
    [0, 1, 2],
    [0, 3, 4],
    [0, 1, 4],
    [0, 1, 2, 3],
  ][id],
  style: [3, 1, 2, 0][id],
  base: 1,
  available: id === 3 ? [1, 2, 3] : sizes.map((_, i) => i),
}));
let S = {
  city: "Москва",
  fav: [],
  bag: [],
  orders: [],
  reviews: [],
  ...JSON.parse(localStorage.getItem("ghazali:v1") || "{}"),
};
const demoMode = new URLSearchParams(location.search).get("demo") === "1";
const save = () => localStorage.setItem("ghazali:v1", JSON.stringify(S));
let route = "",
  arg = "",
  timer,
  notice,
  filters = {},
  sort = "",
  page = 1,
  slide = 0,
  product,
  checkout = {},
  reviewFiles = [],
  stars = 0;
const price = (id, size) =>
  (size === 3
    ? [11290, null, 10490, 12990][id]
    : id === 3 && size === 2
      ? 9490
      : null) ??
  Math.round(
    (goods[id].price * [0.42, 1, 1.35, 2.1, 2.75][size]) /
      [0.42, 1, 1.35, 2.1, 2.75][goods[id].base] /
      10,
  ) * 10;
const count = () => S.bag.reduce((n, x) => n + x.qty, 0),
  total = (items = S.bag) =>
    items.reduce((n, x) => n + x.qty * price(x.id, x.size), 0);
function toast(t) {
  draw($("#toast"), t);
  $("#toast").className = "on";
  clearTimeout(notice);
  notice = setTimeout(() => ($("#toast").className = ""), 2600);
}
function pop(body, cls = "") {
  modal.className = cls;
  draw(
    modal,
    <>
      {btn("close", icon("close"), "close")}
      {body}
    </>,
  );
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  modal.querySelector(".filter-groups")?.scrollTo(0, 0);
}
modal.onclick = (e) => {
  if (
    (e.target === modal && e.clientX < modal.getBoundingClientRect().left) ||
    (e.target === modal && e.clientX > modal.getBoundingClientRect().right)
  )
    modal.close();
  if (
    e.target.closest("a") ||
    (e.target === modal &&
      (e.clientY < modal.getBoundingClientRect().top ||
        e.clientY > modal.getBoundingClientRect().bottom))
  )
    modal.close();
};
const brand = <Kit.Logo />,
  nav = () => (
    <>
      <div className="navCatalog">
        {link("catalog", <>Каталог {icon("chevron-down-nav")}</>)}
        <div className="subnav">
          <div>
            <b>По комнатам</b>
            {rooms.map((r, i) => link("catalog/" + i, r))}
            {link("catalog", "Все ковры")}
          </div>
          <div>
            <b>По размеру</b>
            {sizes
              .slice(1)
              .map((v) => link("search/" + v, v.replace("×", " × ") + " см"))}
            {link("article/0", "Как выбрать размер →", "blue")}
          </div>
          <div>
            <b>По стилю</b>
            {[1, 2, 0, 3].map((i) => link("search/" + styles[i], styles[i]))}
          </div>
          {link(
            "article/0",
            <>
              {pic("article", "Как выбрать размер")}
              <strong>Не знаете размер?</strong>
              <small>Проверьте его малярным скотчем за 10 минут.</small>
            </>,
            "menu-image",
          )}
        </div>
      </div>
      {link("articles", "Статьи")}
      {link("delivery", "Доставка и оплата")}
      {link("about", "О компании")}
      {link("contacts", "Контакты")}
    </>
  );
const city = () => <Kit.CitySelector {...{}}>{S.city}</Kit.CitySelector>;
function header() {
  const simple = ["checkout", "payment", "pickup"].includes(route);
  draw($("header"), <Header simple={simple} />);
  labels();
}
function Header({ simple }) {
  return (
    <>
      {brand}
      {simple ? (
        <div className="actions simple">
          {link("contacts", "Вопрос по заказу? +7 (495) 120-45-67")}
          {link(
            route === "pickup" ? "checkout" : "cart",
            <>
              {icon("chevron-left")}{" "}
              {route === "pickup" ? "К оформлению" : "В корзину"}
            </>,
            "blue",
          )}
        </div>
      ) : (
        <>
          <nav>{nav()}</nav>
          <div className="actions">
            {<Kit.CitySelector data-a="confirmCity">{S.city}</Kit.CitySelector>}
            {btn("search", icon("search"), "ico search")}
            {link(
              "favorites",
              <>
                {icon("heart")}
                {S.fav.length ? <sup>{S.fav.length}</sup> : ""}
              </>,
              "ico favorites",
            )}
            {link(
              "cart",
              <>
                {icon("cart")}
                {count() ? <sup>{count()}</sup> : ""}
              </>,
              "ico cart",
            )}
            {btn("menu", icon("menu"), "ico menu")}
          </div>
        </>
      )}
    </>
  );
}
function labels() {
  for (let [cl, label] of Object.entries({
    search: "Поиск",
    cart: "Корзина",
    favorites: "Избранное",
    menu: "Меню",
  }))
    $(".ico." + cl)?.setAttribute(
      "aria-label",
      label +
        ($(".ico." + cl + " sup")
          ? " " + $(".ico." + cl + " sup").textContent
          : ""),
    );
}
const help = () =>
  wrap(
    <>
      <h2>Остались вопросы?</h2>
      <p>
        Напишите нам, если сомневаетесь в размере или материале — ответим в тот
        же день.
      </p>
      <div className="contactrow">
        <div>
          Часы работы<strong>Будни, 9:00–21:00 МСК</strong>
        </div>
        <div>
          Телефон<strong className="blue">+7 (495) 120-45-67</strong>
        </div>
        <div>
          Почта<strong className="blue">hello@ghazali.ru</strong>
        </div>
      </div>
      <Kit.LinkButton href="#contacts">Написать нам</Kit.LinkButton>
    </>,
    "center",
  );
draw($("footer"), <Footer />);
function Footer() {
  return (
    <>
      <div className="foot">
        <div>
          {brand}
          <p>
            Интернет-магазин ковров российских фабрик. Цена с доставкой видна до
            оплаты.
          </p>
        </div>
        <div>
          <b>Каталог</b>
          {rooms.map((r, i) => link("catalog/" + i, r))}
          {link("catalog", "Все ковры")}
        </div>
        <div>
          <b>Покупателям</b>
          {
            <>
              {link("delivery", "Доставка и оплата")}
              {link("returns", "Обмен и возврат")}
              {link("lookup", "Отследить заказ")}
              {link("faq", "Вопросы и ответы")}
              {link("article/0", "Как выбрать размер")}
            </>
          }
        </div>
        <div>
          <b>Ghazali</b>
          {
            <>
              {link("about", "О компании")}
              {link("articles", "Статьи")}
              {link("reviews", "Отзывы покупателей")}
              {link("contacts", "Контакты")}
            </>
          }
        </div>
        <div className="footer-contacts">
          <b>Связь</b>
          {
            <>
              {link("contacts", <>{icon("phone")}+7 (495) 120-45-67</>)}
              {link("contacts", <>{icon("mail")}hello@ghazali.ru</>)}
            </>
          }
          <span className="hours">{icon("clock")}Будни, 9:00–21:00 МСК</span>
          <div className="channels">
            <a href="#contacts" aria-label="Мессенджеры">
              {icon("chat")}
            </a>
            <a href="#contacts" aria-label="Другие способы связи">
              {icon("share")}
            </a>
          </div>
        </div>
      </div>
      <p>
        © 2026 Ghazali · ИП Морозова Анна Сергеевна · ОГРНИП 324770000000000 ·
        ИНН 770000000000
      </p>
      <div className="flex">
        {
          <>
            {link("offer", "Публичная оферта")}
            {link("privacy", "Политика обработки персональных данных")}
            {link("consent", "Согласие на обработку персональных данных")}
            {demoMode && (
              <>
                {btn("demo", "Демо-сценарии", "blue")}
                {btn("reset", "Сбросить демоданные", "blue")}
              </>
            )}
          </>
        }
      </div>
    </>
  );
}
const crumbs = (s, parent = "") => (
  <div className="crumbs">
    {link("", "Главная")} / {parent ? <>{parent} / </> : null}
    <span>{s}</span>
  </div>
);
function fav(id, size = product?.size, shape = product?.shape) {
  let active = S.fav.includes(id);
  return (
    <button
      type="button"
      className="heart"
      data-a={"fav:" + id}
      data-size={size}
      data-shape={shape}
      aria-label={active ? "Убрать из избранного" : "В избранное"}
      aria-pressed={active}
    >
      {icon(active ? "heart-filled" : "heart")}
    </button>
  );
}
function card(g, size = g.base, shape = 0, image = "rug" + g.id) {
  return (
    <Kit.ProductCard
      {...{
        favorite: S.fav.includes(g.id),
        canAdd: route === "favorites",
        product: {
          id: g.id,
          title: g.name,
          image: "images/" + image + ".webp",
          price: money(price(g.id, size)),
          href: "#product/" + [g.id, size, shape].join("/"),
          shape,
          sizeIndex: size,
          sizes: route === "favorites"
            ? [sizes[size]]
            : [...new Set([size, ...g.available])]
                .filter((i) => g.available.includes(i) && (!shape || i < 4))
                .map((i) => sizes[i]),
        },
      }}
    />
  );
}
const grid = (items) => <div className="grid">{items.map((g) => card(g))}</div>;
const title = (t, subtitle = "") => (
  <div className="row">
    <div>
      <h2>{t}</h2>
      {subtitle}
    </div>
    {link("catalog", <>Весь каталог {icon("arrow-right")}</>, "blue")}
  </div>
);
const aboutText = (
  <>
    <h2>Вы платите за ковёр</h2>
    <p>
      В рознице цена ковра складывается из самого ковра и расходов на продажу:
      аренда залов, комиссии площадок, зарплаты продавцов, перевозка через
      распределительные склады.
    </p>
    <p>
      У нас нет залов и продавцов-консультантов, поэтому расходов меньше. На
      самом ковре мы не экономим.
    </p>
  </>
);
const graph = (
  <div className="graph">
    <b>Розничная цена</b>
    <div>
      <b>Ковёр</b>
      <b>Расходы на продажу</b>
    </div>
    <b>Ghazali</b>
    <div>
      <b>Ковёр</b>
      <b>Расходы</b>
      <b>Разница</b>
    </div>
    Ковёр тот же. Меньше только расходы на то, чтобы его продать.
  </div>
);
function HomePage() {
  return (
    <>
      <section className="hero">
        <div>
          <h1>
            Короткий путь <br />
            от фабрики <br />
            до вашего пола
          </h1>
          <p>
            Ковры российских фабрик по разумным ценам. Доставляем по всей России
            — сумму с доставкой видно до оплаты.
          </p>
          <div className="flex">
            {
              <>
                {link("catalog", "Выбрать ковёр", "primary")}
                {link("article/0", "Как выбрать размер", "soft")}
              </>
            }
          </div>
        </div>
        {pic("hero", "Ковёр Волна в интерьере гостиной")}
      </section>
      <div className="grid benefits">
        {[
          [
            "Точная цена",
            "Цена за выбранный размер — без «от» и без звёздочек. Одна для всех покупателей.",
          ],
          [
            "Доставка до оплаты",
            "Стоимость доставки считается при оформлении, до оплаты, а не после звонка.",
          ],
          [
            "Все характеристики",
            "Состав, высота ворса, плотность и вес — с пояснением, что это значит в жизни.",
          ],
          [
            "Ответ в тот же день",
            "По почте и телефону. Сразу по делу, без шаблонных отписок.",
          ],
        ].map(([a, b], i) => (
          <div>
            <h3>{a}</h3>
            <span>{b}</span>
            <small>
              {
                [
                  "За выбранный размер, без «от»",
                  "Считаем при оформлении, до оплаты",
                  "С пояснением, что это значит",
                  "По почте, по телефону, по делу.",
                ][i]
              }
            </small>
          </div>
        ))}
      </div>
      {wrap(
        <>
          {title(
            "Ковры по комнатам",
            <p>
              Начните с комнаты: в каталоге сразу будут подходящие размеры.
            </p>,
          )}
          <div className="grid rooms">
            {rooms.slice(0, 4).map((r, i) =>
              link(
                "catalog/" + i,
                <>
                  <div className="crop">{pic("room" + i, r)}</div>
                  <h3>{r}</h3>
                </>,
              ),
            )}
          </div>
        </>,
      )}
      {wrap(
        <>
          {title("Популярные ковры")}
          {grid(goods)}
        </>,
      )}
      {wrap(
        <>
          <div>
            {aboutText}
            <p className="price-short">
              В рознице цена — это ковёр плюс аренда залов, комиссии площадок и
              зарплаты продавцов. У нас нет залов и продавцов, поэтому расходов
              меньше. На самом ковре мы не экономим.
            </p>
            <Kit.LinkButton href="#about">Подробнее о нас</Kit.LinkButton>
          </div>
          {graph}
        </>,
        "two",
      )}
      <section className="hero reading">
        {pic("article", "Разметка размера ковра у дивана")}
        <div>
          <small>СТАТЬЯ · 6 МИНУТ ЧТЕНИЯ</small>
          <h2>Как выбрать размер ковра</h2>Сколько отступить от стен, должны ли
          ножки дивана стоять на ковре и как проверить размер малярным скотчем
          до покупки.<div>{link("article/0", "Читать статью", "soft")}</div>
        </div>
      </section>
      {help()}
    </>
  );
}
const input = (name, label, defaultValue = "", type = "text", props = {}) => (
  <Kit.TextField
    {...{
      name,
      label,
      defaultValue,
      type,
    }}
    {...props}
  />
);
const choices = (k, options, v) => (
  <Kit.Select
    {...{
      name: k,
      "aria-label": k,
      options,
      defaultValue: String(+v || 0),
    }}
  />
);
const empty = (h, sub = "", cta = link("catalog", "В каталог", "primary")) => (
  <Kit.StatusMessage
    {...{
      variant:
        {
          cart: "empty-cart",
          favorites: "empty-favorites",
          catalog: "empty-search",
          search: "empty-search",
          maintenance: "maintenance",
          load_error: "load-error",
          unavailable: "load-error",
          "review-sent": "success",
          "return-request-sent": "success",
          "contacts-sent": "success",
        }[route] || "not-found",
      title: h,
      description: sub,
    }}
  >
    {<div className="flex">{cta}</div>}
  </Kit.StatusMessage>
);
function filterPanel(mobile = false) {
  return <FilterPanel key={JSON.stringify(filters)} mobile={mobile} />;
}
function FilterPanel({ mobile }) {
  const [draft, update] = React.useState(filters);
  const prices = [
    ["", "8000"],
    ["8000", "11000"],
    ["11000", "15000"],
  ];
  const selectedPrice = prices.findIndex(
    ([min, max]) => (draft.f00 || "") === min && draft.f01 === max,
  );
  function preview(form) {
    const next = Object.fromEntries(new FormData(form));
    update(next);
    if (!mobile && form.checkValidity()) {
      // Keep focus while typing. The applied chips are refreshed on commit.
      currentPage = 1;
      expanded = false;
      if ($("#results")) draw($("#results"), results(next));
    }
  }
  const amount = mobile ? catalogueItems(draft).items.length : 0;
  const facet = (key, title, values) => (
    <fieldset key={key} className={"facet facet-" + key}>
      <legend>{title}</legend>
      {(key === "room"
        ? [3, 1, 0, 2, 4]
        : key === "style"
          ? [1, 2, 0, 3]
          : [0, 1]
      ).map((i) => (
        <Kit.Checkbox
          key={i}
          name={key + i}
          defaultChecked={!!filters[key + i]}
          label={values[i]}
          count={
            key === "room"
              ? [180, 150, 70, 60, 40][i]
              : key === "style"
                ? [124, 48, 62, 66][i]
                : null
          }
        />
      ))}
    </fieldset>
  );
  const range = (i, title) =>
    i ? (
      <label className="dimension-filter">
        {title}
        <span>
          <input
            type="number"
            min="0"
            placeholder={
              mobile ? (i === 2 ? "30" : "400") : i === 2 ? "50" : "450"
            }
            name={"f" + i + "0"}
            defaultValue={filters["f" + i + "0"] || ""}
          />
          <span>см</span>
        </span>
      </label>
    ) : (
      <fieldset>
        <legend>{title}</legend>
        <div className="two">
          {["от", "до"].map((ph, j) => (
            <label className="price-filter" key={ph}>
              <span>{ph}</span>
              <input
                type="number"
                min={0}
                defaultValue={filters["f0" + j] || ""}
                name={"f0" + j}
                placeholder={
                  mobile ? (j ? "15 000" : "6 000") : j ? "108 000" : "1 400"
                }
                aria-label={title + " " + ph}
              />
            </label>
          ))}
        </div>
      </fieldset>
    );
  return (
    <form
      id={mobile ? "filter-draft" : "filters"}
      onKeyDown={(e) => {
        if (e.key === "Enter" && e.target.type === "number") {
          e.preventDefault();
          if (mobile) e.target.blur();
          else e.currentTarget.requestSubmit();
        }
      }}
      onChange={(e) => {
        if (!mobile && e.target.type === "checkbox")
          e.currentTarget.requestSubmit();
        else preview(e.currentTarget);
      }}
      onBlur={
        mobile
          ? undefined
          : (e) => {
              if (
                e.target.type === "number" &&
                ["f00", "f01", "f10", "f20"].some(
                  (k) => (draft[k] || "") !== (filters[k] || ""),
                ) &&
                !e.currentTarget.contains(e.relatedTarget) &&
                !e.relatedTarget?.closest(".applied-filters")
              )
                e.currentTarget.requestSubmit();
            }
      }
    >
      {mobile && (
        <h3 tabIndex={-1} autoFocus>
          Фильтры
        </h3>
      )}
      <div className="filter-groups">
        <div className="filter-column">
          <div className="price-group">
            {range(0, mobile ? "Цена, ₽" : "Цена")}
            <div className="quick-prices">
              {["до 8 000 ₽", "8 000–11 000 ₽", "11 000–15 000 ₽"].map(
                (label, i) => (
                  <Kit.Chip
                    key={label}
                    selected={selectedPrice === i}
                    onClick={(e) => {
                      let f = e.currentTarget.form;
                      const [min, max] =
                        selectedPrice === i ? ["", ""] : prices[i];
                      f.elements.f00.value = min;
                      f.elements.f01.value = max;
                      f.elements.f01.setCustomValidity("");
                      if (mobile) preview(f);
                      else f.requestSubmit();
                    }}
                  >
                    {label}
                  </Kit.Chip>
                ),
              )}
            </div>
          </div>
          <fieldset className="dimensions">
            <legend>Размер</legend>
            <div className="measure">
              {range(2, "Длина")}
              {range(1, "Ширина")}
            </div>
            <div className="size-filters">
              {(mobile ? [2, 3, 4, 1] : [1, 2, 3, 4]).map((i) => (
                <label key={i}>
                  <input
                    type="checkbox"
                    name={"size" + i}
                    defaultChecked={!!filters["size" + i]}
                  />
                  {sizes[i]}
                </label>
              ))}
            </div>
          </fieldset>
          {facet("shape", "Форма", shapes)}
        </div>
        <div className="filter-column">
          {facet("room", "Комната", rooms)}
          {facet("style", "Стиль", styles)}
        </div>
      </div>
      <div className="flex filter-actions">
        {mobile ? (
          <>
            <Kit.LinkButton
              onClick={(e) => {
                const form = e.currentTarget.form;
                for (const el of form.elements) {
                  if (el.type === "checkbox") el.checked = false;
                  if (el.type === "number") {
                    el.value = "";
                    el.setCustomValidity("");
                  }
                }
                preview(form);
              }}
            >
              Сбросить
            </Kit.LinkButton>
            <Kit.Button size="md" type="submit" aria-live="polite">
              Показать {amount} {plural(amount)}
            </Kit.Button>
          </>
        ) : (
          btn("clear", <> {icon("reset")} Сбросить</>, "ui-link blue ui-sm")
        )}
      </div>
    </form>
  );
}
function queryParts() {
  let q = route === "search" ? arg.toLowerCase().replaceAll("ё", "е") : "",
    m = q.match(/(\d{2,3})\s*(?:х|x|×|на|\*)\s*(\d{2,3})/),
    oval = /овал/.test(q),
    side = !m && q.match(/(?:^|\s)(\d{2,3})(?=\s|$)/)?.[1];
  return {
    size: m ? m[1] + "×" + m[2] : "",
    oval,
    side,
    words: q
      .replace(m?.[0] || side || "", "")
      .replace(/овал[а-я]*|ков[её]?р[а-я]*|см\b|светл[а-я]*/g, " ")
      .replace(/гостин[а-я]*/g, "гостин")
      .replace(/спальн[а-я]*/g, "спальн")
      .trim()
      .split(/\s+/),
  };
}
let currentPage = 1;
let favOrder = "new";
let expanded = false;
function catalogueItems(filters) {
  let query = queryParts(),
    oval = query.oval || !!(filters.shape1 && !filters.shape0);
  let chosen = (k, arr, i) =>
      !arr.some((v, j) => filters[k + j]) || filters[k + i],
    ok = (i, v) =>
      v >= Number(filters["f" + i + 0] || 0) &&
      v <= Number(filters["f" + i + 1] || Infinity);
  let items = goods
    .filter(
      (g) =>
        (route !== "search" ||
          query.words.every((w) =>
            (
              g.name +
              " " +
              g.rooms.map((i) => rooms[i]).join(" ") +
              " " +
              styles[g.style] +
              " " +
              (128472 + g.id)
            )
              .toLowerCase()
              .includes(w),
          )) &&
        g.rooms.some((i) => chosen("room", rooms, i)) &&
        chosen("style", styles, g.style),
    )
    .map((g) => {
      let variants = [g.base, ...g.available].filter((i) => {
        let [w, h] = sizes[i].split("×");
        return (
          (!query.side || w === query.side || h === query.side) &&
          (!query.size || sizes[i] === query.size) &&
          (!query.oval || !filters.shape0 || filters.shape1) &&
          chosen("size", sizes, i) &&
          (!filters.f10 || +w === +filters.f10) &&
          (!filters.f20 || +h === +filters.f20) &&
          ok(0, price(g.id, i)) &&
          (!oval || (i < 4 && g.id !== 1))
        );
      });
      return [g, variants[0]];
    })
    .filter((x) => x[1] !== undefined);
  // The prototype uses the four designs and room photos supplied in Figma.
  const unfiltered = !Object.values(filters).some(Boolean);
  const searchDemo =
    route === "search" && /^ков[её]р\s+200$/i.test(arg.trim()) && unfiltered;
  const allVariants =
    items.length === goods.length &&
    !query.size &&
    !query.side &&
    !oval &&
    unfiltered &&
    (!arg || route === "search");
  const sequence = [
    [0, "rug0"],
    [3, "wave"],
    [2, "current"],
    [2, "rug2"],
    [1, "rug1"],
    [3, "wave"],
    [1, "weave"],
    [0, "soft"],
    [2, "rug2"],
    [0, "rug0"],
    [1, "rug1"],
    [0, "soft"],
    [1, "weave"],
    [2, "current"],
    [1, "weave"],
    [0, "rug0"],
    [3, "rug3", 2],
    [3, "hero", 3],
    [0, "room0", 2],
    [1, "weave", 3],
    [2, "rug2", 2],
    [2, "room1", 3],
    [3, "bedroom", 3],
    [1, "rug1", 2],
  ];

  if (allVariants || searchDemo) {
    const list = searchDemo
      ? [0, 1, 2, 3, 4, 5, 2, 6, 8, 9, 2, 11, 12, 13, 8, 2].map(
          (i) => sequence[i],
        )
      : sequence;
    items = Array.from({ length: searchDemo ? 112 : 300 }, (_, i) => {
      const [id, img, size] = list[i % list.length];
      return [goods[id], size ?? goods[id].base, img];
    });
  } else if (route === "catalog" && !oval && !unfiltered) {
    // Show each matching photo and size instead of collapsing a design to its first size.
    const options = sequence.flatMap(([id, img]) => {
      const g = goods[id];
      if (!g.rooms.some((i) => chosen("room", rooms, i))) return [];
      return [2, 3, 1, 4]
        .filter((size) => {
          const [w, h] = sizes[size].split("×").map(Number);
          // The modern collection in the filtered mockup features all four designs.
          const inModernCollection = filters.style0 && g.rooms.includes(0);
          return (
            (chosen("style", styles, g.style) || inModernCollection) &&
            chosen("size", sizes, size) &&
            (!filters.f10 || w === +filters.f10) &&
            (!filters.f20 || h === +filters.f20) &&
            ok(0, price(id, size)) &&
            g.available.includes(size)
          );
        })
        .map((size) => [g, size, img]);
    });
    const seen = new Set();
    items = options.filter(([g, size, img]) => {
      let key = img + ":" + size;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }
  return { items, oval };
}
function results(selection = filters) {
  let { items, oval } = catalogueItems(selection);
  if (sort)
    items.sort(
      ([a, i], [b, j]) =>
        (price(a.id, i) - price(b.id, j)) * (sort == 1 ? 1 : -1),
    );
  let per =
      route === "catalog"
        ? 24
        : matchMedia("(max-width:640px)").matches
          ? 8
          : matchMedia("(max-width:960px)").matches
            ? 12
            : 16,
    pages = Math.ceil(items.length / per);
  currentPage = Math.max(1, Math.min(pages, currentPage));
  return (
    <>
      <div className="row">
        <small>
          {items.length} {plural(items.length)}
        </small>
        {choices(
          "sort",
          ["По популярности", "Сначала дешевле", "Сначала дороже"],
          sort,
        )}
      </div>
      {items.length ? (
        <>
          <div className="grid">
            {items
              .slice(expanded ? 0 : (currentPage - 1) * per, currentPage * per)
              .map(([g, i, image]) => card(g, i, +oval, image))}
          </div>
          {pages > 1 && (
            <div className="more-list">
              {currentPage < pages &&
                btn("moreGoods", "Показать ещё", "ui-link blue")}
              <small>
                Показано {Math.min(items.length, per * currentPage)} из{" "}
                {items.length}
              </small>
            </div>
          )}
          {pages > 1 ? (
            <Kit.Pagination
              {...{
                page: currentPage,
                pageCount: pages,
              }}
            />
          ) : (
            ""
          )}
        </>
      ) : route === "search" && !Object.values(selection).some(Boolean) ? (
        empty(
          "По запросу ничего не нашли",
          "Проверьте написание или поищите по‑другому: «волна», «200 × 300», «в детскую». Можно начать с комнаты — в каталоге 300 ковров.",
          link("catalog", "Смотреть весь каталог", "primary"),
        )
      ) : (
        empty(
          "Ничего не найдено",
          "Попробуйте убрать часть фильтров.",
          btn("clear", "Сбросить фильтры", "primary"),
        )
      )}
    </>
  );
}
function remember() {
  history.replaceState(
    {
      filters,
      sort,
      currentPage,
      y: scrollY,
    },
    "",
    location.href,
  );
}
function chips() {
  let labels = {
    f00: "Цена от",
    f01: "Цена до",
    f10: "Ширина",
    f11: "Ширина до",
    f20: "Длина",
    f21: "Длина до",
  };
  const rank = (k) =>
    ["room", "style", "size", "f", "shape"].indexOf(k.replace(/\d/g, ""));
  let html = Object.entries(filters)
    .sort(([a], [b]) => rank(a) - rank(b))
    .filter(([, v]) => v)
    .map(([k, v]) => {
      const label = labels[k]
        ? k === "f01"
          ? "до " + money(Number(v))
          : labels[k] + " " + v
        : { room: rooms, style: styles, shape: shapes, size: sizes }[
            k.slice(0, -1)
          ]?.[+k.at(-1)];
      return (
        <Kit.Chip
          key={k}
          variant="applied"
          aria-label={"Убрать фильтр " + label}
          data-a={"drop:" + k}
        >
          {label}
        </Kit.Chip>
      );
    });
  return html.length ? (
    <div className="flex applied-filters">
      {html}
      {btn("clear", "Сбросить всё", "blue")}
    </div>
  ) : (
    ""
  );
}
function plural(n) {
  return n % 100 >= 11 && n % 100 <= 14
    ? "ковров"
    : n % 10 === 1
      ? "ковёр"
      : n % 10 >= 2 && n % 10 <= 4
        ? "ковра"
        : "ковров";
}
function CatalogPage() {
  return (
    <>
      {crumbs(route === "search" ? "Поиск" : "Каталог")}
      <h1>{route === "search" ? "«" + arg + "»" : "Каталог"}</h1>
      {chips()}
      {btn(
        "filter",
        <>
          {icon("filter")}Фильтры
          {Object.values(filters).filter(Boolean).length > 0 &&
            " (" + Object.values(filters).filter(Boolean).length + ")"}
        </>,
        "soft filter",
      )}
      <div className="catalog">
        <aside>{filterPanel()}</aside>
        <Region id="results">{results()}</Region>
      </div>
      {help()}
    </>
  );
}
const photos = (id) => [
  "rug" + id,
  ...(id === 3
    ? ["hero", "thumb-4", "room0", "room2"]
    : ["room" + goods[id].rooms[0], "room" + goods[id].rooms[1]]),
];
function estimate(id, size, shape) {
  let p = price(id, size);
  let dims = sizes[size].split("×");
  return [p, (dims[0] * dims[1] * 0.00021).toFixed(1), +dims[0] > 150];
}
const detail = (t, s) => (
  <Kit.FaqItem
    {...{
      title: t,
    }}
  >
    {s}
  </Kit.FaqItem>
);
function rating(id, summary = false) {
  if (id === 3 && !S.reviews.some((r) => r.id === id))
    return (
      <>
        <Kit.RatingStars value={5} size="sm" />
        {summary ? "4,8 · 23 отзыва · 17 с фото" : "4,8 (23 отзыва)"}
      </>
    );
  let rows = [...S.reviews, ...demos].filter((r) => r.id === id);
  return rows.length ? (
    <>
      {
        <Kit.RatingStars
          {...{
            value: Math.round(
              rows.reduce((n, r) => n + r.stars, 0) / rows.length,
            ),
            size: "sm",
          }}
        />
      }{" "}
      {(rows.reduce((n, r) => n + r.stars, 0) / rows.length).toLocaleString(
        "ru-RU",
        {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
        },
      )}{" "}
      · Отзывы ({rows.length})
    </>
  ) : (
    "Нет отзывов"
  );
}
function purchase() {
  let { id, size, shape } = product,
    g = goods[id],
    [p, wt, large] = estimate(id, size, shape),
    sold = (shape && size === 4) || (id === 1 && shape),
    delivery = large ? 620 : 390;
  return (
    <>
      <section className="panel product-info">
        <div className="product-title">
          <h1>{g.name}</h1>
          {fav(id)}
        </div>
        {row(
          "Арт. " + (128472 + id),
          link("reviews/" + id, rating(id), "blue"),
        )}
        <h2>{money(p)}</h2>
        <div className="delivery">
          {icon("truck")} Доставка в {S.city === "Москва" ? "Москву" : S.city}{" "}
          от {delivery} ₽ · {large ? "1–3" : "2–9"} дней{" "}
          {btn("city", "Другой город", "blue")}
        </div>
        <div className="two dimensions">
          {
            <Kit.SizeSelect
              {...{
                wave: id === 3,
                sizes,
                prices: sizes.map((_, i) => money(price(id, i))),
                index: size,
              }}
            />
          }
          <label>Форма{choices("shape", shapes, shape)}</label>
        </div>
        <div className="buy">
          <div className="sticky-product">
            {pic("rug" + id, g.name)}
            <b>{g.name}</b>
          </div>
          <button type="button" className="selected-size" data-a="chooseSize">
            {sizes[size]} см · {shapes[shape]} <span>Изменить</span>
          </button>
          <strong className="sticky-price">{money(p)}</strong>
          {sold ? (
            <b>Этот размер закончился</b>
          ) : (
            btn(
              "add",
              S.bag.some(
                (i) => i.id === id && i.size === size && i.shape === shape,
              ) ? (
                <>В корзине {icon("arrow-right")}</>
              ) : (
                <>
                  В корзину<span className="buy-amount"> · {money(p)}</span>
                </>
              ),
              "primary",
            )
          )}
          {fav(id)}
        </div>
      </section>
      <section className="panel product-details">
        {
          <Kit.Tabs
            {...{
              items: ["Описание", "Доставка", "Возврат", "Оплата"],
              value: product.tab,
            }}
          />
        }
        <div>
          {
            [
              <>
                <h3>О коллекции {g.name}</h3>
                <p>
                  {id === 3
                    ? "Коллекция для гостиной и спальни: короткий плотный ворс, не линяет и легко чистится. Сочетается со светлым полом и простой мебелью."
                    : "Ковёр в тёплых нейтральных тонах. Мягкий рельеф подчёркивает рисунок и сочетается со светлой мебелью."}
                </p>
                <h3>Характеристики</h3>
                {[
                  ["Материал", "100% полипропилен"],
                  ["Высота ворса", id === 1 ? "Безворсовый" : "12 мм"],
                  ["Плотность", "600 000 узлов/м²"],
                  ["Основа", "Джут и латекс"],
                  ["Страна", "Россия"],
                  ["Вес", wt + " кг"],
                  [
                    "В рулоне",
                    +sizes[size].split("×")[0] + 5 + " × 20 × 20 см",
                  ],
                  ["Сертификат", btn("cert", "Скачать сертификат", "blue")],
                ].map((d) => row(...d))}
                {detail(
                  "Уход за ковром",
                  "Пылесосьте по направлению ворса. Промокните пятно сухой салфеткой и проверьте рекомендации на ярлыке перед влажной чисткой. Для хранения сверните ковёр в рулон.",
                )}
              </>,
              <>
                <h3>Доставка в {S.city === "Москва" ? "Москву" : S.city}</h3>
                {large ? (
                  <>
                    <b>Грузовой терминал · от 620 ₽</b>
                    <p>Обычные ПВЗ не принимают этот размер.</p>
                  </>
                ) : (
                  <>
                    <b>Пункт выдачи · от 390 ₽</b>
                    <p>
                      2–9 дней. Пункты СДЭК, Boxberry и Почты России на одной
                      карте.
                    </p>
                  </>
                )}
                <b>Курьер до двери · от 690 ₽</b>
                <p>
                  1–5 дней. Подъём на этаж оплачивается отдельно, если
                  перевозчик его делает.
                </p>
                <p>
                  Отправляем со склада в Москве за 1–2 рабочих дня. Перевозчика
                  выберете при оформлении — там же увидите точную цену. После
                  оплаты ничего не досчитываем.
                </p>
                <h3>Посылка</h3>
                {row(
                  "Размер",
                  +sizes[size].split("×")[0] + 5 + " × 20 × 20 см",
                )}
                {row("Вес", wt + " кг")}
                {link("delivery", "Все условия доставки", "blue")}
              </>,
              <>
                <h3>7 дней на возврат</h3>
                <b>Ковёр не подошёл</b>
                <p>
                  Верните ковёр в мешке. Обратную доставку оплачиваете вы —
                  вычтем её из суммы возврата.
                </p>
                <b>Брак</b>
                <p>
                  Заменим ковёр или вернём деньги. Доставку в обе стороны
                  оплатим сами.
                </p>
                <b>Когда вернём деньги</b>
                <p>
                  Тем же способом, которым платили, — в течение 10 дней после
                  того, как ковёр приедет к нам.
                </p>
                <p>
                  Заломы от рулона — не повод для возврата: ковёр можно
                  выпрямить.
                </p>
                {link("return-request", "Оформить возврат →", "blue")}
              </>,
              <>
                <h3>Оплата при оформлении</h3>
                <b>Карта</b>
                <p>Принимаем только карты «Мир».</p>
                <b>СБП</b>
                <p>Через приложение вашего банка, без ввода карты.</p>
                <b>SberPay</b>
                <p>Если у вас есть СберБанк Онлайн.</p>
                <p>
                  Платёж проходит на защищённой странице ЮKassa. Чек по 54-ФЗ
                  придёт на почту сразу. Цена одна для всех: без скидок,
                  промокодов и доплат потом.
                </p>
                {link("delivery", "Подробнее об оплате →", "blue")}
              </>,
            ][product.tab]
          }
        </div>
      </section>
    </>
  );
}
function gallery() {
  return (
    <>
      {btn(
        "zoom:" + slide,
        <>
          {pic(photos(product.id)[slide], goods[product.id].name)}
          <span className="ui-overlay">
            {icon("zoom")} {photos(product.id).length} фото
          </span>
        </>,
        "cover",
      )}
      <div className="thumbs">
        {photos(product.id).map((s, i) => (
          <Kit.Thumbnail
            {...{
              selected: slide === i,
              src: "images/" + s + ".webp",
              alt: "Фото " + (i + 1),
              "data-a": "slide:" + i,
            }}
          />
        ))}
      </div>
    </>
  );
}
function ProductPage() {
  let g = goods[product.id];
  return (
    <>
      {crumbs(g.name, link("catalog", "Каталог"))}
      <div className="two product">
        <Region id="gallery">{gallery()}</Region>
        {<Region className="purchase">{purchase()}</Region>}
      </div>
      {wrap(
        <>
          <h2>Отзывы с фото</h2>
          <div className="rating-line">{rating(g.id, true)}</div>
          <small>
            Отзывы оставляют только покупатели этого ковра. Плохие оценки не
            удаляем.
          </small>
          {reviewGrid(g.id, 3)}
          {link(
            "reviews/" + g.id,
            g.id === 3 ? "Все 23 отзыва" : "Все отзывы",
            "ui-link blue",
          )}
        </>,
      )}
      {wrap(
        <>
          {title("Похожие ковры")}
          {grid(goods.filter((a) => a !== g))}
        </>,
        "related",
      )}
      {help()}
    </>
  );
}
const line = (x, i, editable) => (
  <div className="item">
    {link(
      "product/" + x.id + "/" + x.size + "/" + x.shape,
      pic("rug" + x.id, goods[x.id].name),
    )}
    <div>
      <h3>{goods[x.id].name}</h3>
      {sizes[x.size].replace("×", " × ")} см
      <br />
      {shapes[x.shape]}
      {editable ? (
        <div className="flex">
          {
            <Kit.QuantityStepper
              {...{
                value: x.qty,
                index: i,
                max: 3,
              }}
            />
          }{" "}
          {btn("remove:" + i, "Удалить", "blue")}
        </div>
      ) : x.qty > 1 ? (
        " · " + x.qty + " шт."
      ) : null}
    </div>
    <b>{money(price(x.id, x.size) * x.qty)}</b>
  </div>
);
function CartItem({ item: x, index: i }) {
  const g = goods[x.id];
  return (
    <article className="item cart-item">
      <a href={"#product/" + [x.id, x.size, x.shape].join("/")}>
        {pic(x.id === 3 ? "wave" : "rug" + x.id, g.name)}
      </a>
      <div className="cart-details">
        <h3>{g.name}</h3>
        <small>Арт. {128472 + x.id}</small>
        <small>Размер</small>
        <span>
          {sizes[x.size].replace("×", " × ")} см {x.shape ? "· Овал" : ""}
        </span>
      </div>
      <Kit.QuantityStepper index={i} value={x.qty} max={3} />
      <b>{money(price(x.id, x.size) * x.qty)}</b>
      <Kit.IconButton
        icon="trash"
        label="Удалить товар"
        data-a={"remove:" + i}
      />
    </article>
  );
}
const productPlural = new Intl.PluralRules("ru-RU");
function itemCountLabel(n) {
  const forms = {
    one: "товар",
    few: "товара",
    many: "товаров",
    other: "товара",
  };
  return n + " " + forms[productPlural.select(n)];
}
function CartSummary({ quantity, amount, city, minimumDelivery }) {
  return (
    <section className="panel cart-summary">
      <h2>Ваш заказ</h2>
      <div className="cart-charges">
        {row(itemCountLabel(quantity), money(amount))}
        {row(
          "Доставка в " + (city === "Москва" ? "Москву" : city),
          "от " + money(minimumDelivery),
        )}
      </div>
      <hr />
      <div className="cart-grand">
        <div>
          Итого<small>Без учёта доставки</small>
        </div>
        <strong>{money(amount)}</strong>
      </div>
      <div className="cart-next">
        {link("checkout", "Оформить заказ", "primary")}
        <p>При оформлении заказа вы выберете перевозчика и пункт выдачи</p>
      </div>
    </section>
  );
}
function CartPage() {
  const n = count();
  return (
    <>
      {crumbs("Корзина")}
      {n ? (
        <>
          <div className="cart-title">
            <h1>Корзина</h1>
            <small>{itemCountLabel(n)}</small>
          </div>
          <div className="split">
            <div className="bag-items">
              {S.bag.map((x, i) => (
                <CartItem key={i} item={x} index={i} />
              ))}
              <Kit.LinkButton href="#catalog" icon="left">
                Продолжить покупки
              </Kit.LinkButton>
            </div>
            <CartSummary
              quantity={n}
              amount={total()}
              city={S.city}
              minimumDelivery={largeOrder() ? 620 : 390}
            />
          </div>
          {wrap(
            <>
              {title("Похожие ковры")}
              {grid(
                goods
                  .filter((g) => !S.bag.some((x) => x.id === g.id))
                  .concat(
                    goods.filter((g) => S.bag.some((x) => x.id === g.id)),
                  ),
              )}
            </>,
            "related",
          )}
          {help()}
        </>
      ) : (
        <>
          <div className="cart-title">
            <h1>Корзина</h1>
            <small>0 товаров</small>
          </div>
          {empty(
            "Ваша корзина пуста",
            "Похоже, вы еще ничего не добавили в корзину. Начните с нашего каталога.",
            link("catalog", "Перейти к каталогу", "primary"),
          )}
        </>
      )}
    </>
  );
}
const rollLength = () =>
  Math.max(...S.bag.map((x) => parseInt(sizes[x.size])), 0) + 5;
const largeOrder = () => S.bag.some((x) => x.size >= 3),
  carriers = ["СДЭК", "Boxberry", "ПЭК", "Деловые Линии", "Почта России"],
  rates = [690, 720, 790, 890, 950];
function points() {
  return (
    S.city === "Москва"
      ? [
          ["СДЭК", "ул. Новый Арбат, д. 21", 450, "2–4 дня"],
          ["Boxberry", "Ленинградский пр-т, д. 36", 490, "3–5 дней"],
          ["Почта России", "ул. Мясницкая, д. 26", 390, "5–9 дней"],
          ["Деловые Линии", "Варшавское ш., д. 170", 620, "1–3 дня"],
        ]
      : [
          ["СДЭК", "Центральная ул., 14", 450, "2–4 дня"],
          ["Boxberry", "Садовая ул., 6", 490, "3–5 дней"],
          ["Почта России", "ул. Мира, 32", 390, "5–9 дней"],
          ["Деловые Линии", "Промышленная ул., 9", 620, "1–3 дня"],
        ]
  )
    .map(([name, addr, cost, days], i) => ({
      name,
      addr,
      cost,
      days,
      i,
    }))
    .filter((p) => !largeOrder() || p.i === 3);
}
function Attribution() {
  return (
    <a
      className="map-credit"
      href="https://www.openstreetmap.org/copyright"
      target="_blank"
      rel="noreferrer"
    >
      © OpenStreetMap contributors
    </a>
  );
}
function PickupPage() {
  const pts = points(),
    [list, setList] = React.useState(false),
    [carrier, setCarrier] = React.useState("Все"),
    [query, setQuery] = React.useState(""),
    [point, setPoint] = React.useState(checkout.point ?? pts[0]?.i);
  const shown = pts.filter(
    (p) =>
      (carrier === "Все" || carrier === p.name) &&
      (p.addr + " " + p.name)
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const selected = shown.find((p) => p.i === point);
  const [zoom, adjust] = React.useState(1),
    [more, expand] = React.useState(false);
  const select = (i) => {
    setPoint(i);
    if (i === 3) expand(true);
  };
  return (
    <>
      <div className="pickup-path">
        {crumbs(
          "Выбор пункта выдачи",
          <>
            {link("cart", "Корзина")} / {link("checkout", "Оформление заказа")}
          </>,
        )}
      </div>
      <div className="pickup-heading">
        <div>
          <h1>Выбор пункта выдачи</h1>
          <small>
            {S.city} ·{" "}
            {largeOrder()
              ? "Грузовой терминал"
              : "48 пунктов, куда помещается рулон " + rollLength() + " см"}
          </small>
        </div>
        <button className="soft ui-sm" onClick={() => setList(!list)}>
          {icon(list ? "map-pin" : "list")}
          {list ? "На карте" : "Списком"}
        </button>
      </div>
      <div className={"map" + (list ? " list-only" : "")}>
        <div className="mapbg" hidden={list} style={{ "--scale": zoom }}>
          <div className="map-layer">
            {shown.some((p) => p.i === 0) && (
              <span className="pin price-hint" aria-hidden="true">
                {money(450)}
              </span>
            )}
            {shown.map((p) => (
              <button
                key={p.i}
                aria-label={p.name + ", " + p.addr + ", " + money(p.cost)}
                data-point={p.i}
                aria-pressed={point === p.i}
                onClick={() => select(p.i)}
                className={"pin " + (point === p.i ? "active" : "")}
                style={{
                  "--wide-x": [774, 607, 1160, 945][p.i] / 14.4 + "%",
                  "--wide-y": [319, 178, 142, 541][p.i] + "px",
                  "--tablet-x": [347, 162, 542, 198][p.i] / 7.68 + "%",
                  "--tablet-y": [178, 100, 276, 259][p.i] + "px",
                  "--pin-x": [150, 276, 239, 44][p.i] / 3.75 + "%",
                  "--pin-y": [125, 60, 207, 204][p.i] + "px",
                }}
              >
                {null}
                {money(p.cost)}
              </button>
            ))}
          </div>
          <div className="zoom-map">
            <button
              aria-label="Увеличить масштаб"
              disabled={zoom >= 1.5}
              onClick={() => adjust((z) => z + 0.25)}
            >
              {icon("plus")}
            </button>
            <button
              aria-label="Уменьшить масштаб"
              disabled={zoom <= 1}
              onClick={() => adjust((z) => z - 0.25)}
            >
              {icon("minus")}
            </button>
          </div>
          <button
            className="map-center"
            aria-label="Показать выбранный пункт"
            onClick={() => {
              adjust(1);
              document.querySelector(".mapbg .active")?.focus();
            }}
          >
            {icon("location")}
          </button>
          <Attribution />
        </div>
        <div className="points">
          <div className="pickup-intro">
            <h3>Пункты выдачи</h3>
            <small>
              {S.city} · 48 пунктов, куда помещается рулон {rollLength()} см
            </small>
          </div>
          {largeOrder() && (
            <p>
              Обычные ПВЗ не принимают этот размер. Выберите терминал или
              курьера.
            </p>
          )}
          <div className="point-search">
            {icon("search")}
            <Kit.TextField
              name="pointSearch"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Улица, метро или индекс"
              aria-label="Найти пункт выдачи"
            />
          </div>
          <div className="providers">
            {["Все", ...new Set(pts.map((p) => p.name))].map((name) => (
              <button
                key={name}
                onClick={() => setCarrier(name)}
                aria-pressed={name === carrier}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="point-list" role="group" aria-label="Пункты выдачи">
            {shown.map((p) => (
              <Kit.OptionCard
                key={p.i}
                data-a={"point:" + p.i}
                onClick={() => select(p.i)}
                className={
                  "choice point " +
                  (p.i === 3 &&
                  shown.length > 3 &&
                  !more &&
                  !list &&
                  point !== 3
                    ? "point-extra "
                    : "") +
                  (point === p.i ? "chosen" : "")
                }
                state={point === p.i ? "selected" : ""}
              >
                <span>
                  {p.addr}
                  <small>
                    {p.name} · {p.days}
                  </small>
                </span>
                <b>{money(p.cost)}</b>
              </Kit.OptionCard>
            ))}
          </div>
          {shown.length > 3 && !more && !list && point !== 3 && (
            <button className="point-more blue ui-sm" onClick={() => expand(true)}>
              Ещё 45 пунктов
            </button>
          )}
          {!shown.length && (
            <p id="noPoint">
              Подходящих пунктов нет. Измените запрос или выберите курьера.
            </p>
          )}
          {(demoMode || !shown.length || largeOrder()) &&
            btn("courier", "Курьер до двери", "blue")}
          <div className="sticky">
            <button
              className="primary"
              data-a="confirmPoint"
              data-point={selected?.i}
              disabled={!selected}
            >
              Выбрать пункт {selected ? "· " + money(selected.cost) : ""}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
function arrival(days, baseDate = Date.now()) {
  let d = days.match(/\d+/g);
  if (!d) return "";
  return d
    .map((n) => {
      let v = new Date(baseDate);
      v.setDate(v.getDate() + Number(n));
      return v.toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "short",
      });
    })
    .join(" – ");
}
function CarrierLogo({ index }) {
  const file = ["cdek.svg", "boxberry.png", "pek.svg", "dl.svg", "post.svg"][
    index
  ];
  return (
    <img
      className="carrier-logo"
      alt=""
      width="32"
      height="32"
      src={"images/" + file}
    />
  );
}
// Demo quotes are valid for one basket and destination only.
const demoIncrease = 100;
function quoteKey() {
  const { method, street, carrier, point, lift } = checkout;
  return JSON.stringify([
    S.bag,
    S.city,
    method === 1 ? [street, carrier, !!lift] : point,
  ]);
}
function activeQuote() {
  return checkout.quote?.key === quoteKey() ? checkout.quote : null;
}
function setQuote(state) {
  const quote = { key: quoteKey(), state };
  checkout.quote = quote;
  render();
  if (state === "loading") {
    setTimeout(() => {
      if (checkout.quote !== quote) return;
      delete checkout.quote;
      if (route === "checkout") render();
    }, 1200);
  }
}
function DeliveryDemo({ ship }) {
  const state = activeQuote()?.state;
  return (
    <>
      <details className="delivery-demo" open={!!state}>
        <summary>Демо · расчёт доставки</summary>
        <div className="flex">
          {btn("quote:loading", "Пересчитать", "blue")}
          {!ship.courier && btn("quote:empty", "Нет пунктов", "blue")}
          {!!ship.cost && btn("quote:changed", "Изменение тарифа", "blue")}
          {btn("quote:failed", "Сбой доставки", "blue")}
        </div>
      </details>
      {state === "loading" && (
        <div role="status">Рассчитываем стоимость и срок доставки…</div>
      )}
      {state === "empty" && (
        <div role="status">
          Подходящих пунктов нет. Измените город или выберите курьера.
        </div>
      )}
      {state === "failed" && (
        <div className="quote-alert" role="alert">
          <b>{icon("info")}Не удалось рассчитать доставку</b>
          {btn("quote:loading", "Повторить расчёт", "blue")}
        </div>
      )}
      {state === "changed" && (
        <div className="quote-alert warning" role="alert">
          <b>{icon("info")}Тариф изменился</b>
          <p>
            Доставка стоила {money(ship.cost - demoIncrease)}, теперь{" "}
            {money(ship.cost)}.
          </p>
          {btn("quote:accepted", "Подтвердить тариф", "blue")}
        </div>
      )}
    </>
  );
}
function shipment() {
  let c = checkout,
    p = points().find((p) => p.i === c.point),
    courier = c.method === 1,
    j = +c.carrier || 0;
  return {
    courier,
    elevator: ["Пассажирский лифт", "Грузовой лифт", "Без лифта"][
      c.liftType || 0
    ],
    company: courier ? carriers[j] : p?.name || "",
    cost:
      (courier ? rates[j] : p?.cost || 0) +
      (["changed", "accepted"].includes(activeQuote()?.state)
        ? demoIncrease
        : 0),
    lift: courier && c.lift ? 350 : 0,
    displayAddress: courier
      ? [c.street, c.flat && "кв. " + c.flat].filter(Boolean).join(", ") +
        (c.lift && c.floor ? " · подъём на " + c.floor + " этаж" : "")
      : p?.addr,
    address:
      S.city +
      ", " +
      (courier
        ? (c.street || "") +
          (c.intercom ? ", домофон " + c.intercom : "") +
          (c.flat ? ", кв. " + c.flat : "") +
          (c.entrance ? ", подъезд " + c.entrance : "") +
          (c.floor ? ", этаж " + c.floor : "")
        : p?.addr || ""),
    days: courier
      ? ["2–4 дня", "3–5 дней", "3–5 дней", "1–3 дня", "2–3 дня"][j]
      : p?.days || "",
    slot: courier
      ? ["10:00–14:00", "14:00–18:00", "18:00–22:00"][c.slot || 0]
      : "",
  };
}
const required = {
    required: true,
    maxLength: 60,
    pattern: ".*\\S.*",
  },
  phone = () =>
    input(
      "phone",
      route === "lookup" ? (
        <span>
          Телефон <em>*</em>
        </span>
      ) : (
        "Телефон"
      ),
      checkout.phone,
      "tel",
      {
        required: true,
        pattern: "[+]?[0-9 ()\\-]{10,18}",
        placeholder: "+7 (___) ___-__-__",
      },
    );
const step = (n) => (
  <Kit.CheckoutSteps
    {...{
      step: n === 1 ? "delivery" : "payment",
    }}
  />
);
function summary(items, s, cta = null, order = false, terms = null) {
  let base = total(items);
  return wrap(
    <>
      <h3>{route === "tracking" ? "Состав заказа" : "Ваш заказ"}</h3>
      {items.map((x) => line(x))}
      {row(itemCountLabel(items.reduce((a, x) => a + x.qty, 0)), money(base))}
      {row(
        s.courier
          ? "Курьер " + s.company
          : s.company
            ? "Пункт выдачи " + s.company
            : "Доставка",
        s.cost ? (
          money(s.cost)
        ) : (
          <span className="estimate">от {largeOrder() ? 620 : 390} ₽</span>
        ),
      )}
      {s.lift ? row("Подъём на этаж", money(s.lift)) : ""}
      {row("Срок", s.days || "2–9 дней")}
      <div className={order ? "paid-total" : "sticky"}>
        {row(
          order ? "Оплачено" : "Итого",
          s.cost
            ? money(base + s.cost + s.lift)
            : "от " + money(base + (largeOrder() ? 620 : 390)),
        )}
        {cta}
      </div>
      {terms}
      {route === "checkout" ? (
        <small>
          {activeQuote()?.state === "empty"
            ? "Измените город или выберите курьера."
            : s.cost
              ? "Оплата картой «Мир», через СБП или SberPay — на следующем шаге."
              : "После выбора пункта покажем точную сумму и срок доставки."}
        </small>
      ) : (
        ""
      )}
    </>,
    "summary",
  );
}
function CheckoutPage() {
  const held = S.orders.find(
    (x) =>
      x.state === "pending" &&
      JSON.stringify(x.items) === JSON.stringify(S.bag),
  );
  if (held)
    return empty(
      "Проверяем платёж",
      "По этому заказу банк ещё не ответил.",
      link("payment/" + held.id, "Проверить статус", "primary"),
    );
  if (!count()) return <CartPage />;
  let c = checkout,
    s = shipment();
  const quote = activeQuote()?.state;
  let courier = (
    <>
      <h3 className="delivery-subhead">Адрес</h3>
      {input("street", "Улица и дом", c.street, "text", {
        ...required,
        list: "addresses",
        placeholder: "Начните вводить адрес",
      })}
      <datalist id="addresses">
        <option>ул. Тверская, 7</option>
        <option>ул. Лесная, 24</option>
      </datalist>
      <div className="address-fields">
        {
          <>
            {input("flat", "Квартира", c.flat)}
            {input("entrance", "Подъезд", c.entrance)}
            {input("floor", "Этаж", c.floor, "number", {
              min: 1,
              max: 120,
              required: c.lift,
            })}
            {input("intercom", "Домофон", c.intercom)}
          </>
        }
      </div>
      <Kit.Checkbox
        name="lift"
        defaultChecked={!!c.lift}
        label={
          <>
            <b>Поднять на этаж</b>
            <strong>+ 350 ₽</strong>
            <small>
              Курьер занесёт ковёр в квартиру
              {c.floor ? " на " + c.floor + "-м этаже" : ""}.
            </small>
          </>
        }
      />
      <h3 className="delivery-subhead">Перевозчик</h3>
      <small>
        Сравните сроки и стоимость. Подъём на этаж указан отдельно в итоге.
      </small>
      <div className="carrier-options">
        {carriers.map((name, i) =>
          i === 4 ? (
            <button
              type="button"
              key={name}
              disabled
              className="choice carrier"
            >
              <CarrierLogo index={i} />
              <span>
                {name}
                <small>Рулон {rollLength()} см не подходит по длине</small>
              </span>
              <span className="unavailable">Недоступно</span>
            </button>
          ) : (
            btn(
              "carrier:" + i,
              <>
                <CarrierLogo index={i} />
                <span>
                  {name}
                  <small>
                    Курьер ·{" "}
                    {
                      ["2–4 дня", "3–5 дней", "3–5 дней", "1–3 дня", "2–3 дня"][
                        i
                      ]
                    }
                  </small>
                </span>
                {(i === 0 || i === 3) && (
                  <span className="benefit">
                    {i ? "Быстрее всех" : "Дешевле всех"}
                  </span>
                )}
                <b>{money(i === (+c.carrier || 0) ? s.cost : rates[i])}</b>
              </>,
              "choice carrier " + ((+c.carrier || 0) === i ? "chosen" : ""),
            )
          ),
        )}
      </div>
    </>
  );
  let pick = (
    <>
      <div className="row">
        <b>Пункт выдачи</b>
        {s.cost ? link("pickup", "Изменить", "blue ui-sm") : ""}
      </div>
      {s.cost ? (
        <>
          <a href="#pickup" className="pickup-card">
            <span className="map-thumb" />
            <div>
              <b>{s.displayAddress || s.address}</b>
              <small>
                {s.company} · {money(s.cost)} · {s.days}
              </small>
              <small>Пн–Сб 10:00–20:00 · хранение 7 дней</small>
            </div>
          </a>
          <Attribution />
        </>
      ) : (
        <>
          <small>
            Покажем только пункты, которые принимают рулон длиной {rollLength()}
             см.
          </small>
          <div className="pickup-card empty-pick">
            <span className="pickup-pin">
              <Kit.Icon name="pin" size={20} />
            </span>
            <div>
              <b>Выберите удобный адрес</b>
              <small>Сравните цены и сроки на карте.</small>
            </div>
            <Kit.LinkButton href="#pickup">Выбрать на карте</Kit.LinkButton>
          </div>
        </>
      )}
    </>
  );
  return (
    <>
      {crumbs("Оформление заказа", link("cart", "Корзина"))}
      <div className="order-heading">
        <h1>Оформление заказа</h1>
        {step(1)}
      </div>
      <form className="split" id="checkout">
        <div className="stack">
          {wrap(
            <>
              <h3 className="checkout-step">
                <span>1</span>Доставка
              </h3>
              <div className="city-line">
                {icon("pin")}Доставка в{" "}
                {S.city === "Москва" ? "Москву" : S.city}
                {btn("city", "Изменить город", "blue")}
              </div>
              <div className="two methods">
                {btn(
                  "method:0",
                  <span>
                    Пункт выдачи
                    <small>
                      от {largeOrder() ? 620 : 390} ₽ · 2–9 дней · на карте
                    </small>
                  </span>,
                  "choice " + (!s.courier ? "chosen" : ""),
                )}
                {btn(
                  "method:1",
                  <span>
                    Курьер до двери<small>от 690 ₽ · 1–5 дней</small>
                  </span>,
                  "choice " + (s.courier ? "chosen" : ""),
                )}
              </div>
              {s.courier
                ? courier
                : quote !== "empty" && (
                    <div className="pickup-block">{pick}</div>
                  )}
              {demoMode && <DeliveryDemo ship={s} />}
            </>,
            "stack",
          )}
          {wrap(
            <>
              <h3 className="checkout-step">
                <span>2</span>Получатель
              </h3>
              <div className="two">
                {input("first", "Имя", c.first, "text", required)}
                {input("last", "Фамилия", c.last, "text", required)}
                {phone()}
                {input("email", "Почта", c.email, "email", {
                  required: true,
                })}
              </div>
              <small>На почту пришлём чек и номер для отслеживания.</small>
            </>,
            "stack",
          )}
          {wrap(
            <label>
              <h3>
                {s.courier ? "Комментарий для курьера" : "Комментарий к заказу"}
              </h3>
              <textarea
                name="note"
                placeholder={
                  s.courier
                    ? "Например: позвоните за час, есть грузовой лифт"
                    : "Например: проверьте, что размер 130 × 200"
                }
                defaultValue={c.note}
              />
              <small>
                {s.courier
                  ? "Необязательно. Передадим курьеру."
                  : "Необязательно. Прочитаем до отправки."}
              </small>
            </label>,
          )}
        </div>
        {summary(
          S.bag,
          s,
          quote === "empty" ? (
            btn("method:1", "Курьер до двери", "primary")
          ) : quote && quote !== "accepted" ? (
            <button disabled className="primary">
              {quote === "loading" ? "Рассчитываем…" : "Перейти к оплате"}
            </button>
          ) : s.cost ? (
            <button className="primary">Перейти к оплате</button>
          ) : (
            link("pickup", "Выбрать пункт выдачи", "primary")
          ),
        )}
      </form>
    </>
  );
}
function orderStart() {
  let o = S.orders.find(
    (x) =>
      x.id === checkout.edit &&
      x.state !== "paid" &&
      x.state !== "pending" &&
      x.created + 7200000 > Date.now(),
  );
  if (!o) {
    o = {
      id: 28471 + S.orders.length,
      created: Date.now(),
      stage: 0,
    };
    S.orders.push(o);
  }
  Object.assign(o, {
    options: {
      method: checkout.method,
      carrier: checkout.carrier,
      point: checkout.point,
      slot: checkout.slot,
      lift: checkout.lift,
      liftType: checkout.liftType,
    },
    items: structuredClone(S.bag),
    ship: {
      ...shipment(),
      created: o.created,
    },
    state: "waiting",
  });
  checkout.edit = o.id;
  sessionStorage.setItem("delivery:" + o.id, JSON.stringify(checkout));
  save();
  location.hash = "payment/" + o.id;
}
const getOrder = () => S.orders.find((o) => o.id === Number(arg));
function PaymentPage({ order: o }) {
  if (!o) return <LookupPage />;
  if (o.state === "paid") return <SuccessPage order={o} />;
  let s = o.ship,
    pending = o.state === "pending",
    expired = Date.now() - o.created >= 7200000 && !pending;
  if (expired)
    return empty(
      "Резерв истёк",
      "Прошло 2 часа. Проверьте наличие товара.",
      link("cart", "Проверить наличие", "primary"),
    );
  return (
    <>
      {crumbs(
        "Оплата",
        <>
          {link("cart", "Корзина")} / {link("checkout", "Оформление заказа")}
        </>,
      )}
      <div className="order-heading">
        <h1>Оплата</h1>
        {step(2)}
      </div>
      <div className="split">
        <div className="stack">
          {pending ? (
            wrap(
              <>
                <h3 role="status">Проверяем платёж по заказу № {o.id}</h3>
                <p>
                  Дождитесь ответа банка. Повторно платить не нужно. Резерв
                  сохраняется до ответа.
                </p>
              </>,
            )
          ) : (
            <span id="timer" hidden />
          )}
          {wrap(
            <>
              {row(
                <>{icon("check")}Доставка и получатель</>,
                pending ? "" : btn("editOrder", "Изменить", "blue ui-sm"),
              )}
              {checkout.edit === o.id && checkout.first && (
                <p>
                  {checkout.first +
                    " " +
                    checkout.last +
                    " · " +
                    checkout.phone +
                    (checkout.email ? " · " + checkout.email : "")}
                </p>
              )}
              <small>
                {s.company +
                  (s.courier ? ", курьер" : ", пункт выдачи") +
                  " · " +
                  (s.displayAddress || s.address) +
                  " · " +
                  s.days}
              </small>
            </>,
            "recipient",
          )}
          {pending
            ? ""
            : wrap(
                <>
                  <h3>Способ оплаты</h3>
                  {o.state === "failed" ? (
                    <p
                      className="error payment-error"
                      role="alert"
                      tabIndex="-1"
                    >
                      <b>{icon("circle-alert")} Оплата не прошла</b>Банк
                      отклонил платёж. Заказ сохранён. Повторите оплату или
                      выберите другой способ.
                    </p>
                  ) : o.state === "cancel" ? (
                    <p>Вы отменили оплату. Заказ сохранён.</p>
                  ) : (
                    ""
                  )}
                  {["Карта", "СБП", "SberPay"].map((m, i) =>
                    btn(
                      "paymethod:" + i,
                      <span>
                        {m}
                        <small>
                          {
                            [
                              "Только карты «Мир»",
                              "Через приложение вашего банка, без ввода карты",
                              "Если у вас есть СберБанк Онлайн",
                            ][i]
                          }
                        </small>
                      </span>,
                      "choice " + ((o.method || 0) === i ? "chosen" : ""),
                    ),
                  )}
                  <small>
                    После нажатия откроется защищённая страница оплаты ЮKassa.
                    {checkout.email &&
                      " Чек пришлём на " + checkout.email + "."}
                  </small>
                </>,
                "stack",
              )}
        </div>
        {summary(
          o.items,
          s,
          btn(
            pending ? "status" : "pay",
            pending
              ? "Проверить статус"
              : o.state === "waiting"
                ? "Оплатить " + money(total(o.items) + s.cost + s.lift)
                : "Оплатить ещё раз · " +
                  money(total(o.items) + s.cost + s.lift),
            "primary",
          ),
          false,
          <small>
            Оплачивая заказ, вы принимаете условия{" "}
            {link("offer", "публичной оферты", "blue")} и соглашаетесь на{" "}
            {link("privacy", "обработку персональных данных", "blue")}.
          </small>,
        )}
      </div>
    </>
  );
}
function tick() {
  let o = getOrder();
  if (!o || !$("#timer")) return;
  let n = Math.max(0, Math.ceil((o.created + 7200000 - Date.now()) / 1000));
  $("#timer").textContent = [
    Math.floor(n / 3600),
    Math.floor(n / 60) % 60,
    n % 60,
  ]
    .map((j) => String(j).padStart(2, "0"))
    .join(":");
  if (!n && o.state !== "pending") render();
}
const orderDate = (ts) =>
  new Date(ts)
    .toLocaleDateString("ru-RU", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
    .replace(/ г\.$/, "");
function OrderDetails({ order: o, tracking = false, labels = [] }) {
  const s = o.ship,
    amount = total(o.items),
    shipping = s.cost + (s.lift || 0);
  return (
    <section className="panel order-card">
      <h3>Состав заказа</h3>
      {!tracking && (
        <div className="order-meta">
          {row("Номер заказа", "№ " + o.id)}
          {row("Дата заказа", orderDate(o.created))}
        </div>
      )}
      {o.items.map((x, i) => (
        <div className="item order-product" key={i}>
          {link(
            "product/" + [x.id, x.size, x.shape].join("/"),
            pic("rug" + x.id, goods[x.id].name),
          )}
          <div>
            <h3>{goods[x.id].name}</h3>
            {sizes[x.size].replace("×", " × ")} см · {x.qty} шт.
          </div>
          <b>{money(price(x.id, x.size) * x.qty)}</b>
        </div>
      ))}
      {!tracking && (
        <>
          {row("Способ получения", s.courier ? "Курьер" : "Пункт выдачи")}
          {row("Срок доставки", s.days + " · " + s.company)}
        </>
      )}
      {row(
        "Адрес",
        s.courier
          ? (s.displayAddress || s.address).split(" · ")[0]
          : "Пункт " + s.company + ", " + (s.displayAddress || s.address),
      )}
      {tracking ? (
        row("Статус заказа", labels[o.stage])
      ) : (
        <>
          {row("Сумма", money(amount))}
          {row(s.lift ? "Доставка и подъём" : "Доставка", money(shipping))}
        </>
      )}
      <div className="paid-total">
        {row(
          <div>
            Оплачено
            {tracking && (
              <small>
                {s.lift ? "С доставкой и подъёмом" : "Включая доставку"}
              </small>
            )}
          </div>,
          money(amount + shipping),
        )}
      </div>
    </section>
  );
}
function SuccessPage({ order: o }) {
  if (!o) return <LookupPage />;
  if (o.state !== "paid") return <PaymentPage order={o} />;
  return (
    <>
      {wrap(
        <>
          {
            <Kit.StatusIllustration
              {...{
                variant: "success",
              }}
            />
          }
          <h1>Заказ оформлен и оплачен</h1>
          <p>
            Номер заказа — {o.id}. Подтверждение и чек отправили на почту. Номер
            для отслеживания придёт, как только передадим ковёр перевозчику.
          </p>
        </>,
        "center",
      )}
      <OrderDetails order={o} />
      <div className="success-links">
        {link("tracking/" + o.id, "Отследить заказ", "primary")}
        {link("catalog", "Продолжить покупки", "soft")}
      </div>
    </>
  );
}
function LookupPage() {
  return (
    <>
      {crumbs("Где мой заказ")}
      {wrap(
        <>
          {
            <Kit.StatusIllustration
              {...{
                variant: "order-lookup",
                size: "sm",
              }}
            />
          }
          <h1>Где мой заказ?</h1>
          <p className="lookup-missing">
            Введите номер заказа и телефон, который указывали при оформлении.
            Входить на сайт не нужно.
          </p>
          <p className="lookup-normal">
            Укажите номер заказа и телефон. Пришлём код подтверждения в СМС. По
            ссылке из письма заказ откроется сразу.
          </p>
          <form id="lookup" className="stack">
            {
              <>
                {input(
                  "number",
                  <span>
                    Номер заказа <em>*</em>
                  </span>,
                  S.orders.at(-1)?.id || "",
                  "number",
                  { placeholder: "Например, 28471", required: true },
                )}
                {phone()}
              </>
            }
            <Region id="lookup-error" />
            <button className="primary">
              <span className="lookup-normal">Получить код</span>
              <span className="lookup-missing">Найти заказ</span>
            </button>
          </form>
          <small className="lookup-normal">
            Номер заказа и ссылка на отслеживание — в письме-подтверждении.
          </small>
          {demoMode && S.orders.length ? (
            <>
              <h3>Заказы в этом браузере</h3>
              {S.orders.map((o) =>
                link(
                  (o.state === "paid" ? "tracking/" : "payment/") + o.id,
                  <>
                    {"Заказ № " + o.id}
                    {icon("arrow-right")}
                  </>,
                  "soft",
                ),
              )}
            </>
          ) : null}
        </>,
        "narrow stack",
      )}
    </>
  );
}
function splitOrder(o) {
  let n = o.items.reduce((a, x) => a + x.qty, 0);
  if (n <= 1 || (!o.split && !demoMode)) return "";
  if (!o.split)
    return (
      <>
        <p>{n} шт. · Одно отправление</p>
        {btn("split", "Демо · разделить отправления", "blue")}
      </>
    );
  return (
    <>
      <h3>Отправления</h3>
      {o.items
        .flatMap((x) =>
          Array.from(
            {
              length: x.qty,
            },
            () => x,
          ),
        )
        .map((x, i) => (
          <div>
            {row(
              goods[x.id].name + " · " + sizes[x.size],
              i === 0 ? "В пути" : "Передан перевозчику",
            )}
            <small>
              {o.ship.company} · Трек {o.id}0{i + 1} ·{" "}
              {arrival(i ? "3–5" : "2–4")}
            </small>
          </div>
        ))}
      {btn("split", "Объединить отправления", "blue")}
    </>
  );
}
function TrackingPage({ order: o }) {
  if (!o) return <LookupPage />;
  if (o.state !== "paid") return <PaymentPage order={o} />;
  let s = o.ship,
    labels = [
      "Принят",
      "Собираем",
      "Собран",
      "Передан перевозчику",
      "В пути",
      s.courier ? "Передан курьеру" : "В пункте выдачи",
      "Получен",
    ];
  return (
    <>
      <h1>Отслеживание заказа</h1>
      <div className="split">
        <div className="stack">
          {wrap(
            <>
              <div className="row tracking-meta">
                <div>
                  <small>Номер заказа</small>
                  <h3>№ {o.id}</h3>
                </div>
                <div>
                  <small>Дата заказа</small>
                  <b>{orderDate(o.created)}</b>
                </div>
              </div>
              {
                <Kit.OrderTimeline
                  {...{
                    items: [0, 2, 3, 4, 6].map((i) => labels[i]),
                    status: [0, 0, 1, 2, 3, 3, 4][o.stage],
                  }}
                />
              }
              <small>
                Обновлено:{" "}
                {new Date(o.updated || o.created).toDateString() ===
                new Date().toDateString()
                  ? "сегодня"
                  : orderDate(o.updated || o.created)}{" "}
                в{" "}
                {new Date(o.updated || o.created).toLocaleTimeString("ru-RU", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </small>
              {demoMode && (
                <div className="flex">
                  {o.stage < 6 ? btn("advance", "Демо · следующий этап") : ""}
                  {btn("scenario", "Другие ситуации")}
                </div>
              )}
            </>,
          )}
          {wrap(
            <>
              <h3>Детали доставки</h3>
              {row("Служба доставки", s.company)}
              {row("Способ получения", s.courier ? "Курьер" : "Пункт выдачи")}
              {o.split ? (
                ""
              ) : o.stage < 3 ? (
                "Трек-номер появится после отправки"
              ) : (
                <>
                  {row(
                    "Трек-номер",
                    <button
                      type="button"
                      className="copy-track"
                      onClick={() =>
                        navigator.clipboard
                          .writeText(String(1529384756 + o.id - 28471))
                          .catch(() => {})
                      }
                    >
                      {1529384756 + o.id - 28471}
                      {icon("copy")}
                    </button>,
                  )}
                  {o.stage === 6
                    ? row("Получен", orderDate(o.updated || o.created))
                    : row("Ожидаемая дата", arrival(s.days, o.created))}
                  {o.stage === 5
                    ? s.courier
                      ? labels[5]
                      : "Пн–Сб 10:00–20:00 · Хранение 7 дней"
                    : ""}
                </>
              )}
              {!o.split &&
                o.stage >= 3 &&
                o.stage < 6 &&
                s.company === "СДЭК" && (
                  <a
                    href="https://www.cdek.ru/ru/tracking/"
                    className="soft track-link"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Отследить на сайте СДЭК
                  </a>
                )}
              {splitOrder(o)}
              {o.issue ? <p className="error">{o.issue}</p> : ""}
            </>,
          )}
          {wrap(
            <>
              {icon("chat")}
              <div>
                <b>Возникли вопросы по заказу?</b>
                <small>Ответим в течение дня</small>
              </div>
              <Kit.LinkButton href="#contacts">Написать нам</Kit.LinkButton>
            </>,
            "support-row",
          )}
          {o.stage === 6
            ? wrap(
                <>
                  <h3>Ковёр у вас. Как он смотрится дома?</h3>
                  <p>
                    Пришлите фото и пару слов — по таким отзывам выбирают
                    следующие покупатели.
                  </p>
                  {link("review-new/" + o.id, "Оставить отзыв", "soft")}
                </>,
                "received-call",
              )
            : ""}
        </div>
        <OrderDetails order={o} tracking labels={labels} />
      </div>
    </>
  );
}
const demos = [
  [
    "Анна, Казань",
    "Ковёр приехал в рулоне, через два дня следов не осталось. Вживую такой же, как на фото.",
    3,
    0,
    "12 октября",
    1,
  ],
  [
    "Ирина, Тула",
    "Взяли 160 × 230 в гостиную: передние ножки дивана на ковре, как в статье. Ворс плотный, следов от мебели нет.",
    2,
    0,
    "3 октября",
    2,
  ],
  [
    "Олег, Екатеринбург",
    "Курьер поднял на седьмой этаж, подъём был отдельной строкой — сумму знали заранее. Первые сутки ковёр пах, проветрили — прошло.",
    0,
    1,
    "28 сентября",
    3,
  ],
  [
    "Мария, Самара",
    "Ворс чуть ниже, чем я ожидала. Не критично, но ставлю четыре. Под столом лежит ровно, стулья не цепляются.",
    1,
    3,
    "21 сентября",
    3,
  ],
  [
    "Ольга, Краснодар",
    "Положили в спальню под кровать, выступает по бокам на полметра — как советовали в статье. Утром встаёшь на мягкое.",
    3,
    1,
    "3 сентября",
    3,
  ],
  [
    "Дмитрий, Тюмень",
    "Брали в детскую. Сын уже пролил сок — оттёрли влажной губкой, пятна нет. Кот спит на ковре, затяжек нет.",
    3,
    2,
    "28 августа",
    2,
  ],
].map(([author, text, id, room, date, size], i) => ({
  author,
  text,
  id,
  room,
  date,
  size,
  images: [
    "images/" +
      ["room0", "hero", "bedroom", "room3", "room1", "room2"][i] +
      ".webp",
    ...(i ? [] : ["images/hero.webp"]),
  ],
  stars: i === 3 ? 4 : 5,
  shape: 0,
}));
let shown = [],
  reviewFilter = "",
  reviewsMode = "",
  itemIndex = 0;
function reviewGrid(id, limit = 30) {
  shown = [...S.reviews, ...demos]
    .filter(
      (r) =>
        (id == null || r.id === id) &&
        (!reviewFilter ||
          (reviewFilter === "photo" && r.images.length) ||
          String(r.room) === reviewFilter),
    )
    .slice(0, limit);
  return shown.length ? (
    <div className="grid reviews">
      {shown.map((r, i) => (
        <Kit.ReviewCard
          {...{
            author: r.author,
            rating: r.stars,
            text: r.text,
            photos: r.images,
            index: i,
            date:
              route === "product" && r === demos[0]
                ? "12 сентября"
                : r.date || "",
          }}
        >
          {
            <>
              {link(
                "product/" + r.id + "/" + r.size,
                goods[r.id].name +
                  ", " +
                  sizes[
                    route === "product" && r === demos[0] ? 3 : r.size
                  ].replace("×", " × ") +
                  " см · покупка подтверждена",
                "blue",
              )}
              {null}
            </>
          }
        </Kit.ReviewCard>
      ))}
    </div>
  ) : (
    empty(
      "Отзывов пока нет",
      "Здесь появятся отзывы покупателей.",
      reviewFilter
        ? btn("clearReview", "Сбросить фильтры")
        : link("lookup", "Найти мой заказ", "soft"),
    )
  );
}
function FilteredPhoto({ review: r }) {
  const title = goods[r.id].name;
  return (
    <>
      <h2>Отзывы о ковре «{title}»</h2>
      <p>Все размеры · Одна расцветка</p>
      {link("reviews", "Все отзывы", "blue")}
      <img src={r.images[0]} alt={title} />
      <div>
        <Kit.RatingStars size="sm" value={r.stars} />
        {r.author}
      </div>
      {link(
        "product/" + r.id + "/" + r.size,
        <>
          {title} · {sizes[r.size].replace("×", " × ")} см {icon("arrow-right")}
        </>,
        "blue",
      )}
      <small>{shapes[r.shape]} · Покупка подтверждена</small>
    </>
  );
}
function ReviewsPage() {
  const [limit, setLimit] = React.useState(6);
  return (
    <>
      {crumbs("Отзывы покупателей")}
      {wrap(
        <>
          <h1>Отзывы покупателей</h1>
          <div className="review-score">
            <b>4,8</b>
            <Kit.RatingStars value={5} />
            <small>
              {186 + S.reviews.length} отзывов ·{" "}
              {132 + S.reviews.filter((r) => r.images.length).length} с фото
            </small>
          </div>
          <p>
            Отзывы оставляют только покупатели — по личной ссылке из письма или
            с открытки в посылке. Публикуем все, и с низкой оценкой тоже:
            убираем только личные данные и ссылки.
          </p>
          <div className="flex">
            {arg && (
              <Kit.Button href="#reviews" size="sm" variant="secondary">
                {goods[+arg]?.name}
                {icon("close")}
              </Kit.Button>
            )}
            {["Все", "С фото", ...rooms.slice(0, 4)].map((r, i) =>
              btn(
                "reviews:" + i,
                r,
                reviewFilter === ["", "photo", "0", "1", "2", "3", "4"][i]
                  ? "primary"
                  : "soft",
                "sm",
              ),
            )}
          </div>
          {reviewGrid(arg ? +arg : null, limit)}
          {!arg && !reviewFilter && (
            <button
              type="button"
              className="soft"
              disabled={limit >= S.reviews.length + demos.length}
              onClick={() => setLimit((n) => n + 6)}
            >
              Показать ещё
            </button>
          )}
          {demoMode && link("lookup", "Оставить отзыв о заказе", "soft")}
        </>,
      )}
    </>
  );
}
function ReviewPage({ order: o }) {
  if (!o || o.stage !== 6)
    return empty(
      "Выберите полученный заказ",
      "",
      link("lookup", "Мои заказы", "primary"),
    );
  let x = o.items[itemIndex],
    done = (i) => S.reviews.some((z) => z.order === o.id && z.item === i);
  return wrap(
    <>
      <h1>Как ковёр выглядит у вас дома</h1>
      <div className="review-item">
        {pic(x.id === 3 ? "hero" : "rug" + x.id, goods[x.id].name)}
        <div>
          <b>{goods[x.id].name}</b>
          <small>
            {sizes[x.size].replace("×", " × ")} см · заказ № {o.id} · получен{" "}
            {new Date(o.updated || o.created).toLocaleDateString("ru-RU", {
              day: "numeric",
              month: "long",
            })}
          </small>
        </div>
      </div>
      <div className="flex" hidden={o.items.length === 1}>
        {o.items.map((item, i) =>
          btn(
            "chooseItem:" + i,
            <>
              {goods[item.id].name + " · " + sizes[item.size]}
              {done(i) ? icon("check") : ""}
            </>,
            i === itemIndex ? "primary" : "soft",
          ),
        )}
      </div>
      {done(itemIndex) ? (
        <p>Вы уже оставили отзыв.</p>
      ) : (
        <form id="review" className="stack">
          <b>Оценка</b>
          {
            <Kit.RatingInput
              {...{
                value: stars,
              }}
            />
          }
          <small id="score-caption">{stars === 4 ? "Хорошо" : ""}</small>
          <div>
            <b>Фотографии ковра в комнате</b>
            <p>
              Снимите при дневном свете так, чтобы был виден весь ковёр и
              немного комнаты. До 5 фото.
            </p>
          </div>
          <div className="review-photos">
            <Region id="previews" className="flex" />
            <label className="ui-upload">
              {icon("plus")} Добавить фото
              <input
                type="file"
                name="photos"
                accept="image/jpeg,image/png,image/webp"
                multiple
              />
            </label>
          </div>
          <label>
            Расскажите о ковре
            <textarea
              name="text"
              placeholder="Совпал с фото. Через два дня следы от рулона ушли."
              maxLength="500"
              onInput={(e) =>
                (e.target.nextElementSibling.lastElementChild.textContent =
                  e.target.value.length + "/500")
              }
            />
            <small className="row">
              До 500 символов<span>0/500</span>
            </small>
          </label>
          {input("author", "Как подписать отзыв", "", "text", {
            placeholder: "Анна, Казань",
          })}
          <Kit.Checkbox
            name="publicPhoto"
            label="Можно показать фото на сайте"
          />
          <button className="primary">Отправить отзыв</button>
          <small>
            Проверим и опубликуем в течение рабочего дня. Публикуем все отзывы,
            и с низкой оценкой тоже: убираем только личные данные и ссылки.
          </small>
        </form>
      )}
    </>,
    "narrow stack",
  );
}
function ReturnPage() {
  const [defect, setDefect] = React.useState(true);
  return (
    <>
      {crumbs("Заявка на возврат", link("returns", "Обмен и возврат"))}
      {wrap(
        <>
          <h1>Заявка на возврат</h1>
          <p>
            Ответим в тот же день по будням и пришлём инструкцию с ярлыком для
            перевозчика.
          </p>
          <form className="stack" id="return">
            <div className="two">
              {input(
                "number",
                <span>
                  Номер заказа <em>*</em>
                </span>,
                arg,
                "text",
                { required: true, inputMode: "numeric" },
              )}
              {input(
                "phone",
                <span>
                  Телефон <em>*</em>
                </span>,
                "",
                "tel",
                { required: true, placeholder: "+7 (___) ___-__-__" },
              )}
            </div>
            <fieldset>
              <legend>Что случилось</legend>
              {["Ковёр не подошёл", "Возможный брак"].map((title, i) => (
                <Kit.Radio
                  key={i}
                  name="reason"
                  value={i}
                  checked={defect === !!i}
                  onChange={() => setDefect(!!i)}
                  label={
                    <span>
                      {title}
                      <small>
                        {i
                          ? "Обратную доставку оплачиваете вы — если брак подтвердится, вернём её стоимость"
                          : "Обратную доставку оплачиваете вы — вычтем её из суммы возврата"}
                      </small>
                    </span>
                  }
                />
              ))}
            </fieldset>
            {defect && (
              <div>
                Фото брака
                <label className="ui-upload">
                  {icon("camera")}Добавьте 1–3 фото: весь ковёр и место брака
                  крупно
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    name="returnFiles"
                  />
                </label>
                <small id="fileList" />
              </div>
            )}
            <Kit.Textarea
              label="Комментарий"
              name="message"
              placeholder="Что именно не так"
            />
            <Kit.Note>
              <b>Куда вернём деньги</b>
              <p>
                На карту, с которой оплачивали заказ, — в течение 10 дней после
                того, как ковёр приедет к нам.
              </p>
            </Kit.Note>
            <Kit.Checkbox
              required
              name="consent"
              label="Согласен на обработку персональных данных"
            />
            <button className="primary">Отправить заявку</button>
          </form>
        </>,
        "narrow",
      )}
    </>
  );
}
function Shop() {
  let o = getOrder();
  if (route === "load_error")
    return (
      <>
        {crumbs("Каталог")}
        <h1>Каталог</h1>
        <div className="catalog">
          <aside>{filterPanel()}</aside>
          {empty(
            ...extraStates.load_error,
            link("catalog", "Попробовать снова", "primary"),
          )}
        </div>
        {help()}
      </>
    );
  if (Object.hasOwn(extraStates, route))
    return empty(
      ...extraStates[route],
      <>
        {link("", "На главную", "primary")}{" "}
        <Kit.LinkButton href="#contacts">Написать нам</Kit.LinkButton>
      </>,
    );
  switch (route) {
    case "":
      return <HomePage />;
    case "catalog":
    case "search":
      return <CatalogPage />;
    case "product":
      return <ProductPage />;
    case "favorites": {
      let variants = S.fav.map((id) => ({
        id,
        size: S.variants?.[id]?.[0] ?? goods[id].base,
        shape: S.variants?.[id]?.[1] || 0,
        qty: 1,
      }));
      if (favOrder === "new") variants.reverse();
      else
        variants.sort(
          (a, b) =>
            (price(a.id, a.size) - price(b.id, b.size)) *
            (favOrder === "low" ? 1 : -1),
        );
      return (
        <>
          {crumbs("Избранное")}
          {variants.length ? (
            <>
              <div className="fav-title">
                <h1>Избранное</h1>
                <small>
                  {variants.length}{" "}
                  {variants.length === 1
                    ? "ковёр"
                    : variants.length < 5
                      ? "ковра"
                      : "ковров"}{" "}
                  · сохранены на этом устройстве
                </small>
                <Kit.Select
                  name="favOrder"
                  aria-label="Сортировка"
                  defaultValue={favOrder}
                  options={[
                    { value: "new", label: "Сначала новые" },
                    { value: "low", label: "Сначала дешевле" },
                    { value: "high", label: "Сначала дороже" },
                  ]}
                />
                {btn("clearFav", "Очистить список", "blue")}
              </div>
              <div className="fav-bar">
                <div>
                  <small>
                    Итого за {variants.length}{" "}
                    {variants.length === 1
                      ? "ковёр"
                      : variants.length < 5
                        ? "ковра"
                        : "ковров"}
                  </small>
                  <h3>{money(total(variants))}</h3>
                </div>
                <small>
                  Цена с доставкой видна до оплаты.
                  <br />
                  Перевозчика можно выбрать при оформлении.
                </small>
                {btn("allFav", "Добавить всё в корзину", "primary", "sm")}
              </div>
              <div className="grid fav-grid">
                {variants.map((x) => card(goods[x.id], x.size, x.shape))}
                {link(
                  "catalog",
                  <>
                    {icon("plus")}
                    <b>Продолжить выбор</b>
                    <small>
                      Добавьте ещё ковры из каталога — они сохранятся здесь.
                    </small>
                    <span className="blue">Перейти в каталог</span>
                  </>,
                  "add-tile",
                )}
              </div>
              {help()}
            </>
          ) : (
            <>
              <h1>Избранное</h1>
              {empty(
                "В избранном пока пусто",
                "Нажмите на сердечко у ковра в каталоге — он сохранится здесь, на этом устройстве. Входить и регистрироваться не нужно.",
                link("catalog", "Перейти к каталогу", "primary"),
              )}
            </>
          )}
        </>
      );
    }
    case "cart":
      return <CartPage />;
    case "checkout":
      return <CheckoutPage />;
    case "pickup":
      return count() ? <PickupPage /> : <CartPage />;
    case "payment":
      return <PaymentPage order={o} />;
    case "success":
      return o?.state === "paid" ? <SuccessPage order={o} /> : <LookupPage />;
    case "lookup":
      return <LookupPage />;
    case "tracking":
      return <TrackingPage order={o} />;
    case "reviews":
      return <ReviewsPage />;
    case "review-new":
      return <ReviewPage order={o} />;
    case "review-sent":
      return empty(
        "Спасибо за отзыв",
        "Проверим и опубликуем его на странице ковра в течение рабочего дня. Пришлём письмо, когда отзыв появится.",
        <>
          {link("catalog", "Вернуться в каталог", "soft")}{" "}
          {o?.items.some(
            (x, i) => !S.reviews.some((z) => z.order === o.id && z.item === i),
          )
            ? link("review-new/" + arg, "Оценить следующий ковёр", "soft")
            : null}
        </>,
      );
    case "return-request":
      return <ReturnPage />;
    case "return-request-sent":
      return (
        <>
          {crumbs("Заявка отправлена", link("returns", "Обмен и возврат"))}
          {empty(
            "Заявка № 1042 принята",
            "Сегодня до 21:00 пришлём на почту инструкцию и ярлык для перевозчика. Ковёр пока не сворачивайте — сначала посмотрим фото брака.",
            link("", "Вернуться на главную", "soft"),
          )}
        </>
      );
    case "contacts-sent":
      return <InformationPage route="contacts" sent />;
    case "delivery":
    case "returns":
    case "offer":
    case "consent":
    case "privacy":
    case "faq":
    case "article":
    case "articles":
    case "about":
    case "contacts":
      return <InformationPage route={route} arg={arg} />;
    default:
      return empty(
        ...extraStates[404],
        link("", "Вернуться на главную", "primary"),
      );
  }
}
function render(fresh = false) {
  clearInterval(timer);
  header();
  draw(main, <Shop />);
  document.title =
    (main.querySelector("h1")?.textContent || "Ковры для дома") +
    " — Ghazali · Демо";
  document.body.dataset.page = route;
  if ($("#timer")) {
    tick();
    timer = setInterval(tick, 1000);
  }
  if (fresh) {
    window.scrollTo(0, 0);
  }
}
function navigate() {
  expanded = false;
  currentPage = history.state?.currentPage || 1;
  modal.close();
  let [r, a, b, shape] = location.hash.slice(1).split("/");
  route = r || "";
  try {
    arg = decodeURIComponent(a || "");
  } catch {
    arg = "";
  }
  if (["catalog", "search"].includes(route)) {
    filters =
      history.state?.filters ||
      (route === "catalog" && rooms[arg]
        ? {
            ["room" + arg]: true,
          }
        : {});
    sort = history.state?.sort || "";
  }
  if (route === "product") {
    if (!goods[Number(arg)]) route = "404";
    else
      product = {
        id: +arg,
        size: goods[+arg].available.includes(+b) ? +b : goods[+arg].base,
        shape: +shape === 1 ? 1 : 0,
        tab: 0,
      };
  }
  if (route === "payment" && getOrder() && checkout.edit !== +arg) {
    const saved = sessionStorage.getItem("delivery:" + arg);
    if (saved) checkout = JSON.parse(saved);
  }
  if (route === "checkout" || route === "pickup") {
    if (!points().some((p) => p.i === checkout.point)) delete checkout.point;
  }
  reviewFiles = [];
  stars = 0;
  reviewFilter = "";
  slide = 0;
  itemIndex =
    route === "review-new"
      ? Math.max(
          0,
          getOrder()?.items.findIndex(
            (x, i) => !S.reviews.some((z) => z.order === +arg && z.item === i),
          ) || 0,
        )
      : 0;
  render(true);
  if (history.state?.y) window.scrollTo(0, history.state.y);
}
window.addEventListener("hashchange", navigate);
let zoomImages = [];
function ZoomPhoto({ src, index }) {
  const [level, setLevel] = React.useState(100);
  return (
    <div className="zoom-viewport">
      <img
        src={src}
        alt={"Фото " + (index + 1)}
        style={{ transform: "scale(" + level / 100 + ")" }}
        className={level > 100 ? "magnified" : ""}
        onClick={() => setLevel(level === 100 ? 175 : 100)}
      />
      <div className="zoom-actions">
        <button
          aria-label="Уменьшить"
          disabled={level <= 50}
          onClick={() => setLevel(level - 25)}
        >
          {icon("minus")}
        </button>
        <button onClick={() => setLevel(100)}>{level}%</button>
        <button
          aria-label="Увеличить"
          disabled={level >= 300}
          onClick={() => setLevel(level + 25)}
        >
          {icon("plus")}
        </button>
      </div>
    </div>
  );
}
function zoom(i) {
  slide = (i + zoomImages.length) % zoomImages.length;
  pop(
    <>
      <h2>
        {route === "product" ? goods[product.id].name : "Отзывы покупателей"}
      </h2>
      <ZoomPhoto key={slide} src={zoomImages[slide]} index={slide} />
      <small>
        {slide + 1} / {zoomImages.length}
      </small>
      <div className="zoom-strip">
        {zoomImages.map((src, i) => (
          <button
            type="button"
            key={i}
            aria-pressed={slide === i}
            onClick={() => zoom(i)}
          >
            <img src={src} alt={"Фото " + (i + 1)} />
          </button>
        ))}
      </div>
    </>,
    "zoom",
  );
}
document.addEventListener("keydown", (e) => {
  if (
    modal.open &&
    modal.classList.contains("zoom") &&
    /Arrow(Left|Right)/.test(e.key)
  )
    zoom(slide + (e.key === "ArrowRight" ? 1 : -1));
});
function updateBag() {
  delete checkout.quote;
  delete checkout.point;
  save();
  render();
}
document.addEventListener("click", (e) => {
  if (["catalog", "search"].includes(route) && e.target.closest("a"))
    remember();
  let el = e.target.closest("[data-a]");
  if (!el) return;
  let [k, val] = el.dataset.a.split(":"),
    i = +val,
    c = checkout,
    o = getOrder();
  switch (k) {
    case "close":
      modal.close();
      break;
    case "menu":
      pop(<MenuPanel />, "menu-sheet");
      break;
    case "confirmCity":
      pop(
        <div className="confirm-city">
          <h3>Ваш город — {S.city}?</h3>
          <p>По городу считаем цену и срок доставки.</p>
          <div className="two">
            {btn("close", "Да, верно", "soft", "sm")}
            {btn("city", "Другой город", "ui-link blue ui-sm")}
          </div>
        </div>,
        "city-pop",
      );
      break;
    case "presetCity":
      $("#city input").value = el.textContent;
      $("#city").requestSubmit();
      break;
    case "city":
      pop(
        <>
          <h2>Выберите город</h2>
          <form id="city" className="stack">
            <div className="point-search">
              {icon("search")}
              {input("city", null, "", "text", {
                placeholder: "Город или населённый пункт",
                "aria-label": "Город или населённый пункт",
                onInput: (e) => {
                  for (const n of e.target.form.querySelectorAll(
                    ".cities button",
                  ))
                    n.hidden = !n.textContent
                      .toLowerCase()
                      .includes(e.target.value.toLowerCase());
                },
                ...required,
                list: "cities",
              })}
            </div>
            <datalist id="cities">
              <option>Москва</option>
              <option>Санкт-Петербург</option>
              <option>Казань</option>
              <option>Тула</option>
            </datalist>
            <small>ПОПУЛЯРНЫЕ</small>
            <div className="cities">
              {[
                "Москва",
                "Санкт-Петербург",
                "Новосибирск",
                "Екатеринбург",
                "Казань",
                "Нижний Новгород",
                "Краснодар",
                "Самара",
              ].map((v) => (
                <button
                  type="button"
                  key={v}
                  data-a="presetCity"
                  aria-pressed={S.city === v}
                >
                  {v}
                  {S.city === v && icon("check")}
                </button>
              ))}
            </div>
            <small>
              По городу показываем цену и срок доставки. Изменить можно в любой
              момент — <span className="city-wide">в шапке сайта.</span>
              <span className="city-small">в меню ☰.</span>
            </small>
            <button className="primary">Сохранить</button>
          </form>
        </>,
        "city-select",
      );
      modal.querySelector("input").focus();
      break;
    case "search":
      pop(<SearchPanel />, "search-sheet");
      modal.querySelector("input").focus();
      break;
    case "toCart": {
      let id = i,
        [size = goods[id].base, shape = 0] = S.variants?.[id] || [];
      if (shape && (size === 4 || id === 1)) {
        location.hash = "product/" + id + "/" + size + "/" + shape;
        break;
      }
      if (
        !S.bag.some((x) => x.id === id && x.size === size && x.shape === shape)
      ) {
        S.bag.push({ id, size, shape, qty: 1 });
        delete checkout.point;
        save();
      }
      location.hash = "cart";
      break;
    }
    case "clearFav":
      pop(
        <>
          <h2>Очистить избранное?</h2>
          {btn("confirmClear", "Очистить", "primary")} {btn("close", "Отмена")}
        </>,
      );
      break;
    case "confirmClear":
      S.fav = [];
      modal.close();
      save();
      render();
      break;
    case "allFav": {
      const entries = S.fav.map((id) => ({
        id,
        size: S.variants?.[id]?.[0] ?? goods[id].base,
        shape: S.variants?.[id]?.[1] || 0,
        qty: 1,
      }));
      if (entries.some((x) => x.shape && (x.id === 1 || x.size === 4))) {
        toast("Измените недоступный размер в карточке ковра");
        break;
      }
      for (let x of entries)
        if (
          !S.bag.some(
            (y) => y.id === x.id && y.size === x.size && y.shape === x.shape,
          )
        )
          S.bag.push(x);
      delete checkout.point;
      save();
      location.hash = "cart";
      break;
    }
    case "fav":
      S.variants ??= {};
      S.variants[i] = [+el.dataset.size, +el.dataset.shape];
      S.fav = S.fav.includes(i) ? S.fav.filter((j) => j !== i) : [...S.fav, i];
      save();
      header();
      if (route === "favorites") render();
      else
        $$('[data-a="fav:' + i + '"]').forEach((n) => {
          let active = S.fav.includes(i);
          n.setAttribute("aria-pressed", active);
          n.setAttribute(
            "aria-label",
            active ? "Убрать из избранного" : "В избранное",
          );
          n.querySelector("svg")?.setAttribute(
            "fill",
            active ? "currentColor" : "none",
          );
        });
      toast(
        S.fav.includes(i) ? "Добавлено в избранное" : "Удалено из избранного",
      );
      break;
    case "moreGoods":
      expanded = true;
      currentPage++;
      draw($("#results"), results());
      remember();
      break;
    case "page":
      expanded = false;
      currentPage = i;
      draw($("#results"), results());
      scrollTo(0, 0);
      remember();
      break;
    case "filter":
      pop(filterPanel(true), "filter-sheet");
      modal.querySelector("h3")?.focus({ preventScroll: true });
      break;
    case "drop":
      expanded = false;
      currentPage = 1;
      delete filters[val];
      remember();
      render();
      break;
    case "clear":
      expanded = false;
      currentPage = 1;
      filters = {};
      remember();
      modal.close();
      render();
      break;
    case "slide":
      slide = i;
      draw($("#gallery"), gallery());
      break;
    case "zoom":
      zoomImages = photos(product.id).map((s) => "images/" + s + ".webp");
      zoom(i);
      break;
    case "light":
      if (route === "reviews" && arg) {
        pop(<FilteredPhoto review={shown[i]} />, "review-modal");
        break;
      }
      zoomImages =
        route === "reviews" && demos.includes(shown[i])
          ? [
              "images/" +
                ["room0", "hero", "bedroom", "room3", "room1", "room2"][
                  demos.indexOf(shown[i])
                ] +
                ".webp",
              ...shown[i].images.slice(1),
            ]
          : shown[i].images;
      zoom(0);
      break;
    case "next":
      zoom(slide + 1);
      break;
    case "prev":
      zoom(slide - 1);
      break;
    case "tab":
      product.tab = i;
      draw($(".purchase"), purchase());
      break;
    case "cert":
      pop(
        <>
          <h2>Сертификат</h2>
          <p>
            Демонстрационная карточка. Сертификат производителя пока не
            загружен.
          </p>
        </>,
      );
      break;
    case "add":
      if (
        S.bag.some(
          (x) =>
            x.id === product.id &&
            x.size === product.size &&
            x.shape === product.shape,
        )
      ) {
        location.hash = "cart";
        break;
      }
      S.bag.push({
        ...product,
        qty: 1,
      });
      delete checkout.point;
      save();
      header();
      draw($(".purchase"), purchase());
      pop(
        <>
          <h2>Ковёр в корзине</h2>
          {line(S.bag.at(-1))}
          {link("cart", "В корзину", "primary")}{" "}
          {link("catalog", "Продолжить покупки", "soft")}
        </>,
      );
      break;
    case "plus":
      if (S.bag[i].qty >= 3) {
        pop(
          <>
            <h2>Доступно 3 штуки</h2>
            <p>Оставьте три ковра или подберите замену.</p>
            {link("catalog", "Подобрать другой ковёр", "primary")}
          </>,
        );
        break;
      }
      S.bag[i].qty++;
      updateBag();
      break;
    case "minus":
      if (S.bag[i].qty > 1) {
        S.bag[i].qty--;
        updateBag();
        break;
      }
    case "pickSize": {
      let select = $(".purchase select[name=size]");
      select.value = i;
      select.dispatchEvent(
        new Event("change", {
          bubbles: true,
        }),
      );
      $(".purchase select[name=size]").focus({
        preventScroll: true,
      });
      break;
    }
    case "chooseSize":
      $(".purchase select").focus({
        preventScroll: true,
      });
      $(".purchase select").scrollIntoView({
        block: "center",
      });
      break;
    case "remove": {
      const [removed] = S.bag.splice(i, 1);
      updateBag();
      clearTimeout(notice);
      const msg = $("#toast");
      draw(
        msg,
        <>
          {goods[removed.id].name} · Ковёр удалён{" "}
          <button type="button">Вернуть</button>
        </>,
      );
      msg.className = "on undo";
      msg.querySelector("button").onclick = () => {
        let current = S.bag.find(
          (x) =>
            x.id === removed.id &&
            x.size === removed.size &&
            x.shape === removed.shape,
        );
        if (current) current.qty = Math.min(3, current.qty + removed.qty);
        else S.bag.splice(i, 0, removed);
        updateBag();
        toast("Ковёр возвращён в корзину");
      };
      notice = setTimeout(() => (msg.className = ""), 7000);
      break;
    }
    case "quote":
      if (demoMode) {
        if (val === "empty") delete c.point;
        setQuote(val);
      }
      break;
    case "method":
      delete c.quote;
      c.method = i;
      render();
      break;
    case "carrier":
      delete c.quote;
      c.carrier = i;
      render();
      break;
    case "point":
      break;
    case "confirmPoint":
      delete c.quote;
      c.point = Number(el.dataset.point);
      c.method = 0;
      location.hash = "checkout";
      break;
    case "courier":
      delete c.quote;
      c.method = 1;
      location.hash = "checkout";
      break;
    case "editOrder":
      if (["pending", "paid"].includes(o.state)) break;
      S.city = o.ship.address.split(",")[0];
      if (checkout.edit !== o.id) {
        checkout = {
          ...o.options,
          ...JSON.parse(sessionStorage.getItem("delivery:" + o.id) || "{}"),
        };
      }
      checkout.edit = o.id;
      S.bag = structuredClone(o.items);
      save();
      location.hash = "checkout";
      break;
    case "paymethod":
      o.method = i;
      save();
      render();
      break;
    case "pay":
    case "status":
      if (o.state === "paid" || (o.state === "pending" && k !== "status"))
        break;
      pop(
        <>
          <h2>{o.state === "pending" ? "Статус платежа" : "Демо-оплата"}</h2>
          <p>Деньги не списываются. Выберите результат для проверки.</p>
          <div className="stack">
            {btn("result:paid", "Успешная оплата", "primary")}
            {btn("result:pending", "Проверяем платёж")}
            {btn("result:failed", "Отказ банка")}
            {btn("result:cancel", "Отмена покупателем")}
            {o.state !== "pending" && btn("result:expired", "Истёк резерв")}
          </div>
        </>,
      );
      break;
    case "result":
      modal.close();
      if (o.state !== "pending" && Date.now() >= o.created + 7200000) {
        render();
        break;
      }
      o.state = val;
      if (val === "expired") o.created -= 7200000;
      if (val === "paid") {
        if (JSON.stringify(o.items) === JSON.stringify(S.bag)) S.bag = [];
        sessionStorage.removeItem("delivery:" + o.id);
        checkout = {};
        location.hash = "success/" + o.id;
      }
      save();
      render();
      if (val !== "paid") {
        $(".error")?.focus();
        ($(".error") || $("#timer") || main).scrollIntoView({
          block: "center",
        });
      }
      break;
    case "split":
      o.split = !o.split;
      save();
      render();
      break;
    case "advance":
      if (o.stage < 6) o.stage++;
      o.updated = Date.now();
      o.issue = "";
      save();
      render();
      break;
    case "scenario":
      pop(
        <>
          <h2>Демо-сценарии</h2>
          <div className="stack">
            {[
              "Доставка задерживается. Уточняем срок.",
              "Уточняем заказ. Согласуем замену или возврат денег.",
              "Заказ отменён. Оформляем возврат.",
              "Заказ отменён. Деньги возвращены.",
              "Получен",
              "Сбросить",
            ].map((v, j) => btn("issue:" + j, v))}
          </div>
        </>,
      );
      break;
    case "issue":
      if (i === 4) o.stage = 6;
      o.issue = i < 4 ? el.textContent : "";
      modal.close();
      save();
      render();
      break;
    case "reviews":
      reviewFilter = ["", "photo", "0", "1", "2", "3", "4"][i];
      render();
      break;
    case "clearReview":
      reviewFilter = "";
      render();
      break;
    case "chooseItem":
      itemIndex = i;
      stars = 0;
      reviewFiles = [];
      render();
      break;
    case "star":
      stars = i;
      $("#score-caption").textContent = i === 4 ? "Хорошо" : "";
      $$(".rate").forEach((z, j) => z.classList.toggle("filled", j < i));
      break;
    case "removePic":
      reviewFiles.splice(i, 1);
      previews();
      break;
    case "demo":
      pop(
        <div className="stack">
          <h2>Проверить сценарии</h2>
          <p>
            Для заказа используйте вымышленные контакты. СМС-код — 1234. На
            оплате можно выбрать ответ банка, в заказе — перейти к следующему
            этапу.
          </p>
          {link("lookup", "Мои демозаказы", "primary")}
          {link("product/3/4/1", "Нет выбранного размера", "soft")}
          {link("search/Лилия", "Пустой поиск", "soft")}
          {Object.entries(extraStates).map(([k, [v]]) => link(k, v, "blue"))}
        </div>,
      );
      break;
    case "reset":
      pop(
        <>
          <h2>Удалить демоданные?</h2>
          <p>
            Корзина, избранное, заказы и отзывы в этом браузере будут очищены.
          </p>
          {btn("wipe", "Очистить", "primary")}
          {btn("close", "Отмена")}
        </>,
      );
      break;
    case "wipe":
      localStorage.removeItem("ghazali:v1");
      location.href = location.pathname;
      break;
    case "code":
      showCode(i);
      break;
  }
});
function showCode(i) {
  pop(
    <>
      <h2>Подтвердите телефон</h2>
      <p>
        {demoMode
          ? "Демонстрационный код — 1234. СМС не отправляется."
          : "Отправили СМС на " +
            ($("#lookup [name=phone]")?.value || "")
              .replace(/\D/g, "")
              .replace(/^\d(\d{3})\d{3}(\d\d)(\d\d)$/, "+7 $1 •••-$2-$3")}
      </p>
      <form className="stack" id="code" data-id={i}>
        {input("code", "Код из СМС", "", "text", {
          placeholder: "—   —   —   —",
          maxLength: 4,
          required: true,
          inputMode: "numeric",
        })}
        <button className="primary">Открыть заказ</button>
        {btn("code:" + i, "Отправить код повторно", "blue")}
        {btn("close", "Изменить телефон", "blue")}
      </form>
    </>,
    "code-modal",
  );
  modal.querySelector("input").focus();
}
function previews() {
  if ($("#previews"))
    draw(
      $("#previews"),
      reviewFiles.map((s, i) =>
        btn(
          "removePic:" + i,
          <>
            <img alt="Фото" width="56" src={s} />
            {icon("close")}
          </>,
        ),
      ),
    );
}
document.addEventListener("input", (e) => {
  let t = e.target,
    v = t.value;
  if (t.form?.id === "checkout" && t.name)
    checkout[t.name] = t.type === "checkbox" ? t.checked : v;
  if (t.form?.id === "lookup") {
    draw($("#lookup-error"), null);
    t.removeAttribute("aria-invalid");
  }
  t.setCustomValidity?.("");
});
document.addEventListener("change", async (e) => {
  let t = e.target;
  if (t.name === "returnFiles") {
    if (t.files.length > 3) {
      t.value = "";
      toast("Выберите до трёх фотографий");
    }
    $("#fileList").textContent = Array.from(t.files, (f) => f.name).join(", ");
  }
  if (t.name === "favOrder") {
    favOrder = t.value;
    render();
    return;
  }
  if (t.name === "sort") {
    sort = t.value;
    remember();
    draw($("#results"), results());
  }
  if (["size", "shape"].includes(t.name) && route === "product") {
    product[t.name] = +t.value;
    history.replaceState(
      null,
      "",
      "#product/" + product.id + "/" + product.size + "/" + product.shape,
    );
    draw($(".purchase"), purchase());
  }
  if (t.name === "floor" && t.form?.id === "checkout") {
    const note = t.form.querySelector(".tick:has([name=lift]) small");
    if (note)
      note.textContent =
        "Курьер занесёт ковёр в квартиру" +
        (t.value ? " на " + t.value + "-м этаже" : "") +
        ".";
  }
  if (
    t.name === "lift" ||
    (t.name === "street" && checkout.quote && !activeQuote())
  ) {
    delete checkout.quote;
    let y = scrollY;
    render();
    window.scrollTo(0, y);
  }
  if (t.name === "photos") {
    let files = [...t.files];
    if (files.length + reviewFiles.length > 5) {
      toast("Можно добавить не более 5 фотографий");
      t.value = "";
      return;
    }
    for (let f of files) {
      try {
        let im = await createImageBitmap(f),
          cv = document.createElement("canvas"),
          s = Math.min(1, 640 / Math.max(im.width, im.height));
        cv.width = im.width * s;
        cv.height = im.height * s;
        cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
        reviewFiles.push(cv.toDataURL("image/jpeg", 0.72));
        im.close();
      } catch {
        toast("Не удалось загрузить фото. Попробуйте ещё раз.");
      }
    }
    t.value = "";
    previews();
  }
});
document.addEventListener("submit", (e) => {
  e.preventDefault();
  let f = e.target,
    d = Object.fromEntries(new FormData(f)),
    o = getOrder();
  function invalid(k, msg) {
    let n = f.elements[k];
    n.setCustomValidity(msg);
    if (f.id === "lookup") {
      n.setAttribute("aria-invalid", "true");
      draw(
        $("#lookup-error"),
        <div
          role="alert"
          className={
            msg === "Заказ не найден" ? "error lookup-warning" : "error"
          }
        >
          {msg === "Заказ не найден" ? (
            <>
              <b>
                {icon("circle-alert")} {msg}
              </b>
              <p>
                Проверьте номер в письме-подтверждении и телефон, который
                указывали при оформлении.
              </p>
              {link("contacts", "Написать нам →", "blue")}
            </>
          ) : (
            msg
          )}
        </div>,
      );
      n.focus();
    } else n.reportValidity();
  }
  if (d.phone && !/^[78]\d{10}$/.test(d.phone.replace(/\D/g, "")))
    return invalid("phone", "Введите номер из 11 цифр с 7 или 8");
  switch (f.id) {
    case "filter-draft":
    case "filters":
      for (let i = 0; i < 3; i++) {
        let l = d["f" + i + 0],
          h = d["f" + i + 1];
        if (l && h && +l > +h)
          return invalid("f" + i + 1, "Верхняя граница меньше нижней");
      }
      if (d.sortFilter !== undefined) {
        sort = d.sortFilter;
        delete d.sortFilter;
      }
      currentPage = 1;
      expanded = false;
      filters = Object.fromEntries(
        Object.entries(d).filter(([, value]) => value !== ""),
      );
      remember();
      modal.close();
      render();
      break;
    case "city":
      delete checkout.quote;
      S.city = d.city.trim();
      delete checkout.point;
      save();
      modal.close();
      render();
      break;
    case "search":
      modal.close();
      location.hash = "search/" + encodeURIComponent(d.q.trim());
      break;
    case "checkout":
      Object.assign(checkout, d, {
        lift: !!f.elements.lift?.checked && checkout.method === 1,
      });
      if (
        shipment().cost &&
        (!activeQuote() || activeQuote().state === "accepted")
      )
        orderStart();
      break;
    case "lookup":
      if (!S.orders.some((z) => z.id === Number(d.number)))
        return invalid("number", "Заказ не найден");
      showCode(+d.number);
      break;
    case "code":
      if (d.code !== "1234") return invalid("code", "Неверный код");
      modal.close();
      location.hash = "tracking/" + f.dataset.id;
      break;
    case "contacts":
      location.hash = "contacts-sent";
      break;
    case "return":
      location.hash = "return-request-sent";
      break;
    case "review":
      if (!stars) return toast("Выберите оценку");
      S.reviews.unshift({
        ...o.items[itemIndex],
        item: itemIndex,
        order: o.id,
        stars,
        room: goods[o.items[itemIndex].id].rooms[0],
        author: !d.author ? "Покупатель" : d.author,
        text: d.text,
        images: d.publicPhoto ? reviewFiles : [],
      });
      try {
        save();
      } catch {
        S.reviews.shift();
        return toast("Мало места в браузере. Попробуйте без фото.");
      }
      location.hash = "review-sent/" + o.id;
      break;
  }
});
navigate();
let touchStart;
document.addEventListener(
  "touchstart",
  (e) => {
    if (e.target.closest(".zoom,.cover")) touchStart = e.changedTouches[0];
  },
  {
    passive: true,
  },
);
document.addEventListener(
  "touchend",
  (e) => {
    if (!touchStart) return;
    let a = touchStart;
    touchStart = null;
    let t = e.changedTouches[0],
      dx = t.clientX - a.clientX;
    if (Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(t.clientY - a.clientY))
      return;
    let delta = dx < 0 ? 1 : -1;
    if (modal.open && modal.classList.contains("zoom")) zoom(slide + delta);
    else if (route === "product") {
      let length = photos(product.id).length;
      slide = (slide + delta + length) % length;
      draw($("#gallery"), gallery());
    }
  },
  {
    passive: true,
  },
);
window.addEventListener(
  "scroll",
  () => {
    let pane = document.querySelector(".product-info");
    if (pane)
      pane.classList.toggle(
        "scrolled",
        pane.querySelector(".dimensions").getBoundingClientRect().bottom < 0,
      );
  },
  {
    passive: true,
  },
);
matchMedia("(max-width:640px)").addEventListener("change", () => {
  if ($("#results")) draw($("#results"), results());
});
function MenuPanel() {
  const entry = (path, title, symbol) => (
    <Kit.NavLink key={path} href={"#" + path}>
      {symbol && icon(symbol)}
      {title}
      {icon("chevron-right")}
    </Kit.NavLink>
  );
  return (
    <div className="mobile-nav">
      {btn("search", <>{icon("search")}Поиск по коврам</>, "open-search")}
      <div className="row">
        {icon("pin")}Ваш город: {S.city}
        {btn("city", "Изменить", "blue")}
      </div>
      <h2>Каталог</h2>
      {rooms.map((r, i) => entry("catalog/" + i, r))}
      {entry("catalog", "Все ковры")}
      <small>ПО РАЗМЕРУ</small>
      <div className="flex">
        {sizes.slice(1).map((size) => link("search/" + size, size, "ui-chip"))}
      </div>
      {link("article/0", <>Как выбрать размер {icon("arrow-right")}</>, "blue")}
      <small>ПО СТИЛЮ</small>
      <div className="flex">
        {styles.map((style) => link("search/" + style, style, "ui-chip"))}
      </div>
      <hr />
      {entry("favorites", "Избранное", "heart")}
      {entry("lookup", "Отследить заказ", "package")}
      {entry("articles", "Статьи")}
      {entry("delivery", "Доставка и оплата")}
      {entry("returns", "Обмен и возврат")}
      {entry("faq", "Вопросы и ответы")}
      {entry("about", "О компании")}
      {entry("contacts", "Контакты")}
      <Kit.Note>
        <b className="blue">+7 (495) 120-45-67</b>
        <small>Будни, 9:00–21:00 МСК · hello@ghazali.ru</small>
      </Kit.Note>
    </div>
  );
}
function SearchPanel() {
  const [q, setQ] = React.useState(""),
    field = React.useRef(null);
  const term = q
    .trim()
    .toLowerCase()
    .replace(/ков[её]р/g, "")
    .trim();
  const dims = sizes.filter(
    (s) => term && s.startsWith(term.replace(/\s/g, "").replace(/[xх]/g, "×")),
  );
  const matched = goods.filter(
    (g) =>
      !term ||
      dims.length ||
      [
        g.name,
        styles[g.style],
        ...g.rooms.map((i) => rooms[i]),
        String(128472 + g.id),
      ].some((t) => t.toLowerCase().includes(term)),
  );
  const hints = (dims.length ? dims : sizes.slice(1)).map(
    (x) => "ковёр " + x.replace("×", " × "),
  );
  const proposals =
    term && !dims.length
      ? matched.map((g) => g.name)
      : [
          ...hints,
          ...hints
            .slice(0, 2)
            .map((v, i) => v + (i ? " в спальню" : " в гостиную")),
        ].slice(0, 4);
  const href = (v) => "#search/" + encodeURIComponent(v);
  return (
    <>
      <form id="search" className="search-bar">
        <div>
          {icon("search")}
          <input
            ref={field}
            required
            name="q"
            aria-label="Поиск по коврам"
            placeholder="Поиск по коврам"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          {q && (
            <Kit.IconButton
              icon="close"
              size="sm"
              label="Очистить запрос"
              onClick={() => {
                setQ("");
                field.current.focus();
              }}
            />
          )}
        </div>
        {btn("close", "Закрыть", "blue")}
      </form>
      <div className="suggestions">
        <div>
          <small>ЗАПРОСЫ</small>
          {proposals.map((t) => (
            <a key={t} href={href(t)}>
              {icon("search")}
              {t}
            </a>
          ))}
          {!proposals.length && <p>Проверьте название или размер.</p>}
        </div>
        <div>
          <small>РАЗДЕЛЫ</small>
          {dims.length
            ? dims.map((t) => (
                <a key={t} href={href(t)}>
                  Ковры {t.replace("×", " × ")}{" "}
                  {t === "200×300" ? "· 64" : t === "200×400" ? "· 48" : ""}
                </a>
              ))
            : rooms.slice(0, 4).map((r, i) => link("catalog/" + i, r))}
        </div>
        <div>
          <small>КОВРЫ</small>
          <div className="preview-products">
            {(term === "200"
              ? [goods[3], goods[2], goods[0]]
              : matched.slice(0, 3)
            ).map((g) => {
              const i = dims.length ? sizes.indexOf(dims[0]) : g.base;
              return (
                <a key={g.id} href={"#product/" + g.id + "/" + i}>
                  {pic("rug" + g.id, g.name)}
                  {g.name}
                  <small>{sizes[i]} см</small>
                  <b>{money(price(g.id, i))}</b>
                </a>
              );
            })}
          </div>
          <button form="search" className="blue" type="submit">
            {term === "200"
              ? "Показать все 112 ковров"
              : "Показать все результаты"}{" "}
            {icon("arrow-right")}
          </button>
        </div>
      </div>
    </>
  );
}
