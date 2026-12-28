import ts from 'typescript';
import { type TypeLink, renderTypeLink } from './typeLinks.js';

/** A union with more literal values than this is not listed in a table cell. */
export const MAX_LITERALS = 8;
const MAX_DEPTH = 12;

/**
 * Generic types that wrap another type without changing the values it accepts for the documentation. The cell shows
 * the wrapped type, the JSDoc of the prop says how to use it, for example with an object of responsive values.
 */
const TRANSPARENT_WRAPPERS = new Set(['NonNullable', 'Required', 'Partial', 'Readonly', 'SingleOrResponsive']);

export interface ResolvedType {
  /** Markdown for the type cell, for example `[Size dictionary][dictionary-size]`. */
  markdown: string;
  /** Links used in the cell, whose definitions the README needs. */
  links: TypeLink[];
}

interface Binding {
  node: ts.TypeNode;
  /** Bindings in force where `node` is written. */
  bindings: Bindings;
}

type Bindings = Map<string, Binding>;

interface Collected {
  links: TypeLink[];
  literals: string[];
  /** Object types, written as `object` next to the links. */
  hasObject: boolean;
  /** Part of the type that is neither a listed type nor a string literal, so the cell cannot describe it. */
  opaque: boolean;
}

const referenceName = (name: ts.EntityName): string => (ts.isIdentifier(name) ? name.text : name.right.text);

const isNullish = (node: ts.TypeNode): boolean =>
  node.kind === ts.SyntaxKind.UndefinedKeyword ||
  node.kind === ts.SyntaxKind.VoidKeyword ||
  (ts.isLiteralTypeNode(node) && node.literal.kind === ts.SyntaxKind.NullKeyword);

const stringLiterals = (type: ts.Type): string[] | null => {
  const members = type.isUnion() ? type.types : [type];

  return members.every((member) => member.isStringLiteral())
    ? members.map((member) => (member as ts.StringLiteralType).value)
    : null;
};

/**
 * Describes the type of a prop from the way it is written in the types: the names of the listed types (the
 * dictionaries and the types generated from design tokens) and the string literals it is made of. Aliases, unions,
 * and generic arguments are followed.
 *
 * @returns Markdown for the type cell, or `null` when the type is not made of listed types and literals only
 */
