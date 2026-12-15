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
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    integrationDate: {
      displayName: 'IntegrationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isCertified: {
      displayName: 'IsCertified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    solarCapacityKw: {
      displayName: 'SolarCapacityKw';
      multiplicity: false;
      nullable: false;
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
   * Completes powertrain integration and triggers certification workflow for the assembly.
   */
  export interface Params {
    readonly assemblyId: ActionParam.PrimitiveType<'string'>;

    readonly batteryCapacityKwh: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fuelCellOutputKw?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly integrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isCertified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly solarCapacityKw: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Completes powertrain integration and triggers certification workflow for the assembly.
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
 * Completes powertrain integration and triggers certification workflow for the assembly.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assemblyId
 * @param {ActionParam.PrimitiveType<"double">} batteryCapacityKwh
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [fuelCellOutputKw]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [integrationDate]
 * @param {ActionParam.PrimitiveType<"boolean">} [isCertified]
 * @param {ActionParam.PrimitiveType<"double">} solarCapacityKw
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface integratePowertrainAssembly extends ActionDefinition<integratePowertrainAssembly.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'integratePowertrainAssembly';
    description: 'Completes powertrain integration and triggers certification workflow for the assembly.';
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
