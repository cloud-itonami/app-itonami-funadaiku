import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordSeaTrialOutcome {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    autonomyEngaged: {
      displayName: 'AutonomyEngaged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    energyConsumedKwh: {
      displayName: 'EnergyConsumedKwh';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    trialCompletedAt: {
      displayName: 'TrialCompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    trialId: {
      displayName: 'TrialId';
      multiplicity: false;
      nullable: false;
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
    voyageDistanceNm: {
      displayName: 'VoyageDistanceNm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Records the final outcome of a sea trial including energy consumption, voyage distance, and autonomy engagement status.
   */
  export interface Params {
    readonly autonomyEngaged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly energyConsumedKwh: ActionParam.PrimitiveType<'double'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly trialCompletedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly trialId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voyageDistanceNm: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the final outcome of a sea trial including energy consumption, voyage distance, and autonomy engagement status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordSeaTrialOutcome.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordSeaTrialOutcome.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the final outcome of a sea trial including energy consumption, voyage distance, and autonomy engagement status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [autonomyEngaged]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} energyConsumedKwh
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [trialCompletedAt]
 * @param {ActionParam.PrimitiveType<"string">} trialId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} voyageDistanceNm
 */
export interface recordSeaTrialOutcome extends ActionDefinition<recordSeaTrialOutcome.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordSeaTrialOutcome';
    description: 'Records the final outcome of a sea trial including energy consumption, voyage distance, and autonomy engagement status.';
    displayName: 'Record Sea Trial Outcome';
    modifiedEntities: {
      SeaTrialRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordSeaTrialOutcome.ParamsDefinition;
    rid: 'ri.action.record-sea-trial-outcome';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-sea-trial-outcome';

    signatures: recordSeaTrialOutcome.Signatures;
  };
  apiName: 'recordSeaTrialOutcome';
  type: 'action';
  unsanitizedApiName: 'record-sea-trial-outcome';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordSeaTrialOutcome: recordSeaTrialOutcome = {
  apiName: 'recordSeaTrialOutcome',
  type: 'action',
  unsanitizedApiName: 'record-sea-trial-outcome',
  osdkMetadata: $osdkMetadata,
};
