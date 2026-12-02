// a criterion definition: up to three spaces, a list marker, spacing, an AC- ID, and a colon
export const DEFINITION_PATTERN = /^( {0,3})(?:[-*+]|\d{1,9}[.)])[ \t]+(AC-[^\s:]*):(.*)$/;

// a retired criterion uses a qualifier between its ID and colon
export const QUALIFIED_DEFINITION_PATTERN =
  /^( {0,3})(?:[-*+]|\d{1,9}[.)])[ \t]+(AC-[^\s:]*)[ \t]+\(([^()]*)\):(.*)$/;

// the optional final continuation line on a retired criterion
export const RETIREMENT_NOTE_MARKER = '**Note:**';

// a list item at any indentation, which ends a criterion's continuation text
export const LIST_ITEM_PATTERN = /^[ \t]*(?:[-*+]|\d{1,9}[.)])(?:[ \t]|$)/;

// an ATX heading, which ends a criterion's continuation text
export const HEADING_PATTERN = /^ {0,3}#{1,6}(?:[ \t]|$)/;

// the coverage line prefix inside a milestone
export const COVERAGE_MARKER = '**Acceptance criteria:**';
