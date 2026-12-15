import * as t from "@babel/types";
import config from "../config";
import {
  getTagName,
  registerImportMethod,
  tagNameToIdentifier,
  filterChildren,
  trimWhitespace
} from "./utils";
import { transformNode } from "./transform";
import { createTemplate } from "../dom/template";

export default function transformComponent(path) {
  let tagName = getTagName(path.node);
  if (config.builtIns.has(tagName)) {
    registerImportMethod(path, tagName);
    tagName = `_$${tagName}`;
  }

  const runningObject = [];
  path
    .get("openingElement")
    .get("attributes")
    .forEach(attribute => {
      const node = attribute.node;
      if (t.isJSXSpreadAttribute(node)) {
        runningObject.push(t.spreadElement(node.argument));
      } else {
        const value = node.value || t.booleanLiteral(true);
        const wrapName = t.isValidIdentifier(node.name.name) ? t.identifier : t.stringLiteral;
        if (t.isJSXExpressionContainer(value)) {
          runningObject.push(t.objectProperty(wrapName(node.name.name), value.expression));
        }
        else {
          runningObject.push(t.objectProperty(wrapName(node.name.name), value));
        }
      }
    });

  const childResult = transformComponentChildren(path.get("children"));
  
  const props = t.objectExpression(runningObject);

  registerImportMethod(path, "createComponent");
  const componentArgs = childResult
    ? [tagNameToIdentifier(tagName), props, childResult]
    : [tagNameToIdentifier(tagName), props];

  const exprs = [t.callExpression(t.identifier("_$createComponent"), componentArgs)];

  return { exprs, template: "" };
}

function transformComponentChildren(children) {
  const transformedChildren = filterChildren(children).map(path => {
    if (t.isJSXText(path.node)) {
      return t.stringLiteral(trimWhitespace(path.node.extra.raw));
    } else {
      const child = transformNode(path, {
        topLevel: true
      });
      return createTemplate(path, child);
    }
  });

  if (transformedChildren.length === 0) {
    return undefined;
  } else if (transformedChildren.length === 1) {
    return transformedChildren[0];
  } else {
    return t.arrayExpression(transformedChildren);
  }
}
