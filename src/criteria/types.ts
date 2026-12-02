import type { ISourceSpan } from '../documents/index.ts';
import type {
  ICriterionRetirementStatus,
  IDiagnostic,
  IProgress,
  IProtocolVersion,
  ISourceLocation,
} from '../protocol/index.ts';

// one criterion definition; an invalid ID stays observable as written, with a null id
export type ICriterion = {
  id: string | null;
  idText: string;
  text: string;
  location: ISourceLocation;
  range: ISourceSpan;
};

// a retired definition retains the same source observations as an active definition
export type IRetiredCriterionDefinition = ICriterion & {
  status: ICriterionRetirementStatus;
  note?: string;
};

// a retired criterion with a valid, authoritative ID
export type IRetiredCriterion = Pick<
  IRetiredCriterionDefinition,
  'text' | 'location' | 'status' | 'note'
> & { id: string };

// a valid criterion with the milestones that cover it and its derived progress
export type ICriterionCoverage = {
  id: string;
  text: string;
  location: ISourceLocation;
  milestones: { ordinal: number | null; id: string | null }[];
  progress: IProgress | null;
};

// cross-document criteria observations under the current protocol
export type ICriteriaObservation = {
  protocol: IProtocolVersion;
  criteria: ICriterionCoverage[];
  retiredCriteria?: IRetiredCriterion[];
  diagnostics: IDiagnostic[];
};
