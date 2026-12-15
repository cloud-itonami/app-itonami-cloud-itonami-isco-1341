import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveStaffingException {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allocationId: {
      displayName: 'AllocationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    childCount: {
      displayName: 'ChildCount';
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
    isExceptionApproved: {
      displayName: 'IsExceptionApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ratioValue: {
      displayName: 'RatioValue';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    staffCount: {
      displayName: 'StaffCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Requires human sign-off and governor approval to grant a temporary staff-to-child ratio exception for the specified allocation period.
   */
  export interface Params {
    readonly allocationId: ActionParam.PrimitiveType<'string'>;

    readonly childCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isExceptionApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ratioValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly staffCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Requires human sign-off and governor approval to grant a temporary staff-to-child ratio exception for the specified allocation period.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveStaffingException.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveStaffingException.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Requires human sign-off and governor approval to grant a temporary staff-to-child ratio exception for the specified allocation period.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} allocationId
 * @param {ActionParam.PrimitiveType<"integer">} childCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isExceptionApproved]
 * @param {ActionParam.PrimitiveType<"double">} [ratioValue]
 * @param {ActionParam.PrimitiveType<"integer">} staffCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveStaffingException extends ActionDefinition<approveStaffingException.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveStaffingException';
    description: 'Requires human sign-off and governor approval to grant a temporary staff-to-child ratio exception for the specified allocation period.';
    displayName: 'Approve Staffing Exception';
    modifiedEntities: {
      StaffingAllocation: {
        created: true;
        modified: false;
      };
    };
    parameters: approveStaffingException.ParamsDefinition;
    rid: 'ri.action.approve-staffing-exception';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-staffing-exception';

    signatures: approveStaffingException.Signatures;
  };
  apiName: 'approveStaffingException';
  type: 'action';
  unsanitizedApiName: 'approve-staffing-exception';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveStaffingException: approveStaffingException = {
  apiName: 'approveStaffingException',
  type: 'action',
  unsanitizedApiName: 'approve-staffing-exception',
  osdkMetadata: $osdkMetadata,
};
