import { Dropdown } from "./Dropdown";
export { Dropdown };
import React, { useState, useRef, useEffect } from "react";
import {
  RotateCw,
  Funnel,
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
  CircleAlert,
  TriangleAlert,
  LoaderCircle,
  Clock,
  CheckCircle2,
} from "lucide-react";
const icons = {
  reset: RotateCw,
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
  filter: Funnel,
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
  "circle-alert": CircleAlert,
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
      <svg
        className="brand-mark"
        aria-hidden="true"
        viewBox="0 0 44.4905 44"
        fill="currentColor"
      >
        <path d="M22.2464 34.9932C22.3275 35.0598 22.615 35.625 22.7024 35.7637C23.6672 37.2991 25.3713 38.8321 27.0706 39.4932C24.977 40.4742 23.3375 41.9297 22.2649 44C22.2437 43.9785 21.9268 43.4101 21.8831 43.3379C21.028 41.9217 19.7308 40.7231 18.2854 39.9248C18.0676 39.8045 17.6443 39.5789 17.4192 39.5215C19.3061 38.7089 21.3941 36.88 22.2464 34.9932ZM13.5882 22.9873C14.7244 23.0109 15.8427 23.2754 16.8694 23.7627C18.6757 24.6207 20.1461 26.2828 20.8079 28.1689C21.4362 30.0126 21.3174 32.0291 20.4768 33.7861C19.723 35.3645 18.4491 36.6358 16.8694 37.3867C16.3446 37.6374 15.781 37.8253 15.2317 38.0166L15.2307 39.6055C14.305 39.5699 13.2304 39.5969 12.2952 39.6006L12.303 35.9287C13.0029 35.7387 13.6956 35.4561 14.3841 35.2383C15.9666 34.7378 17.1544 33.9416 17.8841 32.4014C18.1406 31.8791 18.2712 31.1898 18.2786 30.6133C18.296 29.3875 17.821 28.206 16.9602 27.333C15.3171 25.6622 12.7927 25.3752 10.8294 26.6494C10.2799 27.0058 9.90351 27.3921 9.44169 27.8477C9.02932 28.2539 8.61885 28.663 8.21122 29.0742L4.27762 33.002L4.27665 28.9385C5.59079 27.5937 6.99052 26.267 8.33622 24.9502C9.51888 23.7927 11.3277 23.1321 12.9651 23.0059C13.0772 22.9887 13.4711 22.9853 13.5882 22.9873ZM31.0169 27.7617C31.5858 27.7607 32.1435 27.9223 32.6233 28.2275C33.0671 28.5143 33.5151 28.9846 33.8968 29.3613L35.3382 30.79C36.9821 32.3962 38.6126 34.0165 40.2288 35.6504C40.1952 36.0719 40.2139 36.5962 40.2132 37.0303L40.2112 39.6006C39.4027 39.5726 38.4572 39.5957 37.6409 39.5967L34.0735 39.6025L34.0716 34.5781C33.3128 34.3128 32.5511 34.0556 31.7874 33.8057C31.0085 33.5447 29.8203 33.2221 29.2044 32.7197C28.6127 32.2432 28.2359 31.5497 28.1565 30.7939C28.0075 29.2204 29.2847 27.9043 30.8167 27.7695C30.8834 27.7636 30.9502 27.7615 31.0169 27.7617ZM13.2581 27.7695C13.7766 27.7153 14.3471 27.859 14.8089 28.1025C16.7426 29.1216 16.8861 31.6014 15.1067 32.8574C14.6909 33.1508 14.0767 33.3592 13.5813 33.5117C12.5195 33.839 11.4564 34.2646 10.3929 34.5781L10.4007 39.6006C9.43439 39.5805 8.38409 39.5967 7.41239 39.5957L4.27567 39.6006C4.26853 38.2803 4.29292 36.9436 4.26493 35.625L9.20145 30.7275L10.6487 29.2969C11.4783 28.4851 12.034 27.8685 13.2581 27.7695ZM30.9759 22.9824C32.6957 23.0237 34.3689 23.5209 35.7327 24.5986C36.3829 25.1125 37.0895 25.8533 37.6829 26.4473L40.2122 28.9502C40.1894 30.2412 40.1921 31.7171 40.2102 33.0098L36.4544 29.2568L35.1927 28.0029C34.6429 27.4591 34.122 26.9036 33.4456 26.5117C32.3293 25.8581 30.9957 25.685 29.7493 26.0313C28.5074 26.375 27.4493 27.1917 26.803 28.3066C26.1651 29.4241 26.0961 30.6942 26.428 31.9189C26.5157 32.1856 26.6231 32.4461 26.7503 32.6963C27.5657 34.2658 28.8689 34.8156 30.4231 35.3457C31.013 35.5483 31.6057 35.7433 32.2005 35.9307C32.1801 37.1298 32.1882 38.3978 32.1966 39.5996L29.2542 39.5967L29.261 37.9941C27.9915 37.6759 26.6603 36.9863 25.7044 36.0947C24.2398 34.7327 23.3784 32.8434 23.3089 30.8447C23.1711 26.6971 26.4512 23.2542 30.5618 22.999C30.6995 22.9907 30.8382 22.9868 30.9759 22.9824ZM40.0608 17.2139C40.0946 17.2448 40.0869 17.231 40.1048 17.2725C40.9001 19.1185 42.708 21.0632 44.4905 21.998C44.3297 22.0609 44.1332 22.1782 43.9817 22.2744C42.4498 23.2495 41.1383 24.6215 40.3147 26.2461C40.2683 26.3372 40.1552 26.626 40.0921 26.6709L40.0589 26.6191C39.898 26.2474 39.6319 25.7905 39.4114 25.4482C38.4616 23.9546 37.1176 22.7523 35.5276 21.9746C37.2486 21.2126 39.361 18.9565 40.0608 17.2139ZM4.38798 17.1924C4.41028 17.2131 4.40742 17.206 4.41923 17.2324C5.25109 19.0946 7.10106 21.0792 8.96317 21.9609C7.14956 22.7525 5.29667 24.7264 4.45438 26.5039C4.41484 26.5881 4.42327 26.6083 4.3577 26.6455C4.28365 26.5942 4.2268 26.3858 4.18094 26.2861C4.0623 26.0289 3.9329 25.7869 3.78446 25.5459C2.86475 24.0419 1.55762 22.8124 0.000280002 21.9863C1.84622 20.914 3.57167 19.1893 4.38798 17.1924ZM22.2561 17.6826C23.2678 19.5064 24.6937 21.047 26.5852 21.9766C26.0207 22.2025 25.2836 22.6946 24.805 23.0771C23.9152 23.7878 23.1259 24.7022 22.5462 25.6807C22.4758 25.7996 22.3341 26.131 22.2434 26.2012C22.2042 26.1106 22.1604 26.009 22.1126 25.9238C21.2451 24.3784 19.9789 23.0886 18.4222 22.2354C18.2418 22.1364 18.0755 22.0418 17.8763 21.9824C18.1425 21.8934 18.6349 21.587 18.8753 21.4248C20.2911 20.4724 21.4518 19.1875 22.2561 17.6826ZM12.2913 4.2832C13.2607 4.29796 14.2609 4.2845 15.2327 4.28418L15.2259 5.93652C16.6983 6.4661 17.7716 6.87134 18.9349 7.99902C20.3692 9.38965 21.1852 11.1896 21.2093 13.1973C21.236 15.2243 20.4446 17.177 19.0149 18.6143C17.5623 20.0974 15.5782 20.9408 13.5022 20.957C11.8693 20.9682 10.0121 20.3958 8.74051 19.3633C8.21919 18.9399 7.63564 18.3421 7.15262 17.8652L5.08915 15.835C4.81359 15.5609 4.55531 15.3057 4.26688 15.0459C4.3018 14.4801 4.27749 13.6765 4.27567 13.0996C4.27349 12.3977 4.29445 11.585 4.25516 10.8975C4.48466 11.1722 4.95971 11.6233 5.22196 11.8818L6.99833 13.627L9.1243 15.7334C9.54609 16.149 10.0841 16.7043 10.5452 17.0674C10.9644 17.3975 11.4367 17.6538 11.9417 17.8262C13.1344 18.2271 14.4382 18.1347 15.5618 17.5684C16.7153 16.9859 17.6385 15.9658 18.0442 14.7324C18.4252 13.5857 18.3304 12.3338 17.7806 11.2578C16.9567 9.64649 15.6598 9.15655 14.0804 8.64258L12.2981 8.05664L12.2972 5.85352C12.2984 5.33971 12.3114 4.79447 12.2913 4.2832ZM32.2015 4.2832C32.1693 5.50562 32.1919 6.82969 32.1917 8.05859C31.7099 8.20514 31.2008 8.38282 30.719 8.53809C29.5523 8.91069 28.4821 9.20921 27.5813 10.0947C25.7307 11.914 25.8003 14.8154 27.6341 16.6367C28.5484 17.5606 29.7963 18.0767 31.096 18.0693C31.9504 18.0664 32.7877 17.8271 33.514 17.377C34.0579 17.0406 34.5875 16.4975 35.0462 16.0449L36.3138 14.791C37.6193 13.5117 38.9165 12.2239 40.2044 10.9268L40.2093 13.8916C40.2063 14.2756 40.2083 14.6599 40.2132 15.0439C39.2558 15.9294 38.3226 16.9013 37.3811 17.8076C36.7788 18.3876 36.136 19.0799 35.4612 19.5664C34.8764 19.9914 34.228 20.3214 33.5403 20.5439C31.5565 21.2134 29.3863 21.0573 27.5188 20.1104C23.844 18.2425 22.1679 13.7354 24.0989 9.98242C25.2152 7.81271 26.9883 6.67598 29.26 5.94629C29.2669 5.39207 29.2652 4.83732 29.2532 4.2832C30.2326 4.2928 31.2213 4.28497 32.2015 4.2832ZM10.3997 9.43262C11.4441 9.76183 12.4825 10.13 13.5266 10.4619C13.9222 10.5877 14.3823 10.7312 14.7542 10.9082C15.0111 11.03 15.2479 11.1904 15.4563 11.3838C16.4647 12.3051 16.6562 13.72 15.8636 14.8604C15.7433 15.0333 15.6153 15.1698 15.471 15.3232C14.9375 15.8607 14.2136 16.1665 13.4563 16.1738C12.8732 16.1767 12.3022 16.0057 11.8167 15.6826C11.4573 15.4438 11.043 15.0117 10.7278 14.7002L9.39481 13.3818L4.27274 8.3125C4.28539 7.83115 4.27423 7.30145 4.27469 6.81641C4.27774 5.9714 4.27395 5.12618 4.26298 4.28125C5.78191 4.31374 7.32033 4.26241 8.8411 4.28418C9.35471 4.29152 9.88819 4.28737 10.4007 4.27148L10.3997 9.43262ZM40.2161 4.27734C40.1859 4.84976 40.2137 5.68341 40.2132 6.27344C40.2127 6.85055 40.1881 7.72947 40.2268 8.29102C39.9725 8.56503 39.6337 8.882 39.3626 9.15039L37.763 10.7432L35.4427 13.04C34.7399 13.7392 34.0156 14.4771 33.2962 15.1563C32.8021 15.607 32.4136 15.9197 31.7405 16.0889C31.0089 16.2692 30.2358 16.1507 29.5921 15.7588C28.9434 15.3698 28.4059 14.7179 28.2278 13.9746C28.0577 13.2884 28.1744 12.5618 28.5501 11.9629C29.3516 10.671 31.0135 10.5071 32.3431 10.0078C32.8086 9.83303 33.6138 9.55293 34.0755 9.44727C34.06 8.91026 34.0718 8.32551 34.0716 7.78418L34.0677 4.2793C34.7573 4.3035 35.5847 4.28313 36.2845 4.2832L40.2161 4.27734ZM22.2532 0C22.3146 0.0649407 22.4091 0.24535 22.4661 0.333984C22.6385 0.602594 22.8024 0.887945 22.9964 1.1416C23.8791 2.3012 24.9891 3.26907 26.2581 3.98535C26.4964 4.11951 26.8373 4.3058 27.0891 4.39258C25.1276 5.11349 23.128 7.02757 22.2503 8.92188L22.2347 8.88281C22.1128 8.58735 21.8755 8.20087 21.6985 7.92773C20.6561 6.34795 19.1637 5.11706 17.4143 4.39453C19.3833 3.50969 21.2178 1.90304 22.2532 0Z" />
      </svg>
      {variant === "full" && "Ghazali"}
    </a>
  );
}
export function ActionButton(props) {
  return <button type="button" {...props} />;
}
export function Button({
  variant = "primary",
  size = "md",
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
  let Tag = href ? "a" : ActionButton;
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
export function OverlayButton({ icon, count, as: Tag = "button", ...p }) {
  return (
    <Tag
      type={Tag === "button" ? "button" : undefined}
      className="ui-overlay"
      {...p}
    >
      <Icon name={icon} />
      {count}
    </Tag>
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
      className={cx(
        "ico",
        "icon-" + (variant === "outline" ? "filled" : variant),
        "ui-" + size,
        className,
      )}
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
  if (!label && !error && !hint) return <input {...p} />;
  return (
    <Field {...{ label, error, hint }}>
      <input aria-invalid={!!error} {...p} />
    </Field>
  );
}
export function FilterField({ label, prefix, ...props }) {
  const field = <TextField type="number" min={0} {...props} />;
  return prefix ? (
    <label className="price-filter">
      <span>{prefix}</span>
      {field}
    </label>
  ) : (
    <label className="dimension-filter">
      {label}
      <span>
        {field}
        <span>см</span>
      </span>
    </label>
  );
}

export function FilterReset(props) {
  return (
    <LinkButton className="ui-link blue ui-sm filter-reset" {...props}>
      <Icon name="reset" size={16} />
      Сбросить
    </LinkButton>
  );
}

export function Textarea({
  label,
  error,
  hint,
  showCount,
  embedded,
  ...props
}) {
  const [length, setLength] = useState(
    () => String(props.defaultValue ?? "").length,
  );
  const counter = showCount && props.maxLength;
  const description = React.useId();
  if (embedded) return <textarea {...props} />;
  return (
    <label className="ui-textarea">
      <span>{label}</span>
      <textarea
        aria-invalid={!!error}
        aria-describedby={error || hint || counter ? description : undefined}
        {...props}
        onInput={(event) => {
          if (counter) setLength(event.currentTarget.value.length);
          props.onInput?.(event);
        }}
      />
      {(error || hint || counter) && (
        <small id={description} className={error ? "error" : undefined}>
          {counter ? (
            <span className="row">
              {error || hint}
              <span>
                {props.value?.length ?? length}/{props.maxLength}
              </span>
            </span>
          ) : (
            error || hint
          )}
        </small>
      )}
    </label>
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
export function Select({
  name,
  options,
  placeholder,
  label,
  error,
  defaultValue,
  value,
  disabled,
  onChange,
  "aria-label": ariaLabel,
}) {
  const items = options.map((v, i) => ({
    label: v.label ?? v,
    value: String(v.value ?? i),
    disabled: v.disabled,
  }));
  const [current, setCurrent] = useState(
    String(defaultValue ?? (placeholder ? "" : (items[0]?.value ?? ""))),
  );
  const selected = value == null ? current : String(value);
  return (
    <>
      {name && (
        <input type="hidden" name={name} value={selected} disabled={disabled} />
      )}
      <Dropdown
        name={name}
        compact={!label}
        label={label ?? ariaLabel}
        items={items}
        value={selected}
        placeholder={placeholder}
        disabled={disabled}
        error={error}
        onChange={(next) => {
          setCurrent(next);
          onChange?.(next);
        }}
      />
    </>
  );
}
export function SearchField({
  onClear,
  className = "ui-search",
  inputRef,
  children,
  ...p
}) {
  return (
    <div className={className}>
      <Icon name="search" />
      <TextField ref={inputRef} type="search" {...p} />
      {children}
      {onClear && (
        <IconButton label="Очистить" icon="close" onClick={onClear} />
      )}
    </div>
  );
}
export function AddPhotoButton({
  icon = "upload",
  children = "Добавить фото",
  ...p
}) {
  return (
    <label className="ui-upload">
      <Icon name={icon} />
      {children}
      <input type="file" accept="image/*" multiple {...p} />
    </label>
  );
}
export function PhotoThumbnail({ src, onRemove, ...p }) {
  return (
    <button
      type="button"
      className="ui-photo"
      aria-label="Удалить фото"
      onClick={onRemove}
      {...p}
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
    <span className="stars" role="img" aria-label={value + " из 5"}>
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
export function Checkbox({ label, count, variant, ...p }) {
  if (variant === "chip")
    return (
      <label>
        <input type="checkbox" {...p} />
        {label}
      </label>
    );
  return (
    <label className="tick g-checkbox">
      <span className="check-box">
        <input type="checkbox" {...p} />
        <Icon name="check" size={16} />
      </span>
      <span>
        {label}
        {count != null && <small> ({count})</small>}
      </span>
    </label>
  );
}
export function Radio({ label, surface = "standard", ...p }) {
  return (
    <label className="tick" data-surface={surface}>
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
  if (variant === "static")
    return (
      <span className="ui-chip" {...p}>
        {children}
      </span>
    );
  return (
    <button
      type="button"
      className={"ui-chip chip-" + variant}
      aria-pressed={selected}
      onClick={onRemove}
      {...p}
    >
      {children}
      {variant === "applied" ? (
        <Icon name="close" size={14} />
      ) : (
        onRemove && <Icon name="close" size={16} />
      )}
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
          {href ? (
            <a href={href}>{title}</a>
          ) : i === items.length - 1 ? (
            <span aria-current="page">{title}</span>
          ) : (
            title
          )}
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
    <div className="tabs ui-tabs">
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
        <li
          className={i === index ? "current" : i < index ? "done" : ""}
          key={s}
        >
          <span className="stage-dot">
            {(i < index || (i === index && i === items.length - 1)) && (
              <Icon name="check" size={14} />
            )}
          </span>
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

export function SizeTags({ values }) {
  const box = useRef(null);
  const measure = useRef(null);
  const [count, setCount] = useState(0);
  const key = values.join(",");
  React.useLayoutEffect(() => {
    const row = box.current;
    const tokens = measure.current.children;
    const n = values.length;
    let active = true;
    function fit() {
      if (!active) return;
      const available = row.getBoundingClientRect().width;
      const gap = parseFloat(getComputedStyle(row).columnGap);
      let used = 0,
        visible = 0;
      for (let i = 0; i < n; i++) {
        used += tokens[i].getBoundingClientRect().width + (i ? gap : 0);
        const reserve =
          i === n - 1 ? 0 : gap + tokens[n + i].getBoundingClientRect().width;
        if (used + reserve <= available) visible = i + 1;
      }
      setCount(visible);
    }
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(row);
    document.fonts.ready.then(fit);
    document.fonts.addEventListener("loadingdone", fit);
    return () => {
      active = false;
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", fit);
    };
  }, [key]);
  const token = (value) => (
    <span className="size-token" key={value}>
      {value}
    </span>
  );
  return (
    <span className="size-tags" ref={box}>
      {values.slice(0, count).map(token)}
      {count < values.length && token("+" + (values.length - count))}
      <span ref={measure} className="size-measure" aria-hidden="true">
        {values.map(token)}
        {values.slice(1).map((_, i) => token("+" + (values.length - i - 1)))}
      </span>
    </span>
  );
}
export function ProductCard({ product: p, canAdd }) {
  return (
    <article className="card product-card">
      <a className="crop" href={p.href}>
        <img src={p.image} alt={p.title} loading="lazy" />
      </a>
      <div>
        <strong className="card-price">{p.price}</strong>
        <a className="card-name" href={p.href}>
          {p.title}
        </a>
        <SizeTags values={p.sizes || [p.size]} />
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
export function MapPin({ state, children, showIcon = true, ...p }) {
  return (
    <button
      type="button"
      aria-pressed={state === "selected"}
      className={cx("pin", state === "selected" && "active")}
      {...p}
    >
      {showIcon && <Icon name="map-pin" />}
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
export function Alert({
  as: Tag = "div",
  className = "error",
  children,
  ...props
}) {
  return (
    <Tag className={className} role="alert" {...props}>
      {children}
    </Tag>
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
export function OrderSummary({
  title = "Ваш заказ",
  children,
  items,
  total,
  cta,
  className = "panel summary",
}) {
  return (
    <section className={className}>
      <h3>{title}</h3>
      {children ?? <SpecsList rows={[...items, ["Итого", total]]} />}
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
export function ModalContent({ onClose, title, children }) {
  return (
    <>
      <IconButton
        icon="close"
        className="close"
        label="Закрыть"
        onClick={onClose}
      />
      {title && <h2>{title}</h2>}
      {children}
    </>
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
      <ModalContent title={title} onClose={() => ref.current.close()}>
        {children}
      </ModalContent>
    </dialog>
  );
}
export function BottomSheet(p) {
  return <Modal {...p} className="ui-sheet" />;
}

export function SizeSelect({
  sizes,
  prices,
  index,
  wave,
  onChange,
  guideHref = "#article/0",
}) {
  const menu = useRef(null),
    trigger = useRef(null);
  function open(e) {
    e?.preventDefault();
    let list = menu.current;
    if (list.matches(":popover-open")) {
      list.hidePopover();
      return;
    }
    const box = (
      trigger.current.closest(".two") || trigger.current
    ).getBoundingClientRect();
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
    let buttons = [
        ...menu.current.querySelectorAll("[role=option]:not(:disabled)"),
      ],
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
        value={index}
        onChange={(e) => onChange(Number(e.target.value))}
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
          <option
            key={i}
            value={i}
            hidden={wave && i === 0}
            disabled={wave && (i === 0 || i === 4)}
          >
            {v.replace("×", " × ")} см
          </option>
        ))}
      </select>
      <div popover="auto" ref={menu} className="size-list" onKeyDown={keys}>
        <h3 className="size-head">
          Размер
          <button
            type="button"
            aria-label="Закрыть"
            onClick={() => menu.current.hidePopover()}
          >
            <Icon name="close" />
          </button>
        </h3>
        <div role="listbox" aria-label="Размер ковра">
          {sizes.map((v, i) =>
            !i && wave ? null : (
              <button
                type="button"
                disabled={wave && i === 4}
                role="option"
                aria-selected={i === index}
                key={i}
                onClick={() => {
                  menu.current.hidePopover();
                  trigger.current.focus({ preventScroll: true });
                  onChange(i);
                }}
              >
                <Icon name="check" size={18} />
                <span>
                  {v.replace("×", " × ")} см
                  <small>
                    {
                      [
                        "Для прихожей",
                        "Под журнальный столик",
                        "Передние ножки дивана на ковре",
                        "Вся мебель на ковре",
                        wave
                          ? "Привезём за 2 недели"
                          : "Для просторной комнаты",
                      ][i]
                    }
                  </small>
                </span>
                <b>{wave && i === 4 ? "Под заказ" : prices[i]}</b>
              </button>
            ),
          )}
        </div>
        <a
          href={guideHref}
          className="blue"
          onClick={() => menu.current.hidePopover()}
        >
          Как выбрать размер <Icon name="arrow-right" size={16} />
        </a>
      </div>
    </div>
  );
}
