import { appendTemplates } from "../dom/template";

export function preprocess(program) {
  const programData = program.scope.data;
  programData.templates = new Map();
  programData.imports = new Set();
}

export function postprocess(program) {
  const { templates } = program.scope.data;
  if( templates.size > 0 ) {
    appendTemplates(program, templates);
  }
}
