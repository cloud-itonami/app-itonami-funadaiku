import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PowertrainAssembly } from './PowertrainAssembly.js';
import type { FleetVessel } from './FleetVessel.js';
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

export namespace SeaTrialRecord {
  export type PropertyKeys =
    | 'autonomyEngagementRate'
    | 'createdAt'
    | 'egressPermitted'
    | 'energyConsumedKwh'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isTrialPassed'
    | 'trialDate'
    | 'trialId'
    | 'updatedAt'
    | 'validationDigest'
    | 'voyageDistanceNm';

  export interface Links {
    readonly commissionedVessels: FleetVessel.ObjectSet;
    readonly validatedAssembly: $SingleLinkAccessor<PowertrainAssembly>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AutonomyEngagementRate'
     */
    readonly autonomyEngagementRate: $PropType['double'] | undefined;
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
     *   display name: 'EnergyConsumedKwh'
     */
    readonly energyConsumedKwh: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'IsTrialPassed'
     */
    readonly isTrialPassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrialDate'
     */
    readonly trialDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrialId'
     */
    readonly trialId: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VoyageDistanceNm'
     */
    readonly voyageDistanceNm: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SeaTrialRecord, SeaTrialRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SeaTrialRecord.Props = keyof SeaTrialRecord.Props,
  > = $Osdk.Instance<SeaTrialRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SeaTrialRecord.Props = keyof SeaTrialRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SeaTrialRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SeaTrialRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SeaTrialRecord.ObjectSet;
    props: SeaTrialRecord.Props;
    linksType: SeaTrialRecord.Links;
    strictProps: SeaTrialRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SeaTrialRecord';
    description: 'A recorded sea trial event capturing vessel performance, energy consumption, and autonomous navigation metrics during water testing.';
    displayName: 'Sea Trial Record';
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
      commissionedVessels: $ObjectMetadata.Link<FleetVessel, true>;
      validatedAssembly: $ObjectMetadata.Link<PowertrainAssembly, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AutonomyEngagementRate'
       */
      autonomyEngagementRate: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'EnergyConsumedKwh'
       */
      energyConsumedKwh: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsTrialPassed'
       */
      isTrialPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrialDate'
       */
      trialDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrialId'
       */
      trialId: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VoyageDistanceNm'
       */
      voyageDistanceNm: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.SeaTrialRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SeaTrialRecord = {
  type: 'object',
  apiName: 'SeaTrialRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SeaTrialRecord',
  },
} satisfies SeaTrialRecord & { internalDoNotUseMetadata: { rid: string } } as SeaTrialRecord;
