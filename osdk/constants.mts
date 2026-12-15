export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4690" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-469-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sogoshoshageneraltrading" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4690" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sogo-Shosha General Trading Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a non-specialized (ISIC 4690) wholesale trading house covering trade-order intake, counterparty diligence, export-control and sanctions verification, cross-border shipment dispatch, and i" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sogo-shosha-general-trading-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TradeOrder": "entityId",
  "Counterparty": "entityId",
  "RegulatoryVerification": "entityId",
  "Shipment": "entityId",
  "Invoice": "entityId",
  "CommodityCategory": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-trade-order": {
    "objectType": "TradeOrder",
    "primaryKey": "entityId"
  },
  "screen-counterparty-sanctions": {
    "objectType": "Counterparty",
    "primaryKey": "entityId"
  },
  "dispatch-shipment": {
    "objectType": "Shipment",
    "primaryKey": "entityId"
  },
  "settle-invoice": {
    "objectType": "Invoice",
    "primaryKey": "entityId"
  },
  "register-counterparty": {
    "objectType": "Counterparty",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
