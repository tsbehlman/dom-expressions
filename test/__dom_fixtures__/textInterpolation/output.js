import { template as _$template } from "r-dom";
import { insert as _$insert } from "r-dom";

const _tmpl$ = _$template(`<span>Hello </span>`),
  _tmpl$2 = _$template(`<span> John</span>`),
  _tmpl$3 = _$template(`<span>Hello John</span>`),
  _tmpl$4 = _$template(`<span>Hello <!----></span>`),
  _tmpl$5 = _$template(`<span> <!----></span>`),
  _tmpl$6 = _$template(`<span> <!----> <!----> </span>`),
  _tmpl$7 = _$template(`<span> <!----> </span>`),
  _tmpl$8 = _$template(`<span>Hello</span>`),
  _tmpl$9 = _$template(`<span>&nbsp;&lt;Hi&gt;&nbsp;</span>`);

const trailing = _tmpl$.cloneNode(true);

const leading = _tmpl$2.cloneNode(true);
/* prettier-ignore */

const extraSpaces = _tmpl$3.cloneNode(true);

const trailingExpr = (() => {
  const _el$7 = _tmpl$4.cloneNode(true),
    _el$9 = _el$7.firstChild.nextSibling;

  _$insert(_el$7, name, _el$9);

  return _el$7;
})();

const leadingExpr = (() => {
  const _el$10 = _tmpl$2.cloneNode(true),
    _el$11 = _el$10.firstChild;

  _$insert(_el$10, greeting, _el$11);

  return _el$10;
})();
/* prettier-ignore */

const multiExpr = (() => {
  const _el$12 = _tmpl$5.cloneNode(true),
        _el$13 = _el$12.firstChild,
        _el$14 = _el$13.nextSibling;

  _$insert(_el$12, greeting, _el$13);

  _$insert(_el$12, name, _el$14);

  return _el$12;
})();
/* prettier-ignore */

const multiExprSpaced = (() => {
  const _el$15 = _tmpl$6.cloneNode(true),
        _el$19 = _el$15.firstChild.nextSibling,
        _el$20 = _el$19.nextSibling.nextSibling;

  _$insert(_el$15, greeting, _el$19);

  _$insert(_el$15, name, _el$20);

  return _el$15;
})();
/* prettier-ignore */

const multiExprTogether = (() => {
  const _el$21 = _tmpl$7.cloneNode(true),
        _el$24 = _el$21.firstChild.nextSibling;

  _$insert(_el$21, greeting, _el$24);

  _$insert(_el$21, name, _el$24);

  return _el$21;
})();
/* prettier-ignore */

const multiLine = _tmpl$8.cloneNode(true);
/* prettier-ignore */

const multiLineTrailingSpace = _tmpl$3.cloneNode(true);
/* prettier-ignore */

const escape = _tmpl$9.cloneNode(true);
