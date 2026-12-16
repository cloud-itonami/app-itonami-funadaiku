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
    autonomyClass: {
      displayName: 'AutonomyClass';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    beamMeters: {
      displayName: 'BeamMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    designApproved: {
      displayName: 'DesignApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    designId: {
      displayName: 'DesignId';
      multiplicity: false;
      nullable: false;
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
    hullLengthMeters: {
      displayName: 'HullLengthMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Approves a vessel design artifact, setting designApproved to true and binding the validation digest for downstream fabrication.
   */
  export interface Params {
    readonly autonomyClass?: ActionParam.PrimitiveType<'string'> | null;

    readonly beamMeters: ActionParam.PrimitiveType<'double'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly designApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly designId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hullLengthMeters: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves a vessel design artifact, setting designApproved to true and binding the validation digest for downstream fabrication.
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
 * Approves a vessel design artifact, setting designApproved to true and binding the validation digest for downstream fabrication.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [autonomyClass]
 * @param {ActionParam.PrimitiveType<"double">} beamMeters
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [designApproved]
 * @param {ActionParam.PrimitiveType<"string">} designId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} hullLengthMeters
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveVesselDesign extends ActionDefinition<approveVesselDesign.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveVesselDesign';
    description: 'Approves a vessel design artifact, setting designApproved to true and binding the validation digest for downstream fabrication.';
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
