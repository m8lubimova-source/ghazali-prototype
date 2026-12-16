import React, { useState, useLayoutEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import parse from "html-react-parser";
import * as Kit from "./kit";
const roots = new WeakMap(),
  updates = new WeakMap();
let revision = 0;
function Region({ tag, attrs, content }) {
  const ref = useRef(null),
    [patch, set] = useState(null);
  useLayoutEffect(() => {
    const el = ref.current;
    updates.set(el, set);
    return () => updates.delete(el);
  }, []);
  return React.createElement(
    tag,
    { ...attrs, ref },
    patch ? (
      <React.Fragment key={patch.key}>{read(patch.html)}</React.Fragment>
    ) : (
      content
    ),
  );
}
function read(html) {
  return parse(html, {
    replace(node) {
      if (node.name === "ui-slot") {
        let { kind, props, children } = JSON.parse(
          decodeURIComponent(node.attribs.payload),
        );
        if (!Object.hasOwn(Kit, kind)) throw Error(kind);
        return React.createElement(
          Kit[kind],
          props,
          children ? read(children) : undefined,
        );
      }
      if (
        node.attribs &&
        (["gallery", "results", "matches", "previews"].includes(
          node.attribs.id,
        ) ||
          node.attribs.class?.split(" ").includes("purchase"))
      ) {
        let a = node.attribs;
        return (
          <Region
            tag={node.name}
            attrs={{ id: a.id, className: a.class }}
            content={parseNodes(node.children)}
          />
        );
      }
    },
  });
}
import { domToReact } from "html-react-parser";
function parseNodes(nodes) {
  return domToReact(nodes, {
    replace(node) {
      if (node.name === "ui-slot")
        return read(
          '<ui-slot payload="' + node.attribs.payload + '"></ui-slot>',
        );
    },
  });
}
window.ui = (kind, props = {}, children = "") =>
  '<ui-slot payload="' +
  encodeURIComponent(JSON.stringify({ kind, props, children })) +
  '"></ui-slot>';
window.draw = (el, html) => {
  let key = ++revision;
  if (updates.has(el)) return flushSync(() => updates.get(el)({ html, key }));
  if (!roots.has(el)) roots.set(el, createRoot(el));
  flushSync(() =>
    roots
      .get(el)
      .render(<React.Fragment key={key}>{read(html)}</React.Fragment>),
  );
};
