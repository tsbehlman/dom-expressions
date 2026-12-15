import * as t from "@babel/types";
import { transformElement, transformFragment } from "../dom/element";
import { createTemplate } from "../dom/template";
import {
  getTagName,
  isComponent,
  trimWhitespace,
  isStaticExpressionContainer
} from "./utils";
import transformComponent from "./component";

export function transformJSX(path) {
  const result = transformNode(path, { topLevel: !t.isJSXFragment(path.node) });
  path.replaceWith(createTemplate(path, result, false));
}

export function transformNode(path, info = {}) {
  const node = path.node;
  if (t.isJSXElement(node)) {
    const tagName = getTagName(node);
    if (isComponent(tagName)) {
      return transformComponent(path);
    }
    return transformElement(path, info);
  } else if (t.isJSXFragment(node)) {
    return transformFragment(path, info);
  } else if (t.isJSXText(node) || isStaticExpressionContainer(path)) {
    const text = trimWhitespace(
      t.isJSXExpressionContainer(node)
        ? t.isTemplateLiteral(node.expression)
          ? node.expression.quasis[0].value.raw
          : node.expression.value.toString()
        : node.extra.raw
    );
    if (text === "") {
      return null;
    }
    return {
      id: path.scope.generateUidIdentifier("el$"),
      template: text,
      tagName: "#text",
      referencedIds: new Set(),
      idDependencies: new Map(),
      exprs: [],
      isSVG: false,
      isText: true
    };
  } else if (t.isJSXExpressionContainer(node)) {
    if (t.isJSXEmptyExpression(node.expression)) {
      return null;
    }
    return { exprs: [node.expression], template: "" };
  } else if (t.isJSXSpreadChild(node)) {
    return { exprs: [node.expression], template: "" };
  }
}
