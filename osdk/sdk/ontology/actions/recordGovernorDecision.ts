import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordGovernorDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionCategory: {
      displayName: 'ActionCategory';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    approvalId: {
      displayName: 'ApprovalId';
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
    decisionOutcome: {
      displayName: 'DecisionOutcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionTimestamp: {
      displayName: 'DecisionTimestamp';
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
    isAuditLedgerEntry: {
      displayName: 'IsAuditLedgerEntry';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Commits a governor approval or rejection decision to the immutable audit ledger for a gated action.
   */
  export interface Params {
    readonly actionCategory?: ActionParam.PrimitiveType<'string'> | null;

    readonly approvalId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionOutcome: ActionParam.PrimitiveType<'string'>;

    readonly decisionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAuditLedgerEntry?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Commits a governor approval or rejection decision to the immutable audit ledger for a gated action.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordGovernorDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordGovernorDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Commits a governor approval or rejection decision to the immutable audit ledger for a gated action.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [actionCategory]
 * @param {ActionParam.PrimitiveType<"string">} approvalId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionOutcome
 * @param {ActionParam.PrimitiveType<"timestamp">} decisionTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAuditLedgerEntry]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordGovernorDecision extends ActionDefinition<recordGovernorDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordGovernorDecision';
    description: 'Commits a governor approval or rejection decision to the immutable audit ledger for a gated action.';
    displayName: 'Record Governor Decision';
    modifiedEntities: {
      GovernorApprovalRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordGovernorDecision.ParamsDefinition;
    rid: 'ri.action.record-governor-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-governor-decision';

    signatures: recordGovernorDecision.Signatures;
  };
  apiName: 'recordGovernorDecision';
  type: 'action';
  unsanitizedApiName: 'record-governor-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordGovernorDecision: recordGovernorDecision = {
  apiName: 'recordGovernorDecision',
  type: 'action',
  unsanitizedApiName: 'record-governor-decision',
  osdkMetadata: $osdkMetadata,
};
