import { fragment as _$fragment } from "r-dom";
import { createComponent as _$createComponent } from "r-dom";
import { insert as _$insert } from "r-dom";

const _tmpl$ = _$fragment(`<div>First</div><div>Last</div>`),
  _tmpl$2 = _$fragment(`<div>First</div><div>Last</div>After`),
  _tmpl$4 = _$fragment(`<div></div>`);

const multiStatic = _tmpl$.cloneNode(true);

const multiExpression = (() => {
  const _el$6 = _tmpl$2.cloneNode(true),
    _el$9 = _el$6.firstChild.nextSibling;

  _$insert(_el$6, inserted, _el$9);

  return _el$6;
})();

const singleExpression = (() => {
  const _el$12 = document.createDocumentFragment();

  _$insert(_el$12, inserted);

  return _el$12;
})();

const firstStatic = (() => {
  const _el$13 = _tmpl$4.cloneNode(true),
    _el$14 = _el$13.firstChild;

  _$insert(_el$13, inserted, _el$14);

  return _el$13;
})();

const firstComponent = (() => {
  const _el$15 = _tmpl$4.cloneNode(true),
    _el$16 = _el$15.firstChild;

  _$insert(_el$15, _$createComponent(Component, {}), _el$16);

  return _el$15;
})();

const lastStatic = (() => {
  const _el$17 = _tmpl$4.cloneNode(true);

  _$insert(_el$17, inserted);

  return _el$17;
})();

const lastComponent = (() => {
  const _el$19 = _tmpl$4.cloneNode(true);

  _$insert(_el$19, _$createComponent(Component, {}));

  return _el$19;
})();