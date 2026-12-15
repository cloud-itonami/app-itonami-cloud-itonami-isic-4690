import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4690 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTradeOrder = defineObject({
  apiName: "TradeOrder",
  displayName: "Trade Order",
  pluralDisplayName: "Trade Orders",
  description: "A purchase or sales order received by the general trading house across any commodity category.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    commodityCategory: str(),
    quantity: int(),
    unitPrice: dbl(),
    orderCurrency: str(),
    incotermCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCounterparty = defineObject({
  apiName: "Counterparty",
  displayName: "Counterparty",
  pluralDisplayName: "Counterpartys",
  description: "A trading partner (buyer or seller) registered in the counterparty master for diligence and credit management.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    counterpartyId: str(),
    legalEntityName: str(),
    jurisdictionCode: str(),
    creditRating: str(),
    sanctionsScreened: bool(),
    exportControlCleared: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryVerification = defineObject({
  apiName: "RegulatoryVerification",
  displayName: "Regulatory Verification",
  pluralDisplayName: "Regulatory Verifications",
  description: "A per-jurisdiction compliance check (export-control classification, sanctions screening, contract-on-file) performed before order execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verificationId: str(),
    verificationType: str(),
    jurisdictionCode: str(),
    resultStatus: str(),
    evidenceRef: str(),
    verifiedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShipment = defineObject({
  apiName: "Shipment",
  displayName: "Shipment",
  pluralDisplayName: "Shipments",
  description: "A cross-border shipment dispatched from the trading house to the counterparty.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shipmentId: str(),
    carrierName: str(),
    trackingNumber: str(),
    originPort: str(),
    destinationPort: str(),
    dispatchTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInvoice = defineObject({
  apiName: "Invoice",
  displayName: "Invoice",
  pluralDisplayName: "Invoices",
  description: "A settlement invoice issued to the counterparty following shipment delivery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    invoiceNumber: str(),
    totalAmount: dbl(),
    settlementCurrency: str(),
    paymentDueDate: ts(),
    isPaid: bool(),
    issuedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommodityCategory = defineObject({
  apiName: "CommodityCategory",
  displayName: "Commodity Category",
  pluralDisplayName: "Commodity Categorys",
  description: "A product or commodity category in the trading house's order book, used to classify orders and shipments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    categoryCode: str(),
    categoryName: str(),
    hsCodePrefix: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrderContainsCounterparty = defineLink({
  apiName: "orderContainsCounterparty",
  one: {
    object: objTradeOrder,
    metadata: {
      apiName: "counterparty",
      displayName: "counterparty",
      pluralDisplayName: "counterparty",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCounterparty,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderRequiresVerification = defineLink({
  apiName: "orderRequiresVerification",
  one: {
    object: objTradeOrder,
    metadata: {
      apiName: "verification",
      displayName: "verification",
      pluralDisplayName: "verification",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryVerification,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderDispatchesShipment = defineLink({
  apiName: "orderDispatchesShipment",
  one: {
    object: objTradeOrder,
    metadata: {
      apiName: "shipment",
      displayName: "shipment",
      pluralDisplayName: "shipment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShipment,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShipmentGeneratesInvoice = defineLink({
  apiName: "shipmentGeneratesInvoice",
  one: {
    object: objShipment,
    metadata: {
      apiName: "invoice",
      displayName: "invoice",
      pluralDisplayName: "invoice",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInvoice,
    metadata: {
      apiName: "shipments",
      displayName: "shipments",
      pluralDisplayName: "shipments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderClassifiesCategory = defineLink({
  apiName: "orderClassifiesCategory",
  one: {
    object: objTradeOrder,
    metadata: {
      apiName: "category",
      displayName: "category",
      pluralDisplayName: "category",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommodityCategory,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveTradeOrder = defineCreateObjectAction({
  objectType: objTradeOrder,
  apiName: "approve-trade-order",
  displayName: "Approve Trade Order",
  description: "Sets isApproved to true on a trade order after all regulatory verifications have cleared.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    commodityCategory: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenCounterpartySanctions = defineCreateObjectAction({
  objectType: objCounterparty,
  apiName: "screen-counterparty-sanctions",
  displayName: "Screen Counterparty Sanctions",
  description: "Triggers a sanctions screening check and updates the sanctionsScreened boolean on the counterparty record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    counterpartyId: reqStr(),
    legalEntityName: reqStr(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchShipment = defineCreateObjectAction({
  objectType: objShipment,
  apiName: "dispatch-shipment",
  displayName: "Dispatch Shipment",
  description: "Records carrier assignment, tracking number, and dispatch timestamp for an approved order's shipment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shipmentId: reqStr(),
    carrierName: reqStr(),
    trackingNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleInvoice = defineCreateObjectAction({
  objectType: objInvoice,
  apiName: "settle-invoice",
  displayName: "Settle Invoice",
  description: "Marks an invoice as paid and records the settlement timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    invoiceNumber: reqStr(),
    totalAmount: reqDbl(),
    settlementCurrency: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCounterparty = defineCreateObjectAction({
  objectType: objCounterparty,
  apiName: "register-counterparty",
  displayName: "Register Counterparty",
  description: "Onboards a new counterparty with initial credit rating and jurisdiction assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    counterpartyId: reqStr(),
    legalEntityName: reqStr(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
