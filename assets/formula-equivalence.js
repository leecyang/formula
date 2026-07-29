const FUNCTION_NAMES = new Set([
  "sin", "cos", "tan", "cot", "sec", "csc", "arcsin", "arctan",
  "ln", "exp", "sqrt", "root", "abs", "o",
]);

const IDENTIFIER_NAMES = [
  "arcsin", "arctan", "alpha", "sqrt", "root", "abs", "exp",
  "sin", "cos", "tan", "cot", "sec", "csc", "ln", "pi", "o",
];

function readBalanced(source, start, open, close) {
  if (source[start] !== open) return null;
  let depth = 1;
  for (let index = start + 1; index < source.length; index += 1) {
    if (source[index] === open) depth += 1;
    if (source[index] === close) depth -= 1;
    if (depth === 0) return { value: source.slice(start + 1, index), end: index + 1 };
  }
  return null;
}

function readLatexArgument(source, start) {
  let index = start;
  while (/\s/.test(source[index] ?? "")) index += 1;
  if (source[index] === "{") return readBalanced(source, index, "{", "}");
  if (source[index] === "\\") {
    let match = source.slice(index + 1).match(/^[A-Za-z]+|^./);
    if (!match) return null;
    return { value: `\\${match[0]}`, end: index + match[0].length + 1 };
  }
  if (index >= source.length) return null;
  return { value: source[index], end: index + 1 };
}

function latexToPlain(input) {
  let source = String(input).toLowerCase().replace(/[−–—]/g, "-").replace(/\$/g, "");

  function convert(fragment) {
    let output = "";
    let absoluteOpen = false;

    for (let index = 0; index < fragment.length; ) {
      let character = fragment[index];
      if (character === "\\") {
        let match = fragment.slice(index + 1).match(/^[A-Za-z]+|^./);
        if (!match) return null;
        let command = match[0];
        index += command.length + 1;

        if (["left", "right", "displaystyle", "textstyle"].includes(command)) continue;
        if ([",", "!", ";", ":", "quad", "qquad"].includes(command)) continue;
        if (["cdot", "times"].includes(command)) {
          output += "*";
          continue;
        }
        if (["frac", "dfrac", "tfrac"].includes(command)) {
          let numerator = readLatexArgument(fragment, index);
          if (!numerator) return null;
          let denominator = readLatexArgument(fragment, numerator.end);
          if (!denominator) return null;
          let numeratorText = convert(numerator.value);
          let denominatorText = convert(denominator.value);
          if (numeratorText == null || denominatorText == null) return null;
          output += `((${numeratorText})/(${denominatorText}))`;
          index = denominator.end;
          continue;
        }
        if (command === "sqrt") {
          let rootIndex = null;
          while (/\s/.test(fragment[index] ?? "")) index += 1;
          if (fragment[index] === "[") {
            rootIndex = readBalanced(fragment, index, "[", "]");
            if (!rootIndex) return null;
            index = rootIndex.end;
          }
          let radicand = readLatexArgument(fragment, index);
          if (!radicand) return null;
          let radicandText = convert(radicand.value);
          let rootIndexText = rootIndex ? convert(rootIndex.value) : null;
          if (radicandText == null || (rootIndex && rootIndexText == null)) return null;
          output += rootIndex
            ? ` root((${radicandText}),(${rootIndexText})) `
            : ` sqrt((${radicandText})) `;
          index = radicand.end;
          continue;
        }
        if (["operatorname", "mathrm", "mathbf", "mathit", "mathbb"].includes(command)) {
          let argument = readLatexArgument(fragment, index);
          if (!argument) return null;
          let argumentText = convert(argument.value);
          if (argumentText == null) return null;
          output += ` ${argumentText} `;
          index = argument.end;
          continue;
        }
        if (command === "alpha") {
          output += " alpha ";
          continue;
        }
        if (command === "infty") {
          output += " infinity ";
          continue;
        }
        output += ` ${command} `;
        continue;
      }

      if (character === "{") {
        let group = readBalanced(fragment, index, "{", "}");
        if (!group) return null;
        let groupText = convert(group.value);
        if (groupText == null) return null;
        output += `( ${groupText} )`;
        index = group.end;
        continue;
      }
      if (character === "|") {
        output += absoluteOpen ? ")" : " abs(";
        absoluteOpen = !absoluteOpen;
        index += 1;
        continue;
      }
      output += character === "α" ? " alpha " : character;
      index += 1;
    }
    return absoluteOpen ? null : output;
  }
  return convert(source);
}

