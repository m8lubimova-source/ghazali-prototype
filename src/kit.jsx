import React, { useState, useRef, useEffect } from "react";
import {
  CreditCard,
  Undo,
  Shield,
  FileText,
  MessageCircle,
  List,
  Heart,
  Search,
  ShoppingCart,
  Menu,
  MapPin as Pin,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Plus,
  Minus,
  Check,
  X,
  Truck,
  Phone,
  Mail,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  SlidersHorizontal,
  Star,
  ImagePlus,
  Trash2,
  Share2,
  Copy,
  Package,
  HeartOff,
  SearchX,
  ShoppingBag,
  CloudOff,
  Construction,
  CircleCheck,
  FileQuestion,
  PackageSearch,
  LocateFixed,
  Camera,
  MapPinned,
  Maximize2,
  Info,
  TriangleAlert,
  LoaderCircle,
  Clock,
  CheckCircle2,
} from "lucide-react";
const icons = {
  clear: X,
  card: CreditCard,
  undo: Undo,
  shield: Shield,
  file: FileText,
  chat: MessageCircle,
  list: List,
  maximize: Maximize2,
  heart: Heart,
  search: Search,
  cart: ShoppingCart,
  menu: Menu,
  pin: Pin,
  location: LocateFixed,
  "map-pin": Pin,
  "chevron-down": ChevronDown,
  "chevron-down-nav": ChevronDown,
  "chevron-small": ChevronDown,
  "chevron-down-sm": ChevronDown,
  "chevron-right": ChevronRight,
  "chevron-left": ChevronLeft,
  plus: Plus,
  minus: Minus,
  check: Check,
  close: X,
  "close-sm": X,
  truck: Truck,
  phone: Phone,
  mail: Mail,
  "arrow-right": ArrowRight,
  "arrow-left": ArrowLeft,
  "arrow-up-right": ArrowUpRight,
  filter: SlidersHorizontal,
  star: Star,
  upload: ImagePlus,
  trash: Trash2,
  share: Share2,
  copy: Copy,
  package: Package,
  "empty-favorites": HeartOff,
  "empty-search": SearchX,
  "empty-cart": ShoppingBag,
  "load-error": CloudOff,
  maintenance: Construction,
  success: CircleCheck,
  "not-found": FileQuestion,
  "order-lookup": PackageSearch,
  camera: Camera,
  map: MapPinned,
  zoom: Maximize2,
  info: Info,
  alert: TriangleAlert,
  loader: LoaderCircle,
  clock: Clock,
  done: CheckCircle2,
};
export function Icon({ name, size = 20, filled = false, ...props }) {
  const Glyph = icons[name];
  return Glyph ? (
    <Glyph
      aria-hidden
      size={size}
      strokeWidth={1.75}
      fill={filled ? "currentColor" : "none"}
      {...props}
    />
  ) : null;
}
const cx = (...s) => s.filter(Boolean).join(" ");
export function Logo({ variant = "full" }) {
  return (
    <a className="brand" href="#" aria-label="Ghazali">
      <img src="images/icons/logo.svg" alt="" />
      {variant === "full" && "Ghazali"}
    </a>
  );
}
export function Button({
  variant = "primary",
  size = "lg",
  state,
  iconLeft,
  iconRight,
  fullWidth,
  className,
  children,
  href,
  disabled,
  ...props
}) {
  let Tag = href ? "a" : "button";
  let off = disabled || state === "disabled" || state === "loading";
  return (
    <Tag
      type={href ? undefined : "button"}
      href={off ? undefined : href}
      disabled={off || undefined}
      aria-busy={state === "loading" || undefined}
      className={cx(
        variant === "primary" ? "primary" : "soft",
        "ui-" + size,
        fullWidth && "wide",
        className,
      )}
      {...props}
    >
      {(state === "loading" || iconLeft) && (
        <Icon name={state === "loading" ? "loader" : iconLeft} />
      )}
      {children}
      {iconRight && <Icon name={iconRight} />}
    </Tag>
  );
}
export function LinkButton({ href, icon, children, ...p }) {
  let Tag = href ? "a" : "button";
  return (
    <Tag
      className="blue ui-link"
      href={href}
      type={href ? undefined : "button"}
      {...p}
    >
      {icon === "left" && <Icon name="arrow-left" />}
      {children}
      {icon === "right" && <Icon name="arrow-right" />}
    </Tag>
  );
}
export function OverlayButton({ icon, count, ...p }) {
  return (
    <button type="button" className="ui-overlay" {...p}>
      <Icon name={icon} />
      {count}
    </button>
  );
}
export function CartBadge({ count }) {
  return count > 0 ? <sup>{count > 99 ? "99+" : count}</sup> : null;
}
export function IconButton({
  variant = "ghost",
  icon,
  size = "md",
  active,
  count,
  className,
  label,
  ...p
}) {
  return (
    <button
      type="button"
      className={cx("ico", "icon-" + variant, "ui-" + size, className)}
      aria-label={label}
      aria-pressed={active}
      {...p}
    >
      <Icon
        name={icon}
        size={size === "sm" ? 16 : 24}
        filled={active && icon === "heart"}
      />
      <CartBadge count={count} />
    </button>
  );
}
function Field({ label, error, hint, children }) {
  return (
    <label>
      {label}
      {children}
      {error ? (
        <small className="error">{error}</small>
      ) : (
        hint && <small>{hint}</small>
      )}
    </label>
  );
}
export function TextField({ label, error, hint, ...p }) {
  return (
    <Field {...{ label, error, hint }}>
      <input aria-invalid={!!error} {...p} />
    </Field>
  );
}
export function Textarea({ label, error, hint, ...p }) {
  return (
    <Field {...{ label, error, hint }}>
      <textarea aria-invalid={!!error} {...p} />
    </Field>
  );
}
export function SelectOption({ children, selected, ...p }) {
  return (
    <button type="button" role="option" aria-selected={selected} {...p}>
      {children}
      {selected && <Icon name="check" />}
    </button>
  );
}
export function SelectMenu({ options, value, onChange }) {
  return (
    <div role="listbox" className="ui-options">
      {options.map((v, i) => (
        <SelectOption
          key={i}
          selected={i === value}
          onClick={() => onChange(i)}
        >
          {v}
        </SelectOption>
      ))}
    </div>
  );
}
export function Select({ options, placeholder, label, error, ...p }) {
  let field = (
    <select aria-invalid={!!error} {...p}>
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((v, i) => (
        <option key={i} value={v.value ?? i} disabled={v.disabled}>
          {v.label ?? v}
        </option>
      ))}
    </select>
  );
  return label ? <Field {...{ label, error }}>{field}</Field> : field;
}
export function SearchField({ onClear, ...p }) {
  return (
    <div className="ui-search">
      <Icon name="search" />
      <input type="search" {...p} />
      {onClear && (
        <IconButton label="Очистить" icon="close" onClick={onClear} />
      )}
    </div>
  );
}
export function AddPhotoButton(p) {
  return (
    <label className="ui-upload">
      <Icon name="upload" />
      Добавить фото
      <input type="file" accept="image/*" multiple {...p} />
    </label>
  );
}
export function PhotoThumbnail({ src, onRemove }) {
  return (
    <button
      type="button"
      className="ui-photo"
      aria-label="Удалить фото"
      onClick={onRemove}
    >
      <img src={src} alt="" />
      <Icon name="close" />
    </button>
  );
}
export function PhotoUpload({ maxFiles = 5, maxSizeMb = 10, onChange, ...p }) {
  let [error, setError] = useState("");
  return (
    <div>
      <AddPhotoButton
        {...p}
        onChange={(e) => {
          let files = Array.from(e.target.files);
          let issue =
            files.length > maxFiles ||
            files.some((f) => f.size > maxSizeMb * 1048576);
          setError(
            issue ? "До " + maxFiles + " фото по " + maxSizeMb + " МБ" : "",
          );
          if (!issue) onChange?.(files);
        }}
      />
      {error && <Alert>{error}</Alert>}
    </div>
  );
}
export function RatingStars({ value, count, size = "md" }) {
  return (
    <span className="stars" aria-label={value + " из 5"}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Icon
          key={i}
          name="star"
          size={size === "sm" ? 16 : 20}
          filled={i <= value}
        />
      ))}
      {count}
    </span>
  );
}
export function RatingInput({ value, onChange }) {
  let [hover, set] = useState(0);
  return (
    <div id="stars" onMouseLeave={() => set(0)}>
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          type="button"
          key={i}
          className="rate"
          aria-label={"Оценка " + i + " из 5"}
          data-a={"star:" + i}
          onMouseEnter={() => set(i)}
          onClick={() => onChange?.(i)}
        >
          <Icon name="star" size={32} filled={i <= (hover || value)} />
        </button>
      ))}
    </div>
  );
}
export function Checkbox({ label, count, ...p }) {
  return (
    <label className="tick">
      <input type="checkbox" {...p} />
      {label}
      {count != null && <small>({count})</small>}
    </label>
  );
}
export function Radio({ label, ...p }) {
  return (
    <label className="tick">
      <input type="radio" {...p} />
      {label}
    </label>
  );
}
export function OptionCard({ state, indicator = "radio", children, ...p }) {
  return (
    <button
      type="button"
      className={cx("choice", state === "selected" && "chosen")}
      aria-pressed={state === "selected"}
      disabled={state === "disabled"}
      {...p}
    >
      {children}
      {indicator === "check" && state === "selected" && <Icon name="check" />}
    </button>
  );
}
export function Chip({
  variant = "filter",
  selected,
  children,
  onRemove,
  ...p
}) {
  return (
    <button
      type="button"
      className={"ui-chip chip-" + variant}
      aria-pressed={selected}
      onClick={onRemove}
      {...p}
    >
      {children}
      {onRemove && <Icon name="close" size={16} />}
    </button>
  );
}
export function NavLink({ hasMenu, children, ...p }) {
  return (
    <a {...p}>
      {children}
      {hasMenu && <Icon name="chevron-down" size={16} />}
    </a>
  );
}
export function CitySelector({ children, ...p }) {
  return (
    <button type="button" className="city" data-a="city" {...p}>
      <Icon name="pin" size={18} />
      {children}
      <Icon name="chevron-down" size={16} />
    </button>
  );
}
export function Breadcrumbs({ items }) {
  return (
    <div className="crumbs">
      {items.map(({ href, title }, i) => (
        <React.Fragment key={i}>
          {i > 0 && " / "}
          {href ? <a href={href}>{title}</a> : title}
        </React.Fragment>
      ))}
    </div>
  );
}
export function FooterLink(p) {
  return <a {...p} />;
}
export function Tabs({ items, value, onChange }) {
  return (
    <div className="tabs">
      {items.map((s, i) => (
        <button
          type="button"
          data-a={"tab:" + i}
          key={i}
          className={value === i ? "active" : ""}
          aria-pressed={i === value}
          onClick={() => onChange?.(i)}
        >
          {s}
        </button>
      ))}
    </div>
  );
}
export function Pagination({ page, pageCount, onChange }) {
  const start = Math.min(Math.max(1, page - 1), Math.max(1, pageCount - 2));
  const pages = Array.from({ length: pageCount }, (_, i) => i + 1).filter(
    (n) => n === 1 || n === pageCount || (n >= start && n < start + 3),
  );
  return (
    <div className="ui-pages">
      {pages.map((n, i) => (
        <React.Fragment key={n}>
          {n - pages[i - 1] > 1 && <span>...</span>}
          <button
            type="button"
            aria-current={page === n ? "page" : undefined}
            onClick={() => onChange?.(n)}
            data-a={"page:" + n}
          >
            {n}
          </button>
        </React.Fragment>
      ))}
    </div>
  );
}
export function CheckoutSteps({ step }) {
  let first = step === "delivery";
  return (
    <div className="steps">
      <strong>{first ? 1 : <Icon name="check" />}</strong>
      <a href="#checkout">Доставка</a>
      <i />
      <strong className={first ? "dim" : ""}>2</strong>Оплата
    </div>
  );
}
const statusLabels = {
  accepted: "Принят",
  packed: "Собран",
  shipped: "В пути",
  delivered: "Получен",
  delayed: "Задерживается",
};
export function OrderTimeline({
  status,
  items = Object.values(statusLabels).slice(0, 4),
}) {
  let index =
    typeof status === "number"
      ? status
      : Object.keys(statusLabels).indexOf(status);
  return (
    <ol className="timeline">
      {items.map((s, i) => (
        <li className={i <= index ? "done" : ""} key={s}>
          {s}
        </li>
      ))}
    </ol>
  );
}
export function Tag({ tone = "neutral", children }) {
  return <small className={"tag " + tone}>{children}</small>;
}
export function OrderStatus({ status }) {
  return (
    <Tag tone={status === "delivered" ? "success" : "neutral"}>
      {statusLabels[status]}
    </Tag>
  );
}
export function ProductCard({ product: p, favorite, onFavorite, canAdd }) {
  return (
    <article className="card">
      <a className="crop" href={p.href}>
        <img src={p.image} alt={p.title} loading="lazy" />
      </a>
      <IconButton
        icon="heart"
        variant="overlay"
        className="heart"
        active={favorite}
        label={favorite ? "Убрать из избранного" : "В избранное"}
        data-a={"fav:" + p.id}
        data-size={p.sizeIndex}
        data-shape={p.shape}
        onClick={onFavorite}
      />
      <div>
        <strong>{p.price}</strong>
        <a href={p.href}>{p.title}</a>
        <Tag>{p.size}</Tag>
        {canAdd ? (
          <Button variant="secondary" data-a={"toCart:" + p.id} size="sm">
            В корзину
          </Button>
        ) : (
          <Button variant="secondary" size="sm" href={p.href}>
            Подробнее
          </Button>
        )}
      </div>
    </article>
  );
}
export function QuantityStepper({ value, min = 1, max = 99, index, onChange }) {
  return (
    <span className="ui-stepper">
      <IconButton
        label="Уменьшить количество"
        icon="minus"
        disabled={value <= min}
        data-a={"minus:" + index}
        onClick={() => onChange?.(value - 1)}
      />
      {value}
      <IconButton
        label="Увеличить количество"
        icon="plus"
        disabled={value >= max}
        data-a={"plus:" + index}
        onClick={() => onChange?.(value + 1)}
      />
    </span>
  );
}
export function MapPin({ state, children, ...p }) {
  return (
    <button className={cx("pin", state === "selected" && "active")} {...p}>
      <Icon name="map-pin" />
      {children}
    </button>
  );
}
export function Thumbnail({ selected, src, alt, ...p }) {
  return (
    <button
      type="button"
      className={selected ? "chosen" : ""}
      aria-pressed={selected}
      {...p}
    >
      <img src={src} alt={alt} />
    </button>
  );
}
export function ReviewCard({
  rating,
  author,
  date,
  text,
  photos = [],
  index,
  children,
}) {
  return (
    <article className="card">
      {photos.length > 0 && (
        <button type="button" data-a={"light:" + index} className="crop">
          <img src={photos[0]} alt="Фото покупателя" />
        </button>
      )}
      <div>
        <div className="row">
          <RatingStars value={rating} size="sm" />
          <small>{date}</small>
        </div>
        <p>{text}</p>
        <b>{author}</b>
        {children}
      </div>
    </article>
  );
}
export function FaqItem({ title, open, children }) {
  return (
    <details open={open}>
      <summary>{title}</summary>
      <div>{children}</div>
    </details>
  );
}
export function Alert({ children }) {
  return (
    <div className="error" role="alert">
      {children}
    </div>
  );
}
export function Note({ variant, children }) {
  return <div className={cx("ui-note", variant)}>{children}</div>;
}
export function SpecsList({ rows }) {
  return rows.map(([k, v]) => (
    <div key={k} className="row">
      <span>{k}</span>
      <strong>{v}</strong>
    </div>
  ));
}
export function OrderSummary({ items, total, cta }) {
  return (
    <section className="panel summary">
      <h3>Ваш заказ</h3>
      <SpecsList rows={[...items, ["Итого", total]]} />
      {cta}
    </section>
  );
}
export function StatusIllustration({ variant, size = "lg" }) {
  return (
    <span className={"ui-status " + variant}>
      <Icon name={variant} size={size === "lg" ? 48 : 32} />
    </span>
  );
}
export function StatusMessage({
  variant,
  title,
  description,
  action,
  children,
}) {
  return (
    <section className="center ui-message">
      <StatusIllustration variant={variant} />
      <h1>{title}</h1>
      <p>{description}</p>
      {action ?? children}
    </section>
  );
}
export function Modal({ open, title, onClose, children, className }) {
  let ref = useRef(null);
  useEffect(() => {
    if (open) ref.current.showModal();
    else ref.current.close();
  }, [open]);
  return (
    <dialog className={className} ref={ref} onClose={onClose}>
      <IconButton
        icon="close"
        className="close"
        label="Закрыть"
        onClick={() => ref.current.close()}
      />
      <h2>{title}</h2>
      {children}
    </dialog>
  );
}
export function BottomSheet(p) {
  return <Modal {...p} className="ui-sheet" />;
}

