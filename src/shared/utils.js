import * as t from "@babel/types";
import { addNamed } from "@babel/helper-module-imports";
import config from "../config";

export function registerImportMethod(path, name, moduleName = config.moduleName) {
  const { imports } = getProgramData(path);
  const key = `import { ${ name } } from "${ moduleName }";`;
  if (!imports.has(key)) {
    addNamed(path, name, moduleName, { nameHint: `_$${name}` });
    imports.add(key);
  }
}

export function getProgramData(path) {
  return path.scope.getProgramParent().data;
}

function jsxElementNameToString(node) {
  if (t.isJSXMemberExpression(node)) {
    return `${jsxElementNameToString(node.object)}.${node.property.name}`;
  }
  if (t.isJSXIdentifier(node)) {
    return node.name;
  }
  return `${node.namespace.name}:${node.name.name}`;
}

export function tagNameToIdentifier(name) {
  const [ base, ...parts ] = name.split(".");
  let identifier = t.identifier(base);
  for (const part of parts) {
    identifier = t.memberExpression(identifier, t.identifier(part));
  }
  return identifier;
}

export function getTagName(tag) {
  if (t.isJSXFragment(tag)) {
    return "";
  }
  return jsxElementNameToString(tag.openingElement.name);
}

export function isComponent(tagName) {
  return /^[^a-z]|\./.test(tagName);
}

export function isStaticExpressionContainer(path) {
  const node = path.node;
  return (
    t.isJSXExpressionContainer(node) &&
    t.isJSXElement(path.parent) &&
    !isComponent(getTagName(path.parent)) &&
    (t.isStringLiteral(node.expression) || t.isNumericLiteral(node.expression) ||
      (t.isTemplateLiteral(node.expression) && node.expression.expressions.length === 0))
  );
}

// remove unnecessary JSX Text nodes
export function filterChildren(children, loose) {
  return children.filter(
    ({ node: child }) =>
      !(t.isJSXExpressionContainer(child) && t.isJSXEmptyExpression(child.expression)) &&
      (!t.isJSXText(child) ||
        (loose ? !/^[\r\n]\s*$/.test(child.extra.raw) : !/^\s*$/.test(child.extra.raw)))
  );
}

export function checkLength(children) {
  return filterChildren(children, false).length > 1;
}

export function trimWhitespace(text) {
  text = text.replace(/\r/g, "");
  if (/\n/g.test(text)) {
    text = text
      .split("\n")
      .map((t, i) => (i ? t.replace(/^\s*/g, "") : t))
      .filter(s => !/^\s*$/.test(s))
      .join("");
  }
  return text.replace(/\s+/g, " ");
}
