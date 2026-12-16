import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVesselDesign = defineObject({
  apiName: "VesselDesign",
  displayName: "Vessel Design",
  pluralDisplayName: "Vessel Designs",
  description: "A governed vessel design artifact specifying hull geometry, powertrain topology, and autonomy class for a zero-emission cargo ship.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    designId: str(),
    hullLengthMeters: dbl(),
    beamMeters: dbl(),
    autonomyClass: str(),
    designApproved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGrandBlock = defineObject({
  apiName: "GrandBlock",
  displayName: "Grand Block",
  pluralDisplayName: "Grand Blocks",
  description: "A modular steel grand-block assembly unit fabricated in the shipyard cell for later hull integration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blockId: str(),
    fabricationStage: str(),
    ndtInspectionPassed: bool(),
    steelMassTonnes: dbl(),
    fabricatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPowertrainAssembly = defineObject({
  apiName: "PowertrainAssembly",
  displayName: "Powertrain Assembly",
  pluralDisplayName: "Powertrain Assemblys",
  description: "A zero-emission powertrain unit combining wind-assist, solar PV, hydrogen fuel-cell, LFP battery, and electric pod propulsion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assemblyId: str(),
    batteryCapacityKwh: dbl(),
    fuelCellOutputKw: dbl(),
    solarArrayKwp: dbl(),
    integrationComplete: bool(),
    integratedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeaTrialRecord = defineObject({
  apiName: "SeaTrialRecord",
  displayName: "Sea Trial Record",
  pluralDisplayName: "Sea Trial Records",
  description: "A governed record of a sea trial event documenting performance, energy consumption, and autonomy behavior.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trialId: str(),
    voyageDistanceNm: dbl(),
    energyConsumedKwh: dbl(),
    autonomyEngaged: bool(),
    trialCompletedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFleetVessel = defineObject({
  apiName: "FleetVessel",
  displayName: "Fleet Vessel",
  pluralDisplayName: "Fleet Vessels",
  description: "A commissioned zero-emission autonomous cargo vessel operating within the funadaiku fleet.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vesselId: str(),
    vesselName: str(),
    commissionedAt: ts(),
    operationalStatus: str(),
    decarbonizationVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShipyardCell = defineObject({
  apiName: "ShipyardCell",
  displayName: "Shipyard Cell",
  pluralDisplayName: "Shipyard Cells",
  description: "A shipyard production cell responsible for a specific fabrication or integration process stage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellId: str(),
    cellFunction: str(),
    capacityPerDay: int(),
    decarbonizationAuditScore: dbl(),
    lastAuditAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDesignContainsGrandBlock = defineLink({
  apiName: "designContainsGrandBlock",
  one: {
    object: objVesselDesign,
    metadata: {
      apiName: "grandBlocks",
      displayName: "grandBlocks",
      pluralDisplayName: "grandBlocks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGrandBlock,
    metadata: {
      apiName: "parentDesign",
      displayName: "parentDesign",
      pluralDisplayName: "parentDesign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDesignSpecifiesPowertrain = defineLink({
  apiName: "designSpecifiesPowertrain",
  one: {
    object: objVesselDesign,
    metadata: {
      apiName: "powertrainAssemblies",
      displayName: "powertrainAssemblies",
      pluralDisplayName: "powertrainAssemblies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPowertrainAssembly,
    metadata: {
      apiName: "parentDesign",
      displayName: "parentDesign",
      pluralDisplayName: "parentDesign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVesselUndergoesSeaTrial = defineLink({
  apiName: "vesselUndergoesSeaTrial",
  one: {
    object: objFleetVessel,
    metadata: {
      apiName: "seaTrialRecords",
      displayName: "seaTrialRecords",
      pluralDisplayName: "seaTrialRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeaTrialRecord,
    metadata: {
      apiName: "parentVessel",
      displayName: "parentVessel",
      pluralDisplayName: "parentVessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShipyardCellProducesBlock = defineLink({
  apiName: "shipyardCellProducesBlock",
  one: {
    object: objShipyardCell,
    metadata: {
      apiName: "producedBlocks",
      displayName: "producedBlocks",
      pluralDisplayName: "producedBlocks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGrandBlock,
    metadata: {
      apiName: "parentCell",
      displayName: "parentCell",
      pluralDisplayName: "parentCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShipyardCellIntegratesPowertrain = defineLink({
  apiName: "shipyardCellIntegratesPowertrain",
  one: {
    object: objShipyardCell,
    metadata: {
      apiName: "integratedAssemblies",
      displayName: "integratedAssemblies",
      pluralDisplayName: "integratedAssemblies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPowertrainAssembly,
    metadata: {
      apiName: "parentCell",
      displayName: "parentCell",
      pluralDisplayName: "parentCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "funadaikuShipbuildingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "funadaikuShipbuildingGovernedRecords",
      displayName: "funadaikuShipbuildingGovernedRecords",
      pluralDisplayName: "funadaikuShipbuildingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVesselDesign,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "funadaikuShipbuildingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "funadaikuShipbuildingDomainItems",
      displayName: "funadaikuShipbuildingDomainItems",
      pluralDisplayName: "funadaikuShipbuildingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVesselDesign,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionApproveVesselDesign = defineCreateObjectAction({
  objectType: objVesselDesign,
  apiName: "approve-vessel-design",
  displayName: "Approve Vessel Design",
  description: "Approves a vessel design artifact, setting designApproved to true and binding the validation digest for downstream fabrication.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    designId: reqStr(),
    hullLengthMeters: reqDbl(),
    beamMeters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyGrandBlockNdt = defineCreateObjectAction({
  objectType: objGrandBlock,
  apiName: "certify-grand-block-ndt",
  displayName: "Certify Grand Block NDT",
  description: "Certifies that a grand block has passed non-destructive testing inspection, updating ndtInspectionPassed and advancing the fabrication stage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blockId: reqStr(),
    fabricationStage: reqStr(),
    ndtInspectionPassed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIntegratePowertrainAssembly = defineCreateObjectAction({
  objectType: objPowertrainAssembly,
  apiName: "integrate-powertrain-assembly",
  displayName: "Integrate Powertrain Assembly",
  description: "Records completion of powertrain integration into a vessel hull, setting integrationComplete to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assemblyId: reqStr(),
    batteryCapacityKwh: reqDbl(),
    fuelCellOutputKw: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSeaTrialOutcome = defineCreateObjectAction({
  objectType: objSeaTrialRecord,
  apiName: "record-sea-trial-outcome",
  displayName: "Record Sea Trial Outcome",
  description: "Records the final outcome of a sea trial including energy consumption, voyage distance, and autonomy engagement status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trialId: reqStr(),
    voyageDistanceNm: reqDbl(),
    energyConsumedKwh: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommissionFleetVessel = defineCreateObjectAction({
  objectType: objFleetVessel,
  apiName: "commission-fleet-vessel",
  displayName: "Commission Fleet Vessel",
  description: "Commissiones a completed vessel into the active fleet, setting operationalStatus to active and recording the commissioning timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vesselId: reqStr(),
    vesselName: reqStr(),
    commissionedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuditShipyardCellDecarbonization = defineCreateObjectAction({
  objectType: objShipyardCell,
  apiName: "audit-shipyard-cell-decarbonization",
  displayName: "Audit Shipyard Cell Decarbonization",
  description: "Performs a decarbonization audit on a shipyard cell, updating the audit score and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellId: reqStr(),
    cellFunction: reqStr(),
    capacityPerDay: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
