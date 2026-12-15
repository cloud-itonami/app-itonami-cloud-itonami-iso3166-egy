export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-egy" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.egymarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Egy" as const;
export const ONTOLOGY_DISPLAY_NAME = "Egypt Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Egypt's public-sector market-entry compliance, statute governance, and regional-culture catalog under ISO 3166 EGY." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/egy-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryApplication": "entityId",
  "StatuteRecord": "entityId",
  "CultureCatalogEntry": "entityId",
  "CompliancePhase": "entityId",
  "GovernorDirective": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-market-entry-application": {
    "objectType": "MarketEntryApplication",
    "primaryKey": "entityId"
  },
  "advance-compliance-phase": {
    "objectType": "MarketEntryApplication",
    "primaryKey": "entityId"
  },
  "verify-statute-source": {
    "objectType": "StatuteRecord",
    "primaryKey": "entityId"
  },
  "issue-governor-directive": {
    "objectType": "GovernorDirective",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
