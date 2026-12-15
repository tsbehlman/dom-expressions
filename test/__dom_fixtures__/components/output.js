import { template as _$template } from "r-dom";
import { fragment as _$fragment } from "r-dom";
import { For as _$For } from "r-dom";
import { createComponent as _$createComponent } from "r-dom";
import { insert as _$insert } from "r-dom";
import { assignToElement as _$assignToElement } from "r-dom";

const _tmpl$ = _$fragment(`<div>Hello <!----></div><div></div>`),
  _tmpl$2 = _$template(`<div>From Parent</div>`),
  _tmpl$3 = document.createElement("div"),
  _tmpl$4 = _$template(`<div> | <!----> | <!----> | <!----> | <!----> | <!----></div>`),
  _tmpl$5 = _$template(`<div> | <!----> | <!----> | <!----></div>`),
  _tmpl$6 = _$template(`<div> | <!----> |  |  | <!----> | </div>`);

const Child = (props) =>
  (() => {
    const _el$ = _tmpl$.cloneNode(true),
      _el$2 = _el$.firstChild,
      _el$4 = _el$2.firstChild.nextSibling,
      _el$5 = _el$2.nextSibling;

    _$assignToElement(props.name, (v) => (_el$2.name = v));

    _$insert(_el$2, props.name, _el$4);

    _$insert(_el$5, props.children);

    return _el$;
  })();

const template = (props) => {
  let childRef;
  const { content } = props;
  return (() => {
    const _el$6 = _tmpl$3.cloneNode(true);

    _$insert(
      _el$6,
      _$createComponent(
        Child,
        {
          name: "John",
          ...props,
          booleanProperty: true
        },
        _tmpl$2.cloneNode(true)
      )
    );

    _$insert(
      _el$6,
      _$createComponent(
        Child,
        {
          name: "Jason"
        },
        (() => {
          const _el$9 = _tmpl$3.cloneNode(true);

          _$insert(_el$9, content);

          return _el$9;
        })()
      )
    );

    _$insert(
      _el$6,
      _$createComponent(Context.Consumer, {}, (context) => context)
    );

    return _el$6;
  })();
};

const template2 = _$createComponent(Child, {
  name: "Jake",
  stale: state.data,
  handleClick: clickHandler,
  "hyphen-ated": state.data,
  ref: (el) => (e = el)
});

const template3 = _$createComponent(Child, {}, [
  _tmpl$3.cloneNode(true),
  _tmpl$3.cloneNode(true),
  _tmpl$3.cloneNode(true),
  "After"
]);

const template4 = _$createComponent(Child, {}, _tmpl$3.cloneNode(true)); // builtIns

const template6 = _$createComponent(
  _$For,
  {
    each: state.list,
    fallback: _$createComponent(Loading, {})
  },
  (item) => item
);

const template9 = _$createComponent(_garbage, {}, "Hi");

const template10 = (() => {
  const _el$14 = _tmpl$4.cloneNode(true),
    _el$15 = _el$14.firstChild,
    _el$20 = _el$15.nextSibling,
    _el$21 = _el$20.nextSibling.nextSibling,
    _el$22 = _el$21.nextSibling.nextSibling,
    _el$23 = _el$22.nextSibling.nextSibling,
    _el$24 = _el$23.nextSibling.nextSibling;

  _$insert(_el$14, _$createComponent(Link, {}, "new"), _el$15);

  _$insert(_el$14, _$createComponent(Link, {}, "comments"), _el$20);

  _$insert(_el$14, _$createComponent(Link, {}, "show"), _el$21);

  _$insert(_el$14, _$createComponent(Link, {}, "ask"), _el$22);

  _$insert(_el$14, _$createComponent(Link, {}, "jobs"), _el$23);

  _$insert(_el$14, _$createComponent(Link, {}, "submit"), _el$24);

  return _el$14;
})();

const template11 = (() => {
  const _el$25 = _tmpl$5.cloneNode(true),
    _el$26 = _el$25.firstChild,
    _el$29 = _el$26.nextSibling,
    _el$30 = _el$29.nextSibling.nextSibling,
    _el$31 = _el$30.nextSibling.nextSibling;

  _$insert(_el$25, _$createComponent(Link, {}, "new"), _el$26);

  _$insert(_el$25, _$createComponent(Link, {}, "comments"), _el$29);

  _$insert(_el$25, _$createComponent(Link, {}, "show"), _el$29);

  _$insert(_el$25, _$createComponent(Link, {}, "ask"), _el$30);

  _$insert(_el$25, _$createComponent(Link, {}, "jobs"), _el$30);

  _$insert(_el$25, _$createComponent(Link, {}, "submit"), _el$31);

  return _el$25;
})();

const template12 = (() => {
  const _el$32 = _tmpl$6.cloneNode(true),
    _el$38 = _el$32.firstChild.nextSibling,
    _el$39 = _el$38.nextSibling.nextSibling;

  _$insert(_el$32, _$createComponent(Link, {}, "comments"), _el$38);

  _$insert(_el$32, _$createComponent(Link, {}, "show"), _el$39);

  return _el$32;
})();
