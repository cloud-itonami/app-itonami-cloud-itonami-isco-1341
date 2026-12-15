import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeSupplyRestock {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentStock: {
      displayName: 'CurrentStock';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isCritical: {
      displayName: 'IsCritical';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    itemName: {
      displayName: 'ItemName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastRestockTimestamp: {
      displayName: 'LastRestockTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reorderThreshold: {
      displayName: 'ReorderThreshold';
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
   * The actor proposes a restocking action for a supply item that has fallen below its reorder threshold, pending governor review if the item is safety-critical.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentStock: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCritical?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly itemName: ActionParam.PrimitiveType<'string'>;

    readonly lastRestockTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reorderThreshold: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * The actor proposes a restocking action for a supply item that has fallen below its reorder threshold, pending governor review if the item is safety-critical.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeSupplyRestock.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeSupplyRestock.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * The actor proposes a restocking action for a supply item that has fallen below its reorder threshold, pending governor review if the item is safety-critical.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} currentStock
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCritical]
 * @param {ActionParam.PrimitiveType<"string">} itemName
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRestockTimestamp]
 * @param {ActionParam.PrimitiveType<"integer">} reorderThreshold
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeSupplyRestock extends ActionDefinition<proposeSupplyRestock.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeSupplyRestock';
    description: 'The actor proposes a restocking action for a supply item that has fallen below its reorder threshold, pending governor review if the item is safety-critical.';
    displayName: 'Propose Supply Restock';
    modifiedEntities: {
      SupplyInventoryItem: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeSupplyRestock.ParamsDefinition;
    rid: 'ri.action.propose-supply-restock';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-supply-restock';

    signatures: proposeSupplyRestock.Signatures;
  };
  apiName: 'proposeSupplyRestock';
  type: 'action';
  unsanitizedApiName: 'propose-supply-restock';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeSupplyRestock: proposeSupplyRestock = {
  apiName: 'proposeSupplyRestock',
  type: 'action',
  unsanitizedApiName: 'propose-supply-restock',
  osdkMetadata: $osdkMetadata,
};
