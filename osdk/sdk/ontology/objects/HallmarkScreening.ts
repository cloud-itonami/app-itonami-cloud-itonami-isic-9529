import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RegulatoryAssessment } from './RegulatoryAssessment.js';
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

export namespace HallmarkScreening {
  export type PropertyKeys =
    | 'assessmentId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hallmarkGrade'
    | 'hallmarkPresent'
    | 'integrityScore'
    | 'screeningId'
    | 'screeningResult'
    | 'screeningTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assessmentRecord: $SingleLinkAccessor<RegulatoryAssessment>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssessmentId'
     */
    readonly assessmentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'HallmarkGrade'
     */
    readonly hallmarkGrade: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HallmarkPresent'
     */
    readonly hallmarkPresent: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntegrityScore'
     */
    readonly integrityScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScreeningId'
     */
    readonly screeningId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ScreeningResult'
     */
    readonly screeningResult: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScreeningTimestamp'
     */
    readonly screeningTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<HallmarkScreening, HallmarkScreening.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HallmarkScreening.Props = keyof HallmarkScreening.Props,
  > = $Osdk.Instance<HallmarkScreening, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HallmarkScreening.Props = keyof HallmarkScreening.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HallmarkScreening extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HallmarkScreening';
  primaryKeyApiName: 'screeningId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HallmarkScreening.ObjectSet;
    props: HallmarkScreening.Props;
    linksType: HallmarkScreening.Links;
    strictProps: HallmarkScreening.StrictProps;
    requiredProps: 'screeningId';
    apiName: 'HallmarkScreening';
    description: 'Post-repair screening to verify precious metal hallmark integrity and compliance.';
    displayName: 'Hallmark Integrity Screening';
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
      assessmentRecord: $ObjectMetadata.Link<RegulatoryAssessment, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'screeningId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssessmentId'
       */
      assessmentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'HallmarkGrade'
       */
      hallmarkGrade: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HallmarkPresent'
       */
      hallmarkPresent: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntegrityScore'
       */
      integrityScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScreeningId'
       */
      screeningId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScreeningResult'
       */
      screeningResult: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScreeningTimestamp'
       */
      screeningTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.HallmarkScreening';
    status: 'ACTIVE';
    titleProperty: 'screeningId';
    type: 'object';
    visibility: undefined;
  };
}

export const HallmarkScreening = {
  type: 'object',
  apiName: 'HallmarkScreening',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'screeningId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HallmarkScreening',
  },
} satisfies HallmarkScreening & { internalDoNotUseMetadata: { rid: string } } as HallmarkScreening;