function tokenizeFormula(input) {
  let plain = latexToPlain(input);
  if (plain == null) return null;
  let tokens = [];
  for (let index = 0; index < plain.length; ) {
    let character = plain[index];
    if (/\s/.test(character)) {
      index += 1;
      continue;
    }
    let number = plain.slice(index).match(/^(?:\d+(?:\.\d*)?|\.\d+)/);
    if (number) {
      tokens.push({ type: "number", value: Number(number[0]) });
      index += number[0].length;
      continue;
    }
    let identifier = IDENTIFIER_NAMES.find((name) => plain.startsWith(name, index));
    if (identifier) {
      tokens.push({ type: "identifier", value: identifier });
      index += identifier.length;
      continue;
    }
    if (/[a-z]/i.test(character)) {
      tokens.push({ type: "identifier", value: character.toLowerCase() });
      index += 1;
      continue;
    }
    if ("+-*/^!(),".includes(character)) {
      tokens.push({ type: character, value: character });
      index += 1;
      continue;
    }
    return null;
  }
  return tokens;
}

function parseFormula(input) {
  let tokens = tokenizeFormula(input);
  if (!tokens) return null;
  let index = 0;
  let peek = () => tokens[index];
  let take = (type) => {
    if (peek()?.type !== type) return null;
    return tokens[index++];
  };
  let startsPrimary = (token) => token && ["number", "identifier", "("].includes(token.type);

  function parseSum() {
    let node = parseProduct();
    if (!node) return null;
    while (peek()?.type === "+" || peek()?.type === "-") {
      let operator = tokens[index++].type;
      let right = parseProduct();
      if (!right) return null;
      node = { type: operator === "+" ? "add" : "subtract", left: node, right };
    }
    return node;
  }

  function parseProduct() {
    let node = parseUnary();
    if (!node) return null;
    while (peek()?.type === "*" || peek()?.type === "/" || startsPrimary(peek())) {
      let operator = peek()?.type;
      if (operator === "*" || operator === "/") index += 1;
      else operator = "*";
      let right = parseUnary();
      if (!right) return null;
      node = { type: operator === "*" ? "multiply" : "divide", left: node, right };
    }
    return node;
  }

  function parseUnary() {
    if (take("+")) return parseUnary();
    if (take("-")) {
      let value = parseUnary();
      return value ? { type: "negate", value } : null;
    }
    return parsePower();
  }

  function parsePower() {
    let node = parsePostfix();
    if (!node) return null;
    if (take("^")) {
      let exponent = parseUnary();
      if (!exponent) return null;
      node = { type: "power", left: node, right: exponent };
    }
    return node;
  }

  function parsePostfix() {
    let node = parsePrimary();
    if (!node) return null;
    while (take("!")) node = { type: "factorial", value: node };
    return node;
  }

  function parsePrimary() {
    let number = take("number");
    if (number) return { type: "number", value: number.value };
    let identifier = take("identifier");
    if (identifier) {
      if (!FUNCTION_NAMES.has(identifier.value)) {
        return { type: "variable", name: identifier.value };
      }
      let args = [];
      if (take("(")) {
        if (peek()?.type !== ")") {
          do {
            let argument = parseSum();
            if (!argument) return null;
            args.push(argument);
          } while (take(","));
        }
        if (!take(")")) return null;
      } else {
        let argument = parsePower();
        if (!argument) return null;
        args.push(argument);
      }
      return { type: "function", name: identifier.value, args };
    }
    if (take("(")) {
      let node = parseSum();
      if (!node || !take(")")) return null;
      return node;
    }
    return null;
  }

  let expression = parseSum();
  return expression && index === tokens.length ? expression : null;
}

function factorial(value) {
  if (!Number.isInteger(value) || value < 0 || value > 20) return NaN;
  let result = 1;
  for (let number = 2; number <= value; number += 1) result *= number;
  return result;
}

