export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1341" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-134-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.childcareservicesmanagement" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1341" as const;
export const ONTOLOGY_DISPLAY_NAME = "Child Care Services Management Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent child care services management practice where a facility-walkthrough robot performs safety-checklist inspection and supply-restocking under a governor-gated actor," as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/child-care-services-management-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ChildCareFacility": "entityId",
  "SafetyChecklistRecord": "entityId",
  "StaffingAllocation": "entityId",
  "SupplyInventoryItem": "entityId",
  "SafetyIncident": "entityId",
  "GovernorApprovalRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "run-safety-walkthrough": {
    "objectType": "SafetyChecklistRecord",
    "primaryKey": "entityId"
  },
  "propose-supply-restock": {
    "objectType": "SupplyInventoryItem",
    "primaryKey": "entityId"
  },
  "approve-staffing-exception": {
    "objectType": "StaffingAllocation",
    "primaryKey": "entityId"
  },
  "resolve-safety-incident": {
    "objectType": "SafetyIncident",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorApprovalRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
