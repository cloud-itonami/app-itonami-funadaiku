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
    autonomyEngagementRate: {
      displayName: 'AutonomyEngagementRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
      nullable: true;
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
    isTrialPassed: {
      displayName: 'IsTrialPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    trialDate: {
      displayName: 'TrialDate';
      multiplicity: false;
      nullable: false;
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
   * Logs voyage energy metrics and autonomy engagement data from a completed sea trial.
   */
  export interface Params {
    readonly autonomyEngagementRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly energyConsumedKwh?: ActionParam.PrimitiveType<'double'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isTrialPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly trialDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly trialId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voyageDistanceNm: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs voyage energy metrics and autonomy engagement data from a completed sea trial.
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
 * Logs voyage energy metrics and autonomy engagement data from a completed sea trial.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [autonomyEngagementRate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} [energyConsumedKwh]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isTrialPassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} trialDate
 * @param {ActionParam.PrimitiveType<"string">} trialId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} voyageDistanceNm
 */
export interface recordSeaTrialOutcome extends ActionDefinition<recordSeaTrialOutcome.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordSeaTrialOutcome';
    description: 'Logs voyage energy metrics and autonomy engagement data from a completed sea trial.';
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
