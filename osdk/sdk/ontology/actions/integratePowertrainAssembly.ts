import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace integratePowertrainAssembly {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assemblyId: {
      displayName: 'AssemblyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    batteryCapacityKwh: {
      displayName: 'BatteryCapacityKwh';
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
    fuelCellOutputKw: {
      displayName: 'FuelCellOutputKw';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    integratedAt: {
      displayName: 'IntegratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    integrationComplete: {
      displayName: 'IntegrationComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    solarArrayKwp: {
      displayName: 'SolarArrayKwp';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Records completion of powertrain integration into a vessel hull, setting integrationComplete to true.
   */
  export interface Params {
    readonly assemblyId: ActionParam.PrimitiveType<'string'>;

    readonly batteryCapacityKwh: ActionParam.PrimitiveType<'double'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fuelCellOutputKw: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly integratedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly integrationComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly solarArrayKwp?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records completion of powertrain integration into a vessel hull, setting integrationComplete to true.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: integratePowertrainAssembly.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<integratePowertrainAssembly.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records completion of powertrain integration into a vessel hull, setting integrationComplete to true.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assemblyId
 * @param {ActionParam.PrimitiveType<"double">} batteryCapacityKwh
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} fuelCellOutputKw
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [integratedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [integrationComplete]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [solarArrayKwp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface integratePowertrainAssembly extends ActionDefinition<integratePowertrainAssembly.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'integratePowertrainAssembly';
    description: 'Records completion of powertrain integration into a vessel hull, setting integrationComplete to true.';
    displayName: 'Integrate Powertrain Assembly';
    modifiedEntities: {
      PowertrainAssembly: {
        created: true;
        modified: false;
      };
    };
    parameters: integratePowertrainAssembly.ParamsDefinition;
    rid: 'ri.action.integrate-powertrain-assembly';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'integrate-powertrain-assembly';

    signatures: integratePowertrainAssembly.Signatures;
  };
  apiName: 'integratePowertrainAssembly';
  type: 'action';
  unsanitizedApiName: 'integrate-powertrain-assembly';
  osdkMetadata: typeof $osdkMetadata;
}

export const integratePowertrainAssembly: integratePowertrainAssembly = {
  apiName: 'integratePowertrainAssembly',
  type: 'action',
  unsanitizedApiName: 'integrate-powertrain-assembly',
  osdkMetadata: $osdkMetadata,
};
