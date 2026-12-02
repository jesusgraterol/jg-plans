export { checkPlan, parseMilestones, parsePlan, fingerprintPlan } from './documents/index.ts';
export type {
  ICheckResult,
  IFrontmatter,
  IMarker,
  IMilestone,
  IOverviewRow,
  IParsedMilestones,
  IParsedPlan,
  ISourceSpan,
  IHeadingSection,
  IPlanFingerprint,
} from './documents/index.ts';
export { observeCriteria } from './criteria/index.ts';
export { findErrorCodeOverlaps } from './overlaps/index.ts';
export type { IErrorCodeOverlap, IOverlapPlanReference, IOverlapPlan } from './overlaps/index.ts';
export type {
  ICriteriaObservation,
  ICriterion,
  ICriterionCoverage,
  IRetiredCriterion,
  IRetiredCriterionDefinition,
} from './criteria/index.ts';
export { ERRORS } from './errors/index.ts';
export { inspectPlan } from './files/index.ts';
export {
  createPlan,
  updatePlan,
  writePlanDocument,
  removeMilestones,
  withPlanDocumentLocks,
} from './files/index.ts';
export { preparePlanUpdate, preparePlanDocumentWrite } from './edits/index.ts';
export type { IPreparedPlanEdit, IAssignedMilestoneId } from './edits/index.ts';
export type { IDocumentRead, IPlanInspection } from './files/index.ts';
export type {
  IPlanCreation,
  IPlanUpdateResult,
  IPlanDocumentWriteResult,
  IRemoveMilestonesResult,
} from './files/index.ts';
export {
  CRITERION_RETIREMENT_STATUS_VALUES,
  MILESTONE_SIZE_VALUES,
  PRIORITY_VALUES,
  PROGRESS_VALUES,
  PLAN_STATUS_VALUES,
  PROTOCOL_VERSION,
  PROTOCOL_VERSIONS,
  CriterionIdSchema,
  CriterionRetirementStatusSchema,
  MilestoneSizeSchema,
  DiagnosticSchema,
  ErrorCodeSchema,
  ErrorCodeDeclarationSchema,
  PlanDocumentsSchema,
  PlanMetadataSchema,
  DeliverySchema,
  DeliveryMetadataSchema,
  PlanStatusSchema,
  PrioritySchema,
  ProgressSchema,
  ProtocolVersionSchema,
  ReadOptionsSchema,
  RepositoryIdSchema,
  PlanFingerprintOptionsSchema,
  PlanFingerprintSchema,
  InspectPlanOptionsSchema,
  SourceLocationSchema,
} from './protocol/index.ts';
export type {
  ICriterionRetirementStatus,
  IMilestoneSize,
  IDiagnostic,
  IErrorCode,
  IErrorCodeDeclaration,
  IPlanDocuments,
  IPlanMetadata,
  IDelivery,
  IPlanStatus,
  IPlanScopeMetadata,
  IPriority,
  IProgress,
  IProtocolVersion,
  IReadOptions,
  IRepositoryId,
  IPlanFingerprintOptions,
  IInspectPlanOptions,
  ISourceLocation,
} from './protocol/index.ts';
export {
  CreatePlanOptionsSchema,
  MilestoneSelectorSchema,
  MilestoneSetSchema,
  PlanSetSchema,
  PlanUpdateSchema,
  PlanDocumentWriteSchema,
  RemoveMilestonesSchema,
} from './protocol/index.ts';
export type {
  ICreatePlanOptions,
  IPlanUpdate,
  IPlanDocumentWrite,
  IRemoveMilestones,
} from './protocol/index.ts';