export function SizeSelect({ sizes, prices, index }) {
  const menu = useRef(null),
    trigger = useRef(null);
  function open(e) {
    e?.preventDefault();
    let list = menu.current;
    if (list.matches(":popover-open")) {
      list.hidePopover();
      return;
    }
    let box = trigger.current.closest(".two").getBoundingClientRect();
    list.style.setProperty("--x", box.left + "px");
    list.style.setProperty(
      "--y",
      (innerHeight - box.bottom < 240
        ? Math.max(8, box.top - 394)
        : box.bottom + 6) + "px",
    );
    list.style.setProperty("--w", box.width + "px");
    list.showPopover();
    list.querySelector("[aria-selected=true]")?.focus({ preventScroll: true });
  }
  function keys(e) {
    if (e.key === "Escape") trigger.current.focus({ preventScroll: true });
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    let buttons = [...menu.current.querySelectorAll("button")],
      i = buttons.indexOf(document.activeElement);
    buttons[
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? buttons.length - 1
          : (i + (e.key === "ArrowDown" ? 1 : -1) + buttons.length) %
            buttons.length
    ].focus();
  }
  return (
    <div className="size-select">
      <span>Размер</span>
      <select
        ref={trigger}
        name="size"
        aria-label="Размер"
        defaultValue={index}
        data-a="open-size"
        onMouseDown={(e) => {
          if (menu.current?.showPopover) e.preventDefault();
        }}
        onClick={(e) => {
          if (menu.current?.showPopover) open(e);
        }}
        onKeyDown={(e) => {
          if (["Enter", " "].includes(e.key) && menu.current?.showPopover)
            open(e);
        }}
      >
        {sizes.map((v, i) => (
          <option key={i} value={i}>
            {v} см
          </option>
        ))}
      </select>
      <div popover="auto" ref={menu} className="size-list" onKeyDown={keys}>
        <div role="listbox" aria-label="Размер ковра">
          {sizes.map((v, i) => (
            <button
              type="button"
              role="option"
              aria-selected={i === index}
              key={i}
              data-a={"pickSize:" + i}
            >
              <Icon name="check" size={18} />
              <span>
                {v} см
                <small>
                  {
                    [
                      "Для прихожей",
                      "Под журнальный столик",
                      "Передние ножки дивана на ковре",
                      "Вся мебель на ковре",
                      "Для просторной комнаты",
                    ][i]
                  }
                </small>
              </span>
              <b>{prices[i]}</b>
            </button>
          ))}
        </div>
        <a
          href="#article/0"
          className="blue"
          onClick={() => menu.current.hidePopover()}
        >
          Как выбрать размер <Icon name="arrow-right" size={16} />
        </a>
      </div>
    </div>
  );
}
