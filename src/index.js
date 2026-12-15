import SyntaxJSX from "@babel/plugin-syntax-jsx";
import config from "./config";
import { transformJSX } from "./shared/transform";
import { preprocess, postprocess } from "./shared/program";

export default (_, { customAttributes = {}, builtIns, ...opts } = {}) => {
  Object.assign(config, opts);
  config.customAttributes = new Map(
    Object.entries( customAttributes ).map( ( [ attribute, setter ] ) => {
      if (typeof setter === "string") {
        return [ attribute, {
          module: config.moduleName,
          setter
        } ];
      }
      return [ attribute, setter ];
    } )
  );
  config.builtIns = new Set( builtIns );
  
  return {
    name: "JSX DOM Expressions",
    inherits: SyntaxJSX.default,
    visitor: {
      JSXElement: transformJSX,
      JSXFragment: transformJSX,
      Program: {
        enter: preprocess,
        exit: postprocess
      }
    }
  };
};
