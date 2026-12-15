import { template as _$template } from "r-dom";
import { assignToElement as _$assignToElement } from "r-dom";

const _tmpl$ = _$template(
  `<div id="main"><button>Change Bound</button><button>Change Bound</button></div>`
);

const template = (() => {
  const _el$ = _tmpl$.cloneNode(true),
    _el$2 = _el$.firstChild,
    _el$4 = _el$2.nextSibling;

  _$assignToElement(
    () => console.log("bound"),
    (v) => (_el$2.onchange = v)
  );

  _$assignToElement([(id) => console.log("bound", id), id], (v) => (_el$4.onChange = v));

  return _el$;
})();
