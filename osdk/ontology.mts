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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9529 under ADR-2608130100 and ADR-0093.",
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

export const objRepairIntake = defineObject({
  apiName: "RepairIntake",
  displayName: "Repair Intake Record",
  pluralDisplayName: "Repair Intake Records",
  description: "Tracks the initial intake of a personal or household good submitted for repair, including item description, condition assessment, and customer authorization.",
  primaryKeyPropertyApiName: "intakeId",
  titlePropertyApiName: "intakeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    intakeId: str(),
    itemDescription: str(),
    itemCategory: str(),
    conditionAssessment: str(),
    intakeTimestamp: ts(),
    customerAuthorized: bool(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "Per-jurisdiction consumer-product-safety and precious-metal hallmark-integrity regulatory evaluation for a repair item.",
  primaryKeyPropertyApiName: "assessmentId",
  titlePropertyApiName: "assessmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assessmentId: str(),
    jurisdiction: str(),
    safetyCompliant: bool(),
    hallmarkRequired: bool(),
    assessmentTimestamp: ts(),
    regulatoryNotes: str(),
    intakeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHallmarkScreening = defineObject({
  apiName: "HallmarkScreening",
  displayName: "Hallmark Integrity Screening",
  pluralDisplayName: "Hallmark Integrity Screenings",
  description: "Post-repair screening to verify precious metal hallmark integrity and compliance.",
  primaryKeyPropertyApiName: "screeningId",
  titlePropertyApiName: "screeningId",
  implementsInterfaces: interfaceMapping,
  properties: {
    screeningId: str(),
    hallmarkPresent: bool(),
    hallmarkGrade: str(),
    screeningTimestamp: ts(),
    integrityScore: dbl(),
    screeningResult: str(),
    assessmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepairOperation = defineObject({
  apiName: "RepairOperation",
  displayName: "Repair Operation",
  pluralDisplayName: "Repair Operations",
  description: "The actual repair work performed on an item, tracking phases, labor, and completion status.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    phaseName: str(),
    laborHours: dbl(),
    partsUsed: int(),
    startedAt: ts(),
    completedAt: ts(),
    operationStatus: str(),
    intakeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objItemReturn = defineObject({
  apiName: "ItemReturn",
  displayName: "Item Return Record",
  pluralDisplayName: "Item Return Records",
  description: "Tracks the final return of a repaired item to the customer, including post-repair safety screening results and return authorization.",
  primaryKeyPropertyApiName: "returnId",
  titlePropertyApiName: "returnId",
  implementsInterfaces: interfaceMapping,
  properties: {
    returnId: str(),
    safetyScreeningPassed: bool(),
    returnTimestamp: ts(),
    returnCondition: str(),
    customerAcknowledged: bool(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepairShopGovernor = defineObject({
  apiName: "RepairShopGovernor",
  displayName: "Repair Shop Governor",
  pluralDisplayName: "Repair Shop Governors",
  description: "The governing entity for a repair shop, enforcing ISIC 9529 compliance, data sovereignty, and operational policies.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    shopName: str(),
    isicCode: str(),
    dataSovereigntyEnabled: bool(),
    licenseType: str(),
    maturityLevel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIntakeHasAssessment = defineLink({
  apiName: "intakeHasAssessment",
  one: {
    object: objRepairIntake,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "intakeRecord",
      displayName: "intakeRecord",
      pluralDisplayName: "intakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "intakeId",
});

export const linkAssessmentTriggersScreening = defineLink({
  apiName: "assessmentTriggersScreening",
  one: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "screenings",
      displayName: "screenings",
      pluralDisplayName: "screenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHallmarkScreening,
    metadata: {
      apiName: "assessmentRecord",
      displayName: "assessmentRecord",
      pluralDisplayName: "assessmentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assessmentId",
});

export const linkIntakeDrivesOperation = defineLink({
  apiName: "intakeDrivesOperation",
  one: {
    object: objRepairIntake,
    metadata: {
      apiName: "operations",
      displayName: "operations",
      pluralDisplayName: "operations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairOperation,
    metadata: {
      apiName: "intakeRecord",
      displayName: "intakeRecord",
      pluralDisplayName: "intakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "intakeId",
});

export const linkOperationLeadsToReturn = defineLink({
  apiName: "operationLeadsToReturn",
  one: {
    object: objRepairOperation,
    metadata: {
      apiName: "returns",
      displayName: "returns",
      pluralDisplayName: "returns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objItemReturn,
    metadata: {
      apiName: "operationRecord",
      displayName: "operationRecord",
      pluralDisplayName: "operationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkGovernorOverseesIntake = defineLink({
  apiName: "governorOverseesIntake",
  one: {
    object: objRepairShopGovernor,
    metadata: {
      apiName: "intakes",
      displayName: "intakes",
      pluralDisplayName: "intakes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairIntake,
    metadata: {
      apiName: "governingShop",
      displayName: "governingShop",
      pluralDisplayName: "governingShop",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const actionRegisterRepairIntake = defineCreateObjectAction({
  objectType: objRepairIntake,
  apiName: "register-repair-intake",
  displayName: "Register Repair Intake",
  description: "Creates a new repair intake record when a personal or household good is submitted for repair.",
  status: "active",
  parameterConfiguration: {
    intakeId: reqStr(),
    itemDescription: reqStr(),
    itemCategory: reqStr(),
    conditionAssessment: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPerformRegulatoryAssessment = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "perform-regulatory-assessment",
  displayName: "Perform Regulatory Assessment",
  description: "Executes a jurisdiction-specific consumer product safety and hallmark integrity regulatory evaluation.",
  status: "active",
  parameterConfiguration: {
    assessmentId: reqStr(),
    jurisdiction: reqStr(),
    safetyCompliant: reqBool(),
    hallmarkRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductHallmarkScreening = defineCreateObjectAction({
  objectType: objHallmarkScreening,
  apiName: "conduct-hallmark-screening",
  displayName: "Conduct Hallmark Screening",
  description: "Performs post-repair precious metal hallmark integrity screening on a repaired item.",
  status: "active",
  parameterConfiguration: {
    screeningId: reqStr(),
    hallmarkPresent: reqBool(),
    hallmarkGrade: reqStr(),
    screeningTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceRepairPhase = defineCreateObjectAction({
  objectType: objRepairOperation,
  apiName: "advance-repair-phase",
  displayName: "Advance Repair Phase",
  description: "Moves a repair operation to the next phase (diagnosis, disassembly, repair, reassembly, testing).",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    phaseName: reqStr(),
    laborHours: reqDbl(),
    partsUsed: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuthorizeItemReturn = defineCreateObjectAction({
  objectType: objItemReturn,
  apiName: "authorize-item-return",
  displayName: "Authorize Item Return",
  description: "Authorizes the return of a repaired item to the customer after safety and hallmark screening completion.",
  status: "active",
  parameterConfiguration: {
    returnId: reqStr(),
    safetyScreeningPassed: reqBool(),
    returnTimestamp: reqTs(),
    returnCondition: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateShopGovernor = defineCreateObjectAction({
  objectType: objRepairShopGovernor,
  apiName: "activate-shop-governor",
  displayName: "Activate Shop Governor",
  description: "Activates a repair shop governor to enforce ISIC 9529 compliance and data sovereignty policies.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    shopName: reqStr(),
    isicCode: reqStr(),
    dataSovereigntyEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
