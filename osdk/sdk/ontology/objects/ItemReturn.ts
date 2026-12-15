import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RepairOperation } from './RepairOperation.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ItemReturn {
  export type PropertyKeys =
    | 'createdAt'
    | 'customerAcknowledged'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'operationId'
    | 'returnCondition'
    | 'returnId'
    | 'returnTimestamp'
    | 'safetyScreeningPassed'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly operationRecord: $SingleLinkAccessor<RepairOperation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CustomerAcknowledged'
     */
    readonly customerAcknowledged: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationId'
     */
    readonly operationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReturnCondition'
     */
    readonly returnCondition: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReturnId'
     */
    readonly returnId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ReturnTimestamp'
     */
    readonly returnTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SafetyScreeningPassed'
     */
    readonly safetyScreeningPassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ItemReturn, ItemReturn.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ItemReturn.Props = keyof ItemReturn.Props,
  > = $Osdk.Instance<ItemReturn, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ItemReturn.Props = keyof ItemReturn.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ItemReturn extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ItemReturn';
  primaryKeyApiName: 'returnId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ItemReturn.ObjectSet;
    props: ItemReturn.Props;
    linksType: ItemReturn.Links;
    strictProps: ItemReturn.StrictProps;
    requiredProps: 'returnId';
    apiName: 'ItemReturn';
    description: 'Tracks the final return of a repaired item to the customer, including post-repair safety screening results and return authorization.';
    displayName: 'Item Return Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      operationRecord: $ObjectMetadata.Link<RepairOperation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'returnId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CustomerAcknowledged'
       */
      customerAcknowledged: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationId'
       */
      operationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReturnCondition'
       */
      returnCondition: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReturnId'
       */
      returnId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReturnTimestamp'
       */
      returnTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SafetyScreeningPassed'
       */
      safetyScreeningPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ItemReturn';
    status: 'ACTIVE';
    titleProperty: 'returnId';
    type: 'object';
    visibility: undefined;
  };
}

export const ItemReturn = {
  type: 'object',
  apiName: 'ItemReturn',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'returnId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ItemReturn',
  },
} satisfies ItemReturn & { internalDoNotUseMetadata: { rid: string } } as ItemReturn;
