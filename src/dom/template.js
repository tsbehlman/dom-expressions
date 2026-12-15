import * as t from "@babel/types";
import config from "../config";
import { registerImportMethod, getProgramData } from "../shared/utils";

export function createTemplate(path, result) {
  if (result.id) {
    const templateKey = getTemplateKey(result);
    const { templates } = getProgramData(path);
    let template = templates.get(templateKey);
    if( template === undefined ) {
      template = {
        id: path.scope.generateUidIdentifier("tmpl$"),
        template: result.template,
        tagName: result.tagName,
        isSVG: result.isSVG,
        isFragment: result.isFragment,
        isEmpty: result.isEmpty
      };
      templates.set(templateKey, template);
    }
    
    const declarations = [];
    
    if (result.isFragment && result.template === "") {
      declarations.push(t.variableDeclarator(
        result.id,
        t.callExpression(t.memberExpression(t.identifier("document"), t.identifier("createDocumentFragment")), [])
      ));
      templates.delete(templateKey);
    } else {
      declarations.push(t.variableDeclarator(
        result.id,
        t.callExpression(t.memberExpression(template.id, t.identifier("cloneNode")), [
          t.booleanLiteral(true)
        ])
      ));
    }
    
    // We need to output the referenced IDs in the order they were defined
    for (let [ referencedId, dependency ] of result.idDependencies) {
      if (!result.referencedIds.has(referencedId)) {
        continue;
      }
      let rootElementId;
      let relationships = [];
      while (dependency !== undefined && !result.referencedIds.has(rootElementId)) {
        rootElementId = dependency.id;
        relationships.unshift(dependency.relationship);
        dependency = result.idDependencies.get(rootElementId);
      }
      
      const [ firstRelationship, ...restRelationships ] = relationships;
      if (firstRelationship !== undefined) {
        declarations.push(t.variableDeclarator(
          t.identifier(referencedId),
          restRelationships.reduce(
            (expression, relationship) => t.memberExpression(
              expression,
              t.identifier(relationship)
            ),
            t.memberExpression(
              t.identifier(rootElementId),
              t.identifier(firstRelationship)
            )
          )
        ));
      }
    }
    
    if (
      result.exprs.length === 0 &&
      declarations.length === 1
    ) {
      return declarations[0].init;
    } else {
      return t.callExpression(
        t.arrowFunctionExpression(
          [],
          t.blockStatement([
            t.variableDeclaration("const", declarations),
            ...result.exprs,
            t.returnStatement(result.id)
          ])
        ),
        []
      );
    }
  }
  return result.exprs[0];
}

export function appendTemplates(path, templates) {
  const declarators = [];
  for( const { id, template, tagName, isSVG, isFragment, isEmpty } of templates.values() ) {
    const tmpl = {
      cooked: template,
      raw: template
    };
    const templateLiteral = t.templateLiteral([t.templateElement(tmpl, true)], []);
    
    let templateExpression;
    if (isEmpty) {
      const createFn = isSVG ? "createElementNS" : "createElement";
      templateExpression = t.callExpression(
        t.memberExpression(t.identifier("document"), t.identifier(createFn)),
        isSVG
          ? [ t.stringLiteral("http://www.w3.org/2000/svg"), t.stringLiteral(tagName) ]
          : [ t.stringLiteral(tagName) ]
      );
    } else {
      const templateFn = isFragment ? "fragment" : "template";
      registerImportMethod(path, templateFn);
      templateExpression = t.callExpression(
        t.identifier(`_\$${templateFn}`),
        isSVG
          ? [ templateLiteral, t.booleanLiteral(true) ]
          : [ templateLiteral ]
      );
    }
    
    declarators.push(t.variableDeclarator(
      id,
      templateExpression
    ));
  }
  path.node.body.unshift(t.variableDeclaration("const", declarators));
}

function getTemplateKey(result) {
  return `${!!result.isFragment},${result.template}`;
}
