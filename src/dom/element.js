import * as t from "@babel/types";
import {
  Attributes,
  SVGAttributes,
  SVGElements
} from "./constants";
import VoidElements from "../VoidElements";
import config from "../config";
import {
  getTagName,
  registerImportMethod,
  filterChildren,
  checkLength
} from "../shared/utils";
import { transformNode } from "../shared/transform";

export function transformElement(path, info) {
  const tagName = getTagName(path.node);
  const isSVG = tagName !== "svg" && SVGElements.has(tagName);
  const results = {
    id: path.scope.generateUidIdentifier("el$"),
    template: "",
    tagName,
    referencedIds: new Set(),
    idDependencies: new Map(),
    exprs: [],
    isSVG,
    isEmpty: false
  };
  transformAttributes(path, tagName, results);
  if (config.contextToCustomElements && (tagName === "slot" || tagName.includes("-"))) {
    contextToCustomElement(path, results);
  }
  let emptyPattern;
  results.template = `<${tagName}${results.template}>`;
  if (!VoidElements.has(tagName)) {
    transformChildren(path, results);
    results.template = `${results.template}</${tagName}>`;
    emptyPattern = new RegExp( `^<${tagName}></${tagName}>$` );
  } else {
    emptyPattern = new RegExp( `^<${tagName} */>$` );
  }
  results.isEmpty = emptyPattern.test(results.template);
  if (info.topLevel && isSVG) {
    results.template = `<svg>${ results.template }</svg>`;
  }
  return results;
}

export function transformFragment(path, info) {
  const results = {
    id: path.scope.generateUidIdentifier("el$"),
    template: "",
    tagName: "",
    referencedIds: new Set(),
    idDependencies: new Map(),
    exprs: [],
    isSVG: false,
    isFragment: true,
    isEmpty: false
  };
  const childNodes = transformChildren(path, results);
  if (childNodes.length > 0 && childNodes.every( node => node.template.length === 0 || node.isSVG )) {
    results.isSVG = true;
    results.template = `<svg>${ results.template }</svg>`;
  }
  results.isEmpty = results.template === "";
  return results;
}

export function setAttr(path, elem, name, value, isSVG) {
  const customSetter = config.customAttributes.get(name);
  
  if (customSetter !== undefined) {
    const { setter, module } = customSetter;
    if (!!module) {
      registerImportMethod(path, setter, module);
      return t.callExpression(
        t.identifier(`_\$${setter}`),
        [elem, value]
      );
    } else {
      return t.callExpression(
        t.identifier(setter),
        [elem, value]
      );
    }
  }

  let isAttribute = isSVG || name.includes("-");
  const attribute = isSVG ? SVGAttributes[name] : Attributes[name];

  if (attribute) {
    if (attribute.type === "attribute") {
      isAttribute = true;
    }
    if (attribute.alias) {
      name = attribute.alias;
    }
  } else if (isSVG) {
    name = name.replace(/([A-Z])/g, g => `-${g[0].toLowerCase()}`);
  }

  registerImportMethod(path, "assignToElement");
  let setter;
  if (isAttribute) {
    setter = t.arrowFunctionExpression([t.identifier("v")], 
      t.callExpression(t.memberExpression(elem, t.identifier("setAttribute")), [
        t.stringLiteral(name),
        t.identifier("v")
      ])
    );
  }
  else {
    setter = t.arrowFunctionExpression([t.identifier("v")],
      t.assignmentExpression("=", t.memberExpression(elem, t.identifier(name)), t.identifier("v"))
    );
  }
  return t.callExpression(
    t.identifier("_$assignToElement"),
    [value, setter]
  );
}

