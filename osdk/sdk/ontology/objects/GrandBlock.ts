import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { VesselDesign } from './VesselDesign.js';
import type { PowertrainAssembly } from './PowertrainAssembly.js';
import type { ShipyardCell } from './ShipyardCell.js';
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

export namespace GrandBlock {
  export type PropertyKeys =
    | 'blockId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'fabricationDate'
    | 'governanceStatus'
    | 'isDecarbonizationCertified'
    | 'ndtPassRate'
    | 'steelMassTonnes'
    | 'updatedAt'
    | 'validationDigest'
    | 'weldSeamCount';

  export interface Links {
    readonly design: $SingleLinkAccessor<VesselDesign>;
    readonly powertrainAssemblies: PowertrainAssembly.ObjectSet;
    readonly producingCell: $SingleLinkAccessor<ShipyardCell>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BlockId'
     */
    readonly blockId: $PropType['string'] | undefined;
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
     *   display name: 'FabricationDate'
     */
    readonly fabricationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsDecarbonizationCertified'
     */
    readonly isDecarbonizationCertified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NdtPassRate'
     */
    readonly ndtPassRate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SteelMassTonnes'
     */
    readonly steelMassTonnes: $PropType['double'] | undefined;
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
     *   display name: 'WeldSeamCount'
     */
    readonly weldSeamCount: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<GrandBlock, GrandBlock.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GrandBlock.Props = keyof GrandBlock.Props,
  > = $Osdk.Instance<GrandBlock, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GrandBlock.Props = keyof GrandBlock.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GrandBlock extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GrandBlock';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GrandBlock.ObjectSet;
    props: GrandBlock.Props;
    linksType: GrandBlock.Links;
    strictProps: GrandBlock.StrictProps;
    requiredProps: 'entityId';
    apiName: 'GrandBlock';
    description: 'A modular steel block assembly unit produced during shipyard construction, forming a primary structural segment of the vessel hull.';
    displayName: 'Grand Block';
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
      design: $ObjectMetadata.Link<VesselDesign, false>;
      powertrainAssemblies: $ObjectMetadata.Link<PowertrainAssembly, true>;
      producingCell: $ObjectMetadata.Link<ShipyardCell, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BlockId'
       */
      blockId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FabricationDate'
       */
      fabricationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsDecarbonizationCertified'
       */
      isDecarbonizationCertified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NdtPassRate'
       */
      ndtPassRate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SteelMassTonnes'
       */
      steelMassTonnes: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'WeldSeamCount'
       */
      weldSeamCount: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.GrandBlock';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const GrandBlock = {
  type: 'object',
  apiName: 'GrandBlock',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GrandBlock',
  },
} satisfies GrandBlock & { internalDoNotUseMetadata: { rid: string } } as GrandBlock;
