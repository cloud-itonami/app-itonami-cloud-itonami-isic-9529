export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9529" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-952-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.repairpersonalhouseholdgoods" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9529" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 9529 Repair Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the repair lifecycle of personal and household goods (watches, jewelry, bicycles) including intake, regulatory assessment, hallmark screening, and item return." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/repair-personal-household-goods-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RepairIntake": "intakeId",
  "RegulatoryAssessment": "assessmentId",
  "HallmarkScreening": "screeningId",
  "RepairOperation": "operationId",
  "ItemReturn": "returnId",
  "RepairShopGovernor": "governorId"
} as const;
export const ACTION_BINDINGS = {
  "register-repair-intake": {
    "objectType": "RepairIntake",
    "primaryKey": "intakeId"
  },
  "perform-regulatory-assessment": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "assessmentId"
  },
  "conduct-hallmark-screening": {
    "objectType": "HallmarkScreening",
    "primaryKey": "screeningId"
  },
  "advance-repair-phase": {
    "objectType": "RepairOperation",
    "primaryKey": "operationId"
  },
  "authorize-item-return": {
    "objectType": "ItemReturn",
    "primaryKey": "returnId"
  },
  "activate-shop-governor": {
    "objectType": "RepairShopGovernor",
    "primaryKey": "governorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
