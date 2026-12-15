import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace auditShipyardCellDecarbonization {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cellId: {
      displayName: 'CellId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cellType: {
      displayName: 'CellType';
      multiplicity: false;
      nullable: false;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastAuditDate: {
      displayName: 'LastAuditDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    stateMachineVersion: {
      displayName: 'StateMachineVersion';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    throughputRate: {
      displayName: 'ThroughputRate';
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
   * Runs a decarbonization audit against the cell's production metrics and updates certification status.
   */
  export interface Params {
    readonly cellId: ActionParam.PrimitiveType<'string'>;

    readonly cellType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastAuditDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly stateMachineVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly throughputRate: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs a decarbonization audit against the cell's production metrics and updates certification status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: auditShipyardCellDecarbonization.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<auditShipyardCellDecarbonization.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs a decarbonization audit against the cell's production metrics and updates certification status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cellId
 * @param {ActionParam.PrimitiveType<"string">} cellType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAuditDate]
 * @param {ActionParam.PrimitiveType<"string">} [stateMachineVersion]
 * @param {ActionParam.PrimitiveType<"double">} throughputRate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface auditShipyardCellDecarbonization extends ActionDefinition<auditShipyardCellDecarbonization.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'auditShipyardCellDecarbonization';
    description: "Runs a decarbonization audit against the cell's production metrics and updates certification status.";
    displayName: 'Audit Shipyard Cell Decarbonization';
    modifiedEntities: {
      ShipyardCell: {
        created: true;
        modified: false;
      };
    };
    parameters: auditShipyardCellDecarbonization.ParamsDefinition;
    rid: 'ri.action.audit-shipyard-cell-decarbonization';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'audit-shipyard-cell-decarbonization';

    signatures: auditShipyardCellDecarbonization.Signatures;
  };
  apiName: 'auditShipyardCellDecarbonization';
  type: 'action';
  unsanitizedApiName: 'audit-shipyard-cell-decarbonization';
  osdkMetadata: typeof $osdkMetadata;
}

export const auditShipyardCellDecarbonization: auditShipyardCellDecarbonization = {
  apiName: 'auditShipyardCellDecarbonization',
  type: 'action',
  unsanitizedApiName: 'audit-shipyard-cell-decarbonization',
  osdkMetadata: $osdkMetadata,
};
