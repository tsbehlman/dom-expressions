import { template as _$template } from "r-dom";
import { spread as _$spread } from "r-dom";
import { assignToElement as _$assignToElement } from "r-dom";

const _tmpl$ = _$template(`<div id="main"><h1 disabled=""><a href="/">Welcome</a></h1></div>`);

const template = (() => {
  const _el$ = _tmpl$.cloneNode(true),
    _el$2 = _el$.firstChild;

  _$assignToElement(state.name, (v) => (_el$.name = v));

  _$spread(_el$, results, false);

  _$assignToElement(someStyle(), (v) => (_el$.style.cssText = v));

  _$spread(_el$2, results(), false);

  _$assignToElement(welcoming(), (v) => (_el$2.title = v));

  return _el$;
})();
