import {
    assignToElement as _$assignToElement,
    spread as _$spread,
    createComponent as _$createComponent,
    template as _$template,
    fragment as _$fragment,
} from "r-dom";
const _tmpl$ = _$template(
    `<svg width="400" height="180"><rect stroke-width="2" x="50" y="20" rx="20" ry="20" width="150" height="150" style="fill:red;stroke:black;stroke-width:5;opacity:0.5"></rect><linearGradient gradientTransform="rotate(25)"><stop offset="0%"></stop></linearGradient></svg>`
  ),
  _tmpl$2 = _$template(
    `<svg width="400" height="180"><rect rx="20" ry="20" width="150" height="150"></rect></svg>`
  ),
  _tmpl$3 = _$template(`<svg width="400" height="180"><rect></rect></svg>`),
  _tmpl$4 = _$template(`<svg><rect x="50" y="20" width="150" height="150"></rect></svg>`, true),
  _tmpl$5 = _$fragment(`<dvg><rect x="50" y="20" width="150" height="150"></rect></svg>`),
  _tmpl$6 = document.createElementNS("http://www.w3.org/2000/svg", "path");

const template = _tmpl$.cloneNode(true);

const template2 = (() => {
  const _el$5 = _tmpl$2.cloneNode(true),
    _el$6 = _el$5.firstChild;

  _$assignToElement(state.name, (v) => _el$6.setAttribute("class", v));

  _$assignToElement(state.width, (v) => _el$6.setAttribute("stroke-width", v));

  _$assignToElement(state.x, (v) => _el$6.setAttribute("x", v));

  _$assignToElement(state.y, (v) => _el$6.setAttribute("y", v));

  _$assignToElement(
    {
      fill: "red",
      stroke: "black",
      "stroke-width": props.stroke,
      opacity: 0.5
    },
    (v) => _el$6.setAttribute("style", v)
  );

  return _el$5;
})();

const template3 = (() => {
  const _el$7 = _tmpl$3.cloneNode(true),
    _el$8 = _el$7.firstChild;

  _$spread(_el$8, props, true);

  return _el$7;
})();

const template4 = _tmpl$4.cloneNode(true);

const template5 = _tmpl$5.cloneNode(true);

const template6 = _$createComponent(Component, {}, _tmpl$4.cloneNode(true));

const data = "M0 0L1 1L1 0Z";

const template7 = (() => {
  const _el$13 = _tmpl$6.cloneNode(true);

  _$assignToElement(data, (v) => _el$13.setAttribute("d", v));

  return _el$13;
})();
