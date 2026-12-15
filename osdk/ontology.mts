import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-1341 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objChildCareFacility = defineObject({
  apiName: "ChildCareFacility",
  displayName: "Child Care Facility",
  pluralDisplayName: "Child Care Facilitys",
  description: "A licensed child care facility managed by the independent practice, containing physical spaces, staffing allocations, and safety zones.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityCode: str(),
    facilityName: str(),
    capacity: int(),
    licenseExpiry: ts(),
    isLicensed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyChecklistRecord = defineObject({
  apiName: "SafetyChecklistRecord",
  displayName: "Safety Checklist Record",
  pluralDisplayName: "Safety Checklist Records",
  description: "A single safety inspection record produced by the facility-walkthrough robot during a routine or triggered inspection cycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionId: str(),
    inspectionTimestamp: ts(),
    complianceScore: dbl(),
    findingsCount: int(),
    isPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStaffingAllocation = defineObject({
  apiName: "StaffingAllocation",
  displayName: "Staffing Allocation",
  pluralDisplayName: "Staffing Allocations",
  description: "A record of staff-to-child ratio assignments for a given time period at a facility, gated by governor approval for exceptions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    allocationId: str(),
    staffCount: int(),
    childCount: int(),
    ratioValue: dbl(),
    isExceptionApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyInventoryItem = defineObject({
  apiName: "SupplyInventoryItem",
  displayName: "Supply Inventory Item",
  pluralDisplayName: "Supply Inventory Items",
  description: "A tracked supply item within a facility, monitored and restocked by the walkthrough robot under actor-proposed replenishment actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemName: str(),
    currentStock: int(),
    reorderThreshold: int(),
    lastRestockTimestamp: ts(),
    isCritical: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyIncident = defineObject({
  apiName: "SafetyIncident",
  displayName: "Safety Incident",
  pluralDisplayName: "Safety Incidents",
  description: "A recorded safety incident at a facility, requiring human sign-off for resolution and governor review for severity classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    incidentId: str(),
    incidentTimestamp: ts(),
    severityLevel: str(),
    resolvedTimestamp: ts(),
    requiresHumanSignoff: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorApprovalRecord = defineObject({
  apiName: "GovernorApprovalRecord",
  displayName: "Governor Approval Record",
  pluralDisplayName: "Governor Approval Records",
  description: "An audit-ledger entry recording a governor decision to approve or reject a proposed action, ensuring independent oversight of high-risk operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    approvalId: str(),
    decisionTimestamp: ts(),
    decisionOutcome: str(),
    actionCategory: str(),
    isAuditLedgerEntry: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFacilityHasSafetyChecklist = defineLink({
  apiName: "facilityHasSafetyChecklist",
  one: {
    object: objChildCareFacility,
    metadata: {
      apiName: "childRecords",
      displayName: "childRecords",
      pluralDisplayName: "childRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyChecklistRecord,
    metadata: {
      apiName: "parentRecord",
      displayName: "parentRecord",
      pluralDisplayName: "parentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFacilityHasStaffingAllocation = defineLink({
  apiName: "facilityHasStaffingAllocation",
  one: {
    object: objChildCareFacility,
    metadata: {
      apiName: "childRecordsViaFacilityHasStaffingAllocation",
      displayName: "childRecordsViaFacilityHasStaffingAllocation",
      pluralDisplayName: "childRecordsViaFacilityHasStaffingAllocation",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStaffingAllocation,
    metadata: {
      apiName: "parentRecord",
      displayName: "parentRecord",
      pluralDisplayName: "parentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFacilityContainsSupplyItem = defineLink({
  apiName: "facilityContainsSupplyItem",
  one: {
    object: objChildCareFacility,
    metadata: {
      apiName: "childRecordsViaFacilityContainsSupplyItem",
      displayName: "childRecordsViaFacilityContainsSupplyItem",
      pluralDisplayName: "childRecordsViaFacilityContainsSupplyItem",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyInventoryItem,
    metadata: {
      apiName: "parentRecord",
      displayName: "parentRecord",
      pluralDisplayName: "parentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyChecklistTriggeredIncident = defineLink({
  apiName: "safetyChecklistTriggeredIncident",
  one: {
    object: objSafetyChecklistRecord,
    metadata: {
      apiName: "childRecords",
      displayName: "childRecords",
      pluralDisplayName: "childRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyIncident,
    metadata: {
      apiName: "parentRecord",
      displayName: "parentRecord",
      pluralDisplayName: "parentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorApprovedAction = defineLink({
  apiName: "governorApprovedAction",
  one: {
    object: objGovernorApprovalRecord,
    metadata: {
      apiName: "childRecords",
      displayName: "childRecords",
      pluralDisplayName: "childRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyIncident,
    metadata: {
      apiName: "parentRecordRef5",
      displayName: "parentRecordRef5",
      pluralDisplayName: "parentRecordRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRunSafetyWalkthrough = defineCreateObjectAction({
  objectType: objSafetyChecklistRecord,
  apiName: "run-safety-walkthrough",
  displayName: "Run Safety Walkthrough",
  description: "Dispatches the facility-walkthrough robot to perform a safety-checklist inspection at the target facility and creates a new inspection record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionId: reqStr(),
    inspectionTimestamp: reqTs(),
    complianceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeSupplyRestock = defineCreateObjectAction({
  objectType: objSupplyInventoryItem,
  apiName: "propose-supply-restock",
  displayName: "Propose Supply Restock",
  description: "The actor proposes a restocking action for a supply item that has fallen below its reorder threshold, pending governor review if the item is safety-critical.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemName: reqStr(),
    currentStock: reqInt(),
    reorderThreshold: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveStaffingException = defineCreateObjectAction({
  objectType: objStaffingAllocation,
  apiName: "approve-staffing-exception",
  displayName: "Approve Staffing Exception",
  description: "Requires human sign-off and governor approval to grant a temporary staff-to-child ratio exception for the specified allocation period.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    allocationId: reqStr(),
    staffCount: reqInt(),
    childCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveSafetyIncident = defineCreateObjectAction({
  objectType: objSafetyIncident,
  apiName: "resolve-safety-incident",
  displayName: "Resolve Safety Incident",
  description: "Marks a safety incident as resolved, requiring human sign-off for high and safety-critical severity levels.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentId: reqStr(),
    incidentTimestamp: reqTs(),
    severityLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorApprovalRecord,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Commits a governor approval or rejection decision to the immutable audit ledger for a gated action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    approvalId: reqStr(),
    decisionTimestamp: reqTs(),
    decisionOutcome: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