const describeType = (
  checker: ts.TypeChecker,
  links: Map<string, TypeLink>,
  start: ts.TypeNode,
): ResolvedType | null => {
  const found: Collected = { links: [], literals: [], hasObject: false, opaque: false };

  const visit = (node: ts.TypeNode, bindings: Bindings, depth: number): void => {
    if (depth > MAX_DEPTH) {
      found.opaque = true;

      return;
    }

    if (ts.isParenthesizedTypeNode(node)) {
      visit(node.type, bindings, depth + 1);
    } else if (ts.isUnionTypeNode(node)) {
      node.types.forEach((member) => visit(member, bindings, depth + 1));
    } else if (ts.isConditionalTypeNode(node)) {
      visit(node.trueType, bindings, depth + 1);
      visit(node.falseType, bindings, depth + 1);
    } else if (isNullish(node)) {
      // `undefined`, `void`, and `null` are not shown, like the optional marker.
    } else if (ts.isLiteralTypeNode(node) && ts.isStringLiteral(node.literal)) {
      found.literals.push(node.literal.text);
    } else if (ts.isTypeReferenceNode(node)) {
      visitReference(node, bindings, depth);
    } else {
      visitOther(node);
    }
  };

  const visitReference = (node: ts.TypeReferenceNode, bindings: Bindings, depth: number): void => {
    const name = referenceName(node.typeName);
    const bound = ts.isIdentifier(node.typeName) ? bindings.get(name) : undefined;
    const link = links.get(name);

    if (bound) {
      visit(bound.node, bound.bindings, depth + 1);

      return;
    }

    const [wrapped] = node.typeArguments ?? [];

    if (wrapped && TRANSPARENT_WRAPPERS.has(name) && !links.has(name)) {
      visit(wrapped, bindings, depth + 1);

      return;
    }

    if (link) {
      found.links.push(link);

      return;
    }

    let symbol = checker.getSymbolAtLocation(node.typeName);

    if (symbol && symbol.flags & ts.SymbolFlags.Alias) {
      symbol = checker.getAliasedSymbol(symbol);
    }

    if (symbol && symbol.flags & ts.SymbolFlags.TypeParameter) {
      // A generic parameter of the component, such as the custom colors, has no value in the documentation.
      return;
    }

    const alias = symbol?.declarations?.find(ts.isTypeAliasDeclaration);

    if (!alias) {
      found.opaque = true;

      return;
    }

    const inner: Bindings = new Map();

    alias.typeParameters?.forEach((parameter, index) => {
      const argument = node.typeArguments?.[index];

      if (argument) {
        inner.set(parameter.name.text, { node: argument, bindings });
      }
    });

    visit(alias.type, inner, depth + 1);
  };

  const visitOther = (node: ts.TypeNode): void => {
    if (ts.isTypeLiteralNode(node) || ts.isMappedTypeNode(node)) {
      found.hasObject = true;

      return;
    }

    const values = stringLiterals(checker.getTypeFromTypeNode(node));

    if (values) {
      found.literals.push(...values);
    } else {
      found.opaque = true;
    }
  };

  visit(start, new Map(), 0);

  const uniqueLinks = [...new Map(found.links.map((link) => [link.text, link])).values()];
  const literals = [...new Set(found.literals)];

  if (found.opaque || (uniqueLinks.length === 0 && (literals.length === 0 || literals.length > MAX_LITERALS))) {
    return null;
  }

  return {
    markdown: [
      ...uniqueLinks.map(renderTypeLink),
      ...literals.map((value) => `\`${value}\``),
      ...(found.hasObject ? ['`object`'] : []),
    ].join(' \\| '),
    links: uniqueLinks,
  };
};

const findPropsType = (file: ts.SourceFile): ts.TypeNode | undefined => {
  let found: ts.TypeNode | undefined;

  const find = (node: ts.Node): void => {
    // Only function values: an index signature such as `[key: string]: T` is function-like too, but it is not a component.
    const isFunctionValue = ts.isArrowFunction(node) || ts.isFunctionExpression(node) || ts.isFunctionDeclaration(node);

    if (!found && isFunctionValue && node.parameters[0]?.type) {
      found = node.parameters[0].type;

      return;
    }

    ts.forEachChild(node, find);
  };

  find(file);

  return found;
};

/**
 * Describes the types of the props of a component, as far as they are made of listed types and string literals.
 *
 * @param file Source file with a function whose first parameter is the props type
 * @param options Compiler options of the package that the types come from
 * @param links Links by the name of the type they document
 * @returns The description by prop name, only for the props that can be described
 */
export const resolvePropTypes = (
  file: string,
  options: ts.CompilerOptions,
  links: Map<string, TypeLink>,
): Map<string, ResolvedType> => {
  const program = ts.createProgram({ rootNames: [file], options });
  const checker = program.getTypeChecker();
  const source = program.getSourceFile(file);
  const typeNode = source && findPropsType(source);
  const resolved = new Map<string, ResolvedType>();

  if (!typeNode) {
    return resolved;
  }

  checker.getPropertiesOfType(checker.getTypeFromTypeNode(typeNode)).forEach((property) => {
    const declaration = property.declarations?.find(ts.isPropertySignature);

    if (declaration?.type) {
      const description = describeType(checker, links, declaration.type);

      if (description) {
        resolved.set(property.name, description);
      }
    }
  });

  return resolved;
};

/** Reads the compiler options of a `tsconfig.json`. */
export const readCompilerOptions = (tsconfig: string): ts.CompilerOptions => {
  const { config } = ts.readConfigFile(tsconfig, ts.sys.readFile);

  return ts.parseJsonConfigFileContent(config, ts.sys, tsconfig.replace(/[^/]+$/, '')).options;
};
