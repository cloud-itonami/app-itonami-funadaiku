import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveVesselDesign {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    autonomyLevel: {
      displayName: 'AutonomyLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deadweightTonnes: {
      displayName: 'DeadweightTonnes';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    designRevision: {
      displayName: 'DesignRevision';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    hullDesignId: {
      displayName: 'HullDesignId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    powertrainArchitecture: {
      displayName: 'PowertrainArchitecture';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Marks a vessel design as approved after passing charter gate review and conformance tests.
   */
  export interface Params {
    readonly autonomyLevel: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadweightTonnes: ActionParam.PrimitiveType<'double'>;

    readonly designRevision?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hullDesignId: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly powertrainArchitecture?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a vessel design as approved after passing charter gate review and conformance tests.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveVesselDesign.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveVesselDesign.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a vessel design as approved after passing charter gate review and conformance tests.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} autonomyLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} deadweightTonnes
 * @param {ActionParam.PrimitiveType<"string">} [designRevision]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hullDesignId
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} [powertrainArchitecture]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveVesselDesign extends ActionDefinition<approveVesselDesign.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveVesselDesign';
    description: 'Marks a vessel design as approved after passing charter gate review and conformance tests.';
    displayName: 'Approve Vessel Design';
    modifiedEntities: {
      VesselDesign: {
        created: true;
        modified: false;
      };
    };
    parameters: approveVesselDesign.ParamsDefinition;
    rid: 'ri.action.approve-vessel-design';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-vessel-design';

    signatures: approveVesselDesign.Signatures;
  };
  apiName: 'approveVesselDesign';
  type: 'action';
  unsanitizedApiName: 'approve-vessel-design';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveVesselDesign: approveVesselDesign = {
  apiName: 'approveVesselDesign',
  type: 'action',
  unsanitizedApiName: 'approve-vessel-design',
  osdkMetadata: $osdkMetadata,
};
