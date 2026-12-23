/**
 * Safe declarative data binding engine.
 * Evaluates path expressions against domain context without eval() or Function().
 */

export function getNestedValue(obj: unknown, path: string): unknown {
  if (obj === null || obj === undefined || typeof obj !== "object") {
    return undefined;
  }
  const parts = path.split(".").map((p) => p.trim()).filter(Boolean);
  let current: any = obj;

  for (const part of parts) {
    if (current === null || current === undefined) {
      return undefined;
    }
    // Support array index like projects[0] or projects.0
    const match = part.match(/^([a-zA-Z0-9_-]+)\[(\d+)\]$/);
    if (match) {
      const prop = match[1];
      const idx = parseInt(match[2], 10);
      current = current[prop];
      if (Array.isArray(current)) {
        current = current[idx];
      } else {
        return undefined;
      }
    } else {
      current = current[part];
    }
  }

  return current;
}

export function resolveBinding(
  expression: string | undefined,
  context: Record<string, any>
): any {
  if (!expression || typeof expression !== "string") {
    return expression;
  }

  const trimmed = expression.trim();

  // Support fallback operator "path.to.val || 'Literal Fallback'"
  if (trimmed.includes("||")) {
    const segments = trimmed.split("||").map((s) => s.trim());
    for (const segment of segments) {
      if ((segment.startsWith("'") && segment.endsWith("'")) || (segment.startsWith('"') && segment.endsWith('"'))) {
        return segment.slice(1, -1);
      }
      const val = resolveBinding(segment, context);
      if (val !== undefined && val !== null && val !== "") {
        return val;
      }
    }
    return undefined;
  }

  // Handle literal strings
  if ((trimmed.startsWith("'") && trimmed.endsWith("'")) || (trimmed.startsWith('"') && trimmed.endsWith('"'))) {
    return trimmed.slice(1, -1);
  }

  // Strip optional binding prefix "data:"
  const cleanPath = trimmed.replace(/^data:/, "");
  return getNestedValue(context, cleanPath);
}

export function resolvePropsWithBindings(
  props: Record<string, any> = {},
  bindings: Record<string, string> = {},
  context: Record<string, any> = {}
): Record<string, any> {
  const resolved = { ...props };

  for (const [propKey, expr] of Object.entries(bindings)) {
    const boundValue = resolveBinding(expr, context);
    if (boundValue !== undefined) {
      resolved[propKey] = boundValue;
    }
  }

  return resolved;
}
