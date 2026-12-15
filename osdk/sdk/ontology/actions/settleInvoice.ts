import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleInvoice {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    invoiceNumber: {
      displayName: 'InvoiceNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPaid: {
      displayName: 'IsPaid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuedTimestamp: {
      displayName: 'IssuedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    paymentDueDate: {
      displayName: 'PaymentDueDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    settlementCurrency: {
      displayName: 'SettlementCurrency';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalAmount: {
      displayName: 'TotalAmount';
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
   * Marks an invoice as paid and records the settlement timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invoiceNumber: ActionParam.PrimitiveType<'string'>;

    readonly isPaid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly paymentDueDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly settlementCurrency: ActionParam.PrimitiveType<'string'>;

    readonly totalAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an invoice as paid and records the settlement timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleInvoice.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleInvoice.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an invoice as paid and records the settlement timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} invoiceNumber
 * @param {ActionParam.PrimitiveType<"boolean">} [isPaid]
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [paymentDueDate]
 * @param {ActionParam.PrimitiveType<"string">} settlementCurrency
 * @param {ActionParam.PrimitiveType<"double">} totalAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleInvoice extends ActionDefinition<settleInvoice.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleInvoice';
    description: 'Marks an invoice as paid and records the settlement timestamp.';
    displayName: 'Settle Invoice';
    modifiedEntities: {
      Invoice: {
        created: true;
        modified: false;
      };
    };
    parameters: settleInvoice.ParamsDefinition;
    rid: 'ri.action.settle-invoice';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-invoice';

    signatures: settleInvoice.Signatures;
  };
  apiName: 'settleInvoice';
  type: 'action';
  unsanitizedApiName: 'settle-invoice';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleInvoice: settleInvoice = {
  apiName: 'settleInvoice',
  type: 'action',
  unsanitizedApiName: 'settle-invoice',
  osdkMetadata: $osdkMetadata,
};
