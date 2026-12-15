import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace performRegulatoryAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentId: {
      displayName: 'AssessmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assessmentTimestamp: {
      displayName: 'AssessmentTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hallmarkRequired: {
      displayName: 'HallmarkRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    intakeId: {
      displayName: 'IntakeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    jurisdiction: {
      displayName: 'Jurisdiction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    regulatoryNotes: {
      displayName: 'RegulatoryNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    safetyCompliant: {
      displayName: 'SafetyCompliant';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Executes a jurisdiction-specific consumer product safety and hallmark integrity regulatory evaluation.
   */
  export interface Params {
    readonly assessmentId: ActionParam.PrimitiveType<'string'>;

    readonly assessmentTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hallmarkRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly intakeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly jurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly regulatoryNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly safetyCompliant: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a jurisdiction-specific consumer product safety and hallmark integrity regulatory evaluation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: performRegulatoryAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<performRegulatoryAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a jurisdiction-specific consumer product safety and hallmark integrity regulatory evaluation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assessmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessmentTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} hallmarkRequired
 * @param {ActionParam.PrimitiveType<"string">} [intakeId]
 * @param {ActionParam.PrimitiveType<"string">} jurisdiction
 * @param {ActionParam.PrimitiveType<"string">} [regulatoryNotes]
 * @param {ActionParam.PrimitiveType<"boolean">} safetyCompliant
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface performRegulatoryAssessment extends ActionDefinition<performRegulatoryAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'performRegulatoryAssessment';
    description: 'Executes a jurisdiction-specific consumer product safety and hallmark integrity regulatory evaluation.';
    displayName: 'Perform Regulatory Assessment';
    modifiedEntities: {
      RegulatoryAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: performRegulatoryAssessment.ParamsDefinition;
    rid: 'ri.action.perform-regulatory-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'perform-regulatory-assessment';

    signatures: performRegulatoryAssessment.Signatures;
  };
  apiName: 'performRegulatoryAssessment';
  type: 'action';
  unsanitizedApiName: 'perform-regulatory-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const performRegulatoryAssessment: performRegulatoryAssessment = {
  apiName: 'performRegulatoryAssessment',
  type: 'action',
  unsanitizedApiName: 'perform-regulatory-assessment',
  osdkMetadata: $osdkMetadata,
};
