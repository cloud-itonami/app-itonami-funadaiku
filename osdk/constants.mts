export const REPO_FULL_NAME = "cloud-itonami/app-itonami-funadaiku" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-funadaiku-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.funadaikushipbuilding" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiFunadaiku" as const;
export const ONTOLOGY_DISPLAY_NAME = "Funadaiku Shipbuilding Ontology" as const;
export const ONTOLOGY_SUMMARY = "Zero-emission autonomous cargo shipbuilding domain ontology covering vessel design, grand-block fabrication, powertrain integration, sea trials, and fleet commissioning for the funadaiku shipwright or" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "funadaikuShipbuildingToRepositoryAnchor",
    "fromObject": "VesselDesign",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "funadaikuShipbuildingToCanonicalParent",
    "fromObject": "VesselDesign",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/funadaiku-shipbuilding-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VesselDesign": "entityId",
  "GrandBlock": "entityId",
  "PowertrainAssembly": "entityId",
  "SeaTrialRecord": "entityId",
  "FleetVessel": "entityId",
  "ShipyardCell": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-vessel-design": {
    "objectType": "VesselDesign",
    "primaryKey": "entityId"
  },
  "certify-grand-block-ndt": {
    "objectType": "GrandBlock",
    "primaryKey": "entityId"
  },
  "integrate-powertrain-assembly": {
    "objectType": "PowertrainAssembly",
    "primaryKey": "entityId"
  },
  "record-sea-trial-outcome": {
    "objectType": "SeaTrialRecord",
    "primaryKey": "entityId"
  },
  "commission-fleet-vessel": {
    "objectType": "FleetVessel",
    "primaryKey": "entityId"
  },
  "audit-shipyard-cell-decarbonization": {
    "objectType": "ShipyardCell",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
