import { applyCustomEvents as _$applyCustomEvents } from "r-dom-events";
import { applyCustomClassList as _$applyCustomClassList } from "r-dom";

const _tmpl$ = document.createElement("div");

function applyCustomStyle(element, style) {
  //
}

const template1 = (() => {
  const _el$ = _tmpl$.cloneNode(true);

  _$applyCustomClassList(_el$, {
    hidden: true
  });

  return _el$;
})();

const template2 = (() => {
  const _el$2 = _tmpl$.cloneNode(true);

  _$applyCustomEvents(_el$2, {
    click: (e) => e.preventDefault()
  });

  return _el$2;
})();

const template3 = (() => {
  const _el$3 = _tmpl$.cloneNode(true);

  applyCustomStyle(_el$3, {
    display: "flex"
  });
  return _el$3;
})();
