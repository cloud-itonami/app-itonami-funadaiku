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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    capacityPerDay: {
      displayName: 'CapacityPerDay';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    cellFunction: {
      displayName: 'CellFunction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cellId: {
      displayName: 'CellId';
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
    decarbonizationAuditScore: {
      displayName: 'DecarbonizationAuditScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    lastAuditAt: {
      displayName: 'LastAuditAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Performs a decarbonization audit on a shipyard cell, updating the audit score and timestamp.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly capacityPerDay: ActionParam.PrimitiveType<'integer'>;

    readonly cellFunction: ActionParam.PrimitiveType<'string'>;

    readonly cellId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decarbonizationAuditScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastAuditAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Performs a decarbonization audit on a shipyard cell, updating the audit score and timestamp.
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
 * Performs a decarbonization audit on a shipyard cell, updating the audit score and timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"integer">} capacityPerDay
 * @param {ActionParam.PrimitiveType<"string">} cellFunction
 * @param {ActionParam.PrimitiveType<"string">} cellId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [decarbonizationAuditScore]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAuditAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface auditShipyardCellDecarbonization extends ActionDefinition<auditShipyardCellDecarbonization.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'auditShipyardCellDecarbonization';
    description: 'Performs a decarbonization audit on a shipyard cell, updating the audit score and timestamp.';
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
