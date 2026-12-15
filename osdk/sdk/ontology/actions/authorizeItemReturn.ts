import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace authorizeItemReturn {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    customerAcknowledged: {
      displayName: 'CustomerAcknowledged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    returnCondition: {
      displayName: 'ReturnCondition';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    returnId: {
      displayName: 'ReturnId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    returnTimestamp: {
      displayName: 'ReturnTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    safetyScreeningPassed: {
      displayName: 'SafetyScreeningPassed';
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
   * Authorizes the return of a repaired item to the customer after safety and hallmark screening completion.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly customerAcknowledged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly returnCondition: ActionParam.PrimitiveType<'string'>;

    readonly returnId: ActionParam.PrimitiveType<'string'>;

    readonly returnTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly safetyScreeningPassed: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Authorizes the return of a repaired item to the customer after safety and hallmark screening completion.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: authorizeItemReturn.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<authorizeItemReturn.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Authorizes the return of a repaired item to the customer after safety and hallmark screening completion.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [customerAcknowledged]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"string">} returnCondition
 * @param {ActionParam.PrimitiveType<"string">} returnId
 * @param {ActionParam.PrimitiveType<"timestamp">} returnTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} safetyScreeningPassed
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface authorizeItemReturn extends ActionDefinition<authorizeItemReturn.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'authorizeItemReturn';
    description: 'Authorizes the return of a repaired item to the customer after safety and hallmark screening completion.';
    displayName: 'Authorize Item Return';
    modifiedEntities: {
      ItemReturn: {
        created: true;
        modified: false;
      };
    };
    parameters: authorizeItemReturn.ParamsDefinition;
    rid: 'ri.action.authorize-item-return';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'authorize-item-return';

    signatures: authorizeItemReturn.Signatures;
  };
  apiName: 'authorizeItemReturn';
  type: 'action';
  unsanitizedApiName: 'authorize-item-return';
  osdkMetadata: typeof $osdkMetadata;
}

export const authorizeItemReturn: authorizeItemReturn = {
  apiName: 'authorizeItemReturn',
  type: 'action',
  unsanitizedApiName: 'authorize-item-return',
  osdkMetadata: $osdkMetadata,
};
