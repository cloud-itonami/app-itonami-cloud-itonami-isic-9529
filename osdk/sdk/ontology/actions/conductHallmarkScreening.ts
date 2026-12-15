import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductHallmarkScreening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentId: {
      displayName: 'AssessmentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    hallmarkGrade: {
      displayName: 'HallmarkGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hallmarkPresent: {
      displayName: 'HallmarkPresent';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    integrityScore: {
      displayName: 'IntegrityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    screeningId: {
      displayName: 'ScreeningId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    screeningResult: {
      displayName: 'ScreeningResult';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    screeningTimestamp: {
      displayName: 'ScreeningTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Performs post-repair precious metal hallmark integrity screening on a repaired item.
   */
  export interface Params {
    readonly assessmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hallmarkGrade: ActionParam.PrimitiveType<'string'>;

    readonly hallmarkPresent: ActionParam.PrimitiveType<'boolean'>;

    readonly integrityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly screeningId: ActionParam.PrimitiveType<'string'>;

    readonly screeningResult?: ActionParam.PrimitiveType<'string'> | null;

    readonly screeningTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Performs post-repair precious metal hallmark integrity screening on a repaired item.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductHallmarkScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductHallmarkScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Performs post-repair precious metal hallmark integrity screening on a repaired item.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assessmentId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hallmarkGrade
 * @param {ActionParam.PrimitiveType<"boolean">} hallmarkPresent
 * @param {ActionParam.PrimitiveType<"double">} [integrityScore]
 * @param {ActionParam.PrimitiveType<"string">} screeningId
 * @param {ActionParam.PrimitiveType<"string">} [screeningResult]
 * @param {ActionParam.PrimitiveType<"timestamp">} screeningTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductHallmarkScreening extends ActionDefinition<conductHallmarkScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductHallmarkScreening';
    description: 'Performs post-repair precious metal hallmark integrity screening on a repaired item.';
    displayName: 'Conduct Hallmark Screening';
    modifiedEntities: {
      HallmarkScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: conductHallmarkScreening.ParamsDefinition;
    rid: 'ri.action.conduct-hallmark-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-hallmark-screening';

    signatures: conductHallmarkScreening.Signatures;
  };
  apiName: 'conductHallmarkScreening';
  type: 'action';
  unsanitizedApiName: 'conduct-hallmark-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductHallmarkScreening: conductHallmarkScreening = {
  apiName: 'conductHallmarkScreening',
  type: 'action',
  unsanitizedApiName: 'conduct-hallmark-screening',
  osdkMetadata: $osdkMetadata,
};
