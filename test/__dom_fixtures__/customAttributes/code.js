function applyCustomStyle(element, style) {
  //
}

const template1 = (
  <div customClassList={{ hidden: true }}></div>
);

const template2 = (
  <div customEvents={{ click: e => e.preventDefault() }}></div>
);

const template3 = (
  <div customStyle={{ display: "flex" }}></div>
);
