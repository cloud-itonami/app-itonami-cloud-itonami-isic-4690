import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveTradeOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commodityCategory: {
      displayName: 'CommodityCategory';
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
    incotermCode: {
      displayName: 'IncotermCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    orderCurrency: {
      displayName: 'OrderCurrency';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    orderNumber: {
      displayName: 'OrderNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    unitPrice: {
      displayName: 'UnitPrice';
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
   * Sets isApproved to true on a trade order after all regulatory verifications have cleared.
   */
  export interface Params {
    readonly commodityCategory: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incotermCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly orderCurrency?: ActionParam.PrimitiveType<'string'> | null;

    readonly orderNumber: ActionParam.PrimitiveType<'string'>;

    readonly quantity: ActionParam.PrimitiveType<'integer'>;

    readonly unitPrice?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets isApproved to true on a trade order after all regulatory verifications have cleared.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveTradeOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveTradeOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets isApproved to true on a trade order after all regulatory verifications have cleared.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} commodityCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [incotermCode]
 * @param {ActionParam.PrimitiveType<"string">} [orderCurrency]
 * @param {ActionParam.PrimitiveType<"string">} orderNumber
 * @param {ActionParam.PrimitiveType<"integer">} quantity
 * @param {ActionParam.PrimitiveType<"double">} [unitPrice]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveTradeOrder extends ActionDefinition<approveTradeOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveTradeOrder';
    description: 'Sets isApproved to true on a trade order after all regulatory verifications have cleared.';
    displayName: 'Approve Trade Order';
    modifiedEntities: {
      TradeOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: approveTradeOrder.ParamsDefinition;
    rid: 'ri.action.approve-trade-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-trade-order';

    signatures: approveTradeOrder.Signatures;
  };
  apiName: 'approveTradeOrder';
  type: 'action';
  unsanitizedApiName: 'approve-trade-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveTradeOrder: approveTradeOrder = {
  apiName: 'approveTradeOrder',
  type: 'action',
  unsanitizedApiName: 'approve-trade-order',
  osdkMetadata: $osdkMetadata,
};