function evaluateFormula(node, scope) {
  if (!node) return NaN;
  switch (node.type) {
    case "number": return node.value;
    case "variable":
      if (node.name === "e") return Math.E;
      if (node.name === "pi") return Math.PI;
      if (node.name === "infinity") return Infinity;
      return scope[node.name] ?? NaN;
    case "add": return evaluateFormula(node.left, scope) + evaluateFormula(node.right, scope);
    case "subtract": return evaluateFormula(node.left, scope) - evaluateFormula(node.right, scope);
    case "multiply": return evaluateFormula(node.left, scope) * evaluateFormula(node.right, scope);
    case "divide": return evaluateFormula(node.left, scope) / evaluateFormula(node.right, scope);
    case "power": return Math.pow(evaluateFormula(node.left, scope), evaluateFormula(node.right, scope));
    case "negate": return -evaluateFormula(node.value, scope);
    case "factorial": return factorial(evaluateFormula(node.value, scope));
    case "function": {
      let values = node.args.map((argument) => evaluateFormula(argument, scope));
      if (values.some((value) => !Number.isFinite(value))) return NaN;
      switch (node.name) {
        case "sin": return Math.sin(values[0]);
        case "cos": return Math.cos(values[0]);
        case "tan": return Math.tan(values[0]);
        case "cot": return 1 / Math.tan(values[0]);
        case "sec": return 1 / Math.cos(values[0]);
        case "csc": return 1 / Math.sin(values[0]);
        case "arcsin": return Math.asin(values[0]);
        case "arctan": return Math.atan(values[0]);
        case "ln": return Math.log(values[0]);
        case "exp": return Math.exp(values[0]);
        case "sqrt": return Math.sqrt(values[0]);
        case "root": return Math.pow(values[0], 1 / values[1]);
        case "abs": return Math.abs(values[0]);
        case "o": return scope.oScale * values[0];
        default: return NaN;
      }
    }
    default: return NaN;
  }
}

function containsVariable(node, name) {
  if (!node) return false;
  if (node.type === "variable") return node.name === name;
  if (node.value && typeof node.value === "object" && containsVariable(node.value, name)) return true;
  if (containsVariable(node.left, name) || containsVariable(node.right, name)) return true;
  return node.args?.some((argument) => containsVariable(argument, name)) ?? false;
}

const SAMPLE_SCOPES = [
  { x: 0.17, a: 1.7, n: 3, alpha: 0.6, c: 0.73, oScale: 0.113 },
  { x: 0.43, a: 2.4, n: 4, alpha: -0.7, c: -1.2, oScale: -0.23 },
  { x: 0.81, a: 3.1, n: 5, alpha: 1.8, c: 2.2, oScale: 0.37 },
  { x: -0.24, a: 2.2, n: 3, alpha: 1.2, c: -0.41, oScale: 0.19 },
  { x: 3.4, a: 1.2, n: 4, alpha: -1.3, c: 1.4, oScale: -0.31 },
  { x: -3.1, a: 1.1, n: 5, alpha: 0.8, c: -2.1, oScale: 0.29 },
  { x: 2.6, a: 0.9, n: 3, alpha: 2.1, c: 0.34, oScale: -0.17 },
];

function nearlyEqual(left, right, tolerance) {
  return Number.isFinite(left) && Number.isFinite(right) &&
    Math.abs(left - right) <= tolerance * Math.max(1, Math.abs(left), Math.abs(right));
}

function derivativeAt(node, scope) {
  let step = 1e-5 * Math.max(1, Math.abs(scope.x));
  let left = evaluateFormula(node, { ...scope, x: scope.x - step });
  let right = evaluateFormula(node, { ...scope, x: scope.x + step });
  return (right - left) / (2 * step);
}

function numericallyEquivalent(left, right, compareDerivatives) {
  let matches = 0;
  for (let scope of SAMPLE_SCOPES) {
    let leftValue = compareDerivatives ? derivativeAt(left, scope) : evaluateFormula(left, scope);
    let rightValue = compareDerivatives ? derivativeAt(right, scope) : evaluateFormula(right, scope);
    let leftFinite = Number.isFinite(leftValue);
    let rightFinite = Number.isFinite(rightValue);
    if (leftFinite !== rightFinite) return false;
    if (!leftFinite) continue;
    if (!nearlyEqual(leftValue, rightValue, compareDerivatives ? 2e-5 : 2e-7)) return false;
    matches += 1;
  }
  return matches >= 3;
}

export function formulasAreEquivalent(expected, actual, options = {}) {
  let expectedAst = parseFormula(expected);
  let actualAst = parseFormula(actual);
  if (!expectedAst || !actualAst) return false;
  if (options.compareDerivatives) {
    if (containsVariable(expectedAst, "c") && !containsVariable(actualAst, "c")) return false;
    return numericallyEquivalent(expectedAst, actualAst, true);
  }
  return numericallyEquivalent(expectedAst, actualAst, false);
}

export const formulaEquivalenceInternals = { latexToPlain, parseFormula, evaluateFormula };
