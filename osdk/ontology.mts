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
  description: "Common governed interface for cloud-itonami/app-itonami-funadaiku under ADR-2608130100 and ADR-0093.",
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

export const objVesselDesign = defineObject({
  apiName: "VesselDesign",
  displayName: "Vessel Design",
  pluralDisplayName: "Vessel Designs",
  description: "A zero-emission autonomous cargo ship design specification including hull geometry, powertrain architecture, and autonomy system requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hullDesignId: str(),
    deadweightTonnes: dbl(),
    autonomyLevel: int(),
    powertrainArchitecture: str(),
    designRevision: str(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGrandBlock = defineObject({
  apiName: "GrandBlock",
  displayName: "Grand Block",
  pluralDisplayName: "Grand Blocks",
  description: "A modular steel block assembly unit produced during shipyard construction, forming a primary structural segment of the vessel hull.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blockId: str(),
    fabricationDate: ts(),
    steelMassTonnes: dbl(),
    weldSeamCount: int(),
    ndtPassRate: dbl(),
    isDecarbonizationCertified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPowertrainAssembly = defineObject({
  apiName: "PowertrainAssembly",
  displayName: "Powertrain Assembly",
  pluralDisplayName: "Powertrain Assemblys",
  description: "Integrated powertrain unit combining wind-assist, solar PV, hydrogen fuel cell, LFP battery storage, and electric pod propulsion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assemblyId: str(),
    solarCapacityKw: dbl(),
    batteryCapacityKwh: dbl(),
    fuelCellOutputKw: dbl(),
    integrationDate: ts(),
    isCertified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeaTrialRecord = defineObject({
  apiName: "SeaTrialRecord",
  displayName: "Sea Trial Record",
  pluralDisplayName: "Sea Trial Records",
  description: "A recorded sea trial event capturing vessel performance, energy consumption, and autonomous navigation metrics during water testing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trialId: str(),
    trialDate: ts(),
    voyageDistanceNm: dbl(),
    energyConsumedKwh: dbl(),
    autonomyEngagementRate: dbl(),
    isTrialPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFleetVessel = defineObject({
  apiName: "FleetVessel",
  displayName: "Fleet Vessel",
  pluralDisplayName: "Fleet Vessels",
  description: "A commissioned zero-emission autonomous cargo vessel operating within the ITONAMI commons fleet.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vesselId: str(),
    commissioningDate: ts(),
    currentVoyageId: str(),
    totalEnergyKwh: dbl(),
    zeroEmissionVerified: bool(),
    classCertificationLevel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShipyardCell = defineObject({
  apiName: "ShipyardCell",
  displayName: "Shipyard Cell",
  pluralDisplayName: "Shipyard Cells",
  description: "A production cell within the shipyard facility responsible for a specific construction phase such as block fabrication, outfitting, or launch commissioning.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellId: str(),
    cellType: str(),
    throughputRate: dbl(),
    lastAuditDate: ts(),
    isActive: bool(),
    stateMachineVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVesselDesignContainsGrandBlock = defineLink({
  apiName: "vesselDesignContainsGrandBlock",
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
      apiName: "design",
      displayName: "design",
      pluralDisplayName: "design",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGrandBlockHostsPowertrainAssembly = defineLink({
  apiName: "grandBlockHostsPowertrainAssembly",
  one: {
    object: objGrandBlock,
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
      apiName: "hostBlock",
      displayName: "hostBlock",
      pluralDisplayName: "hostBlock",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPowertrainAssemblyValidatedBySeaTrial = defineLink({
  apiName: "powertrainAssemblyValidatedBySeaTrial",
  one: {
    object: objPowertrainAssembly,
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
      apiName: "validatedAssembly",
      displayName: "validatedAssembly",
      pluralDisplayName: "validatedAssembly",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSeaTrialRecordCommissionedVessel = defineLink({
  apiName: "seaTrialRecordCommissionedVessel",
  one: {
    object: objSeaTrialRecord,
    metadata: {
      apiName: "commissionedVessels",
      displayName: "commissionedVessels",
      pluralDisplayName: "commissionedVessels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFleetVessel,
    metadata: {
      apiName: "trialRecord",
      displayName: "trialRecord",
      pluralDisplayName: "trialRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShipyardCellProducesGrandBlock = defineLink({
  apiName: "shipyardCellProducesGrandBlock",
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
      apiName: "producingCell",
      displayName: "producingCell",
      pluralDisplayName: "producingCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveVesselDesign = defineCreateObjectAction({
  objectType: objVesselDesign,
  apiName: "approve-vessel-design",
  displayName: "Approve Vessel Design",
  description: "Marks a vessel design as approved after passing charter gate review and conformance tests.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hullDesignId: reqStr(),
    deadweightTonnes: reqDbl(),
    autonomyLevel: reqInt(),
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
  description: "Records NDT inspection results and certifies the grand block for further assembly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blockId: reqStr(),
    fabricationDate: reqTs(),
    steelMassTonnes: reqDbl(),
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
  description: "Completes powertrain integration and triggers certification workflow for the assembly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assemblyId: reqStr(),
    solarCapacityKw: reqDbl(),
    batteryCapacityKwh: reqDbl(),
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
  description: "Logs voyage energy metrics and autonomy engagement data from a completed sea trial.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trialId: reqStr(),
    trialDate: reqTs(),
    voyageDistanceNm: reqDbl(),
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
  description: "Commissiones a vessel into active fleet service after successful launch and trial completion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vesselId: reqStr(),
    commissioningDate: reqTs(),
    currentVoyageId: reqStr(),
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
  description: "Runs a decarbonization audit against the cell's production metrics and updates certification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellId: reqStr(),
    cellType: reqStr(),
    throughputRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
