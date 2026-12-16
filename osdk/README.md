<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-funadaiku — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-funadaiku-v1`
- **Display Name**: Funadaiku Shipbuilding Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `funadaikuShipbuildingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `funadaikuShipbuildingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `VesselDesign` (PK: `entityId`) — A governed vessel design artifact specifying hull geometry, powertrain topology, and autonomy class for a zero-emission cargo ship.
- `GrandBlock` (PK: `entityId`) — A modular steel grand-block assembly unit fabricated in the shipyard cell for later hull integration.
- `PowertrainAssembly` (PK: `entityId`) — A zero-emission powertrain unit combining wind-assist, solar PV, hydrogen fuel-cell, LFP battery, and electric pod propulsion.
- `SeaTrialRecord` (PK: `entityId`) — A governed record of a sea trial event documenting performance, energy consumption, and autonomy behavior.
- `FleetVessel` (PK: `entityId`) — A commissioned zero-emission autonomous cargo vessel operating within the funadaiku fleet.
- `ShipyardCell` (PK: `entityId`) — A shipyard production cell responsible for a specific fabrication or integration process stage.
