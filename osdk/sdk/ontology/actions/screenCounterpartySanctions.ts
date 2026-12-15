import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace screenCounterpartySanctions {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    counterpartyId: {
      displayName: 'CounterpartyId';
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
    creditRating: {
      displayName: 'CreditRating';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    exportControlCleared: {
      displayName: 'ExportControlCleared';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    legalEntityName: {
      displayName: 'LegalEntityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sanctionsScreened: {
      displayName: 'SanctionsScreened';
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
   * Triggers a sanctions screening check and updates the sanctionsScreened boolean on the counterparty record.
   */
  export interface Params {
    readonly counterpartyId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly creditRating?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exportControlCleared?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly legalEntityName: ActionParam.PrimitiveType<'string'>;

    readonly sanctionsScreened?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a sanctions screening check and updates the sanctionsScreened boolean on the counterparty record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: screenCounterpartySanctions.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<screenCounterpartySanctions.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a sanctions screening check and updates the sanctionsScreened boolean on the counterparty record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} counterpartyId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [creditRating]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [exportControlCleared]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"string">} legalEntityName
 * @param {ActionParam.PrimitiveType<"boolean">} [sanctionsScreened]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface screenCounterpartySanctions extends ActionDefinition<screenCounterpartySanctions.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'screenCounterpartySanctions';
    description: 'Triggers a sanctions screening check and updates the sanctionsScreened boolean on the counterparty record.';
    displayName: 'Screen Counterparty Sanctions';
    modifiedEntities: {
      Counterparty: {
        created: true;
        modified: false;
      };
    };
    parameters: screenCounterpartySanctions.ParamsDefinition;
    rid: 'ri.action.screen-counterparty-sanctions';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'screen-counterparty-sanctions';

    signatures: screenCounterpartySanctions.Signatures;
  };
  apiName: 'screenCounterpartySanctions';
  type: 'action';
  unsanitizedApiName: 'screen-counterparty-sanctions';
  osdkMetadata: typeof $osdkMetadata;
}

export const screenCounterpartySanctions: screenCounterpartySanctions = {
  apiName: 'screenCounterpartySanctions',
  type: 'action',
  unsanitizedApiName: 'screen-counterparty-sanctions',
  osdkMetadata: $osdkMetadata,
};
