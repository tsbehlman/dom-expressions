import { fragment as _$fragment } from "r-dom";
import { template as _$template } from "r-dom";
import { currentContext as _$currentContext } from "r-dom";
import { assignToElement as _$assignToElement } from "r-dom";

const _tmpl$ = document.createElement("my-element"),
  _tmpl$2 = _$template(`<my-element><header slot="head">Title</header></my-element>`),
  _tmpl$3 = _$fragment(`<slot name="head"></slot>`);

const template = (() => {
  const _el$ = _tmpl$.cloneNode(true);

  _$assignToElement(name, (v) => _el$.setAttribute("some-attr", v));

  _$assignToElement(data, (v) => (_el$.someProp = v));

  _el$._context = _$currentContext();
  return _el$;
})();

const template2 = (() => {
  const _el$2 = _tmpl$.cloneNode(true);

  _$assignToElement(state.name, (v) => _el$2.setAttribute("some-attr", v));

  _$assignToElement(state.data, (v) => (_el$2.someProp = v));

  _el$2._context = _$currentContext();
  return _el$2;
})();

const template3 = (() => {
  const _el$3 = _tmpl$2.cloneNode(true);

  _el$3._context = _$currentContext();
  return _el$3;
})();

const template4 = (() => {
  const _el$6 = _tmpl$3.cloneNode(true),
    _el$7 = _el$6.firstChild;

  _el$7._context = _$currentContext();
  return _el$6;
})();
