import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Counterparty } from './Counterparty.js';
import type { RegulatoryVerification } from './RegulatoryVerification.js';
import type { Shipment } from './Shipment.js';
import type { CommodityCategory } from './CommodityCategory.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TradeOrder {
  export type PropertyKeys =
    | 'commodityCategory'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'incotermCode'
    | 'orderCurrency'
    | 'orderNumber'
    | 'quantity'
    | 'unitPrice'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly category: CommodityCategory.ObjectSet;
    readonly counterparty: Counterparty.ObjectSet;
    readonly shipment: Shipment.ObjectSet;
    readonly verification: RegulatoryVerification.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CommodityCategory'
     */
    readonly commodityCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IncotermCode'
     */
    readonly incotermCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrderCurrency'
     */
    readonly orderCurrency: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrderNumber'
     */
    readonly orderNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Quantity'
     */
    readonly quantity: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnitPrice'
     */
    readonly unitPrice: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TradeOrder, TradeOrder.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TradeOrder.Props = keyof TradeOrder.Props,
  > = $Osdk.Instance<TradeOrder, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TradeOrder.Props = keyof TradeOrder.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TradeOrder extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TradeOrder';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TradeOrder.ObjectSet;
    props: TradeOrder.Props;
    linksType: TradeOrder.Links;
    strictProps: TradeOrder.StrictProps;
    requiredProps: 'entityId';
    apiName: 'TradeOrder';
    description: 'A purchase or sales order received by the general trading house across any commodity category.';
    displayName: 'Trade Order';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      category: $ObjectMetadata.Link<CommodityCategory, true>;
      counterparty: $ObjectMetadata.Link<Counterparty, true>;
      shipment: $ObjectMetadata.Link<Shipment, true>;
      verification: $ObjectMetadata.Link<RegulatoryVerification, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CommodityCategory'
       */
      commodityCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IncotermCode'
       */
      incotermCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrderCurrency'
       */
      orderCurrency: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrderNumber'
       */
      orderNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Quantity'
       */
      quantity: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitPrice'
       */
      unitPrice: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TradeOrder';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const TradeOrder = {
  type: 'object',
  apiName: 'TradeOrder',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TradeOrder',
  },
} satisfies TradeOrder & { internalDoNotUseMetadata: { rid: string } } as TradeOrder;