function transformAttributes(path, tagName, results) {
  const elem = results.id;
  const spread = t.identifier("_$spread");
  const isSVG = SVGElements.has(tagName);

  path
    .get("openingElement")
    .get("attributes")
    .forEach(attribute => {
      const node = attribute.node;
      if (t.isJSXSpreadAttribute(node)) {
        registerImportMethod(path, "spread");
        results.referencedIds.add(elem.name);
        results.exprs.push(
          t.expressionStatement(
            t.callExpression(spread, [
              elem,
              node.argument,
              t.booleanLiteral(isSVG)
            ])
          )
        );
        return;
      }

      let value = node.value;
      let key = t.isJSXNamespacedName(node.name)
        ? `${node.name.namespace.name}:${node.name.name.name}`
        : node.name.name;
      if (t.isJSXNamespacedName(node.name) && !t.isJSXExpressionContainer(value)) {
        node.value = value = t.JSXExpressionContainer(value);
      }
      if (
        t.isJSXExpressionContainer(value) &&
        (!(t.isStringLiteral(value.expression) || t.isNumericLiteral(value.expression)))
      ) {
        const value = node.value || t.booleanLiteral(true);
        results.referencedIds.add(elem.name);
        if (t.isJSXExpressionContainer(value))
          results.exprs.push(
            t.expressionStatement(setAttr(attribute, elem, key, value.expression, isSVG))
          );
        else {
          results.exprs.push(
            t.expressionStatement(setAttr(attribute, elem, key, value, isSVG))
          );
        }
      } else {
        if (t.isJSXExpressionContainer(value)) {
          value = value.expression;
        }
        if (isSVG) {
          const attr = SVGAttributes[key];
          if (attr) {
            if (attr.alias) {
              key = attr.alias;
            }
          }
          else key = key.replace(/[A-Z]/g, g => `-${g.toLowerCase()}`); // TODO why?
        } else {
          const attr = Attributes[key];
          if (attr && attr.alias && attr.type === "attribute") key = attr.alias;
          else key = key.toLowerCase();
        }
        results.template += ` ${key}`;
        results.template += value ? `="${value.value}"` : `=""`;
      }
    });
}

function wrappedByText(list, startIndex) {
  let wrapped = false;
  for (let i = startIndex; i >= 0; i--) {
    const node = list[i];
    if (node.isText) {
      wrapped = true;
      break;
    }
    if (node.id) return false;
  }
  if (!wrapped) return false;
  for (let i = startIndex; i < list.length; i++) {
    const node = list[i];
    if (node.isText) {
      wrapped = true;
      break;
    }
    if (node.id) return false;
  }
  return wrapped;
}



function transformChildren(path, results) {
  const filteredChildren = filterChildren(path.get("children"), true);
  const childNodes = filteredChildren
    .map(child =>
      transformNode(child)
    // combine adjacent textNodes
    ).reduce((memo, child) => {
      const prevChild = memo[memo.length - 1];
      if (child.isText && prevChild && prevChild.isText) {
        prevChild.template += child.template;
      } else memo.push(child);
      return memo;
    }, []);
  
  let tempPath = results.id && results.id.name;
  let nextPlaceholder;
  let i = 0;
  
  childNodes.forEach((child, index) => {
    if (!child) return;
    results.template += child.template;
    if (child.id) {
      declareElement(results, child.id, tempPath, i === 0);
      child.referencedIds.forEach(id => results.referencedIds.add(id));
      child.idDependencies.forEach((value, key) => results.idDependencies.set(key, value));
      results.exprs.push(...child.exprs);
      tempPath = child.id.name;
      nextPlaceholder = undefined;
      i++;
    } else if (child.exprs.length) {
      registerImportMethod(path, "insert");
      let next;
      // boxed by textNodes
      if (wrappedByText(childNodes, index)) {
        let elemId;
        if (nextPlaceholder) {
          elemId = nextPlaceholder;
        } else {
          elemId = createPlaceholder(
            path,
            results,
            tempPath,
            i++
          );
        }
        nextPlaceholder = elemId;
        tempPath = elemId.name;
        next = elemId;
      } else if (checkLength(filteredChildren)) {
        next = nextChild(childNodes, index);
      }
      results.referencedIds.add(results.id.name);
      next && results.referencedIds.add(next.name);
      results.exprs.push(
        t.expressionStatement(
          t.callExpression(t.identifier("_$insert"), next
            ? [results.id, child.exprs[0], next]
            : [results.id, child.exprs[0]]
          )
        )
      );
    } else {
      nextPlaceholder = undefined;
    }
  });
  
  return childNodes;
}

function createPlaceholder(path, results, tempPath, i) {
  const elemId = path.scope.generateUidIdentifier("el$");
  results.template += "<!---->";
  declareElement(results, elemId, tempPath, i === 0);
  return elemId;
}

function declareElement(results, elemId, dependencyId, first) {
  const relationship = first ? "firstChild" : "nextSibling";
  results.idDependencies.set(elemId.name, {
    id: dependencyId,
    relationship,
  });
}

function nextChild(children, index) {
  const nextNode = children[index + 1];
  return nextNode && (nextNode.id || nextChild(children, index + 1));
}

function contextToCustomElement(path, results) {
  registerImportMethod(path, "currentContext");
  results.referencedIds.add(results.id.name);
  results.exprs.push(
    t.expressionStatement(
      t.assignmentExpression(
        "=",
        t.memberExpression(results.id, t.identifier("_context")),
        t.callExpression(t.identifier("_$currentContext"), [])
      )
    )
  );
}
