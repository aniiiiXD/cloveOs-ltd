# Clove: bringing AI into harder-to-serve working environments

Research date: 15 November 2026. Product opportunity and film-development research, not a statement of shipped Clove capabilities. The user's correction is that the story has become too focused on office work. This note explores factories, field equipment and infrastructure where deployment itself is difficult. Existing film exports and product code are unchanged.

## Finding

The opportunity is useful intelligence alongside physical work: equipment, local records, cameras, sensors and people. Local execution is one requirement; integration, data quality, model evaluation and day-to-day operation are equally important.

NIST identifies heterogeneous sensing/control integration, industrial data management and dependable operation as major manufacturing AI challenges. Siemens documents an industrial architecture with equipment connectors, offline model execution and model distribution/monitoring. These establish an existing category with substantial incumbents, not an untouched market. Clove would need a narrow task, a workable installation and measured results to differentiate. [NIST roadmap](https://www.nist.gov/publications/2026-roadmap-artificial-intelligence-and-machine-learning-smart-manufacturing) · [Siemens architecture](https://www.siemens.com/en-us/content/architecture-hub/ai-suite/)

## Opportunities to explore

The workflows below are proposals inferred from the cited industrial patterns. Competitor implementations demonstrate feasibility in their own settings; they do not validate a Clove implementation.

| Environment | Why adoption can be difficult | Proposed useful job | What a Clove demonstration would require |
|---|---|---|---|
| Factory maintenance, including smaller plants with mixed-age equipment | Machine-specific knowledge, separate logs/manuals, legacy interfaces and constrained maintenance resources | Combine an alarm record, recent maintenance history and approved instructions into a prioritized investigation for a technician | One equipment family, a curated document set, real or explicitly synthetic logs, evaluation cases and local inference testing |
| Textile, metal-part, electronics or packaging inspection | Appearance varies with material, illumination, camera placement and line speed | Flag suspected defects or missing components and route uncertain cases to an inspector | Fixed imaging setup, representative good/defective samples, a vision model, false-positive/false-negative measurement and throughput testing |
| Water treatment and distributed pump stations | Aging SCADA systems, dispersed assets and local response requirements | Detect unusual pressure/flow/power patterns; prepare a maintenance investigation or forecast demand for operator planning | Timestamped telemetry, asset context, a validated time-series model and a read-only integration with existing monitoring |
| Wind/solar sites and industrial energy assets | Remote equipment, large inspection datasets, specialist interpretation and maintenance access | Prioritize inspection findings, link them to asset history, or forecast site output with an uncertainty range | Suitable inspection images or sensor/weather histories, a specialist model and field validation; local execution tested separately |
| Underground mines and heavy-equipment service | Uneven connectivity, OEM-specific data, fragmented equipment records and difficult operating conditions | Make service knowledge available locally and prioritize equipment-health exceptions for the maintenance team | Equipment-owner access, supported data interfaces, offline document/model packaging and site-approved deployment hardware |
| Agricultural equipment and rural processing sites | Moving machinery, dust/light changes, limited connectivity and highly local conditions | Inspect produce or equipment images locally; support a worker with equipment-specific knowledge | A narrow visual or knowledge task, representative field samples, suitable hardware and testing across actual operating conditions |
| Cold-chain and food-processing facilities | Sparse/noisy telemetry, changing operating modes and limited specialist availability | Identify abnormal temperature patterns and prioritize an inspection before a batch is affected | Sensor quality checks, seasonal and operating-mode histories, documented escalation rules and validation against known events |

Maintenance is a documented industrial-assistant application, although the 2024 Siemens announcement described its on-premises approach as future work. Do not reuse that announcement as proof of an offline deployment. [Siemens announcement](https://press.siemens.com/global/en/pressrelease/siemens-industrial-copilot-expanded-adopted-thyssenkrupp)

For inspection, Cognex documents learning the appearance of acceptable parts, testing defective examples and setting thresholds that can leave cases unclassified. Bosch describes ViPAS as an internal R&D prototype; its status must stay distinct from a shipped product. [Cognex documentation](https://docs.cognex.com/1V_2610/web/EN/1V/en/Content/Topics/Help%20file/Workflow%20and%20Tools/AI%20tools/anomaly_detector.htm) · [Bosch ViPAS](https://www.bosch.com/research/research-fields/automation/research-on-industrial-automation/vipas-ai-in-automated-optical-inspection/)

Schneider discusses integrating AI and edge processing with existing water/wastewater SCADA. This supports the environment and integration pattern, not a claim that every Schneider product is offline. [Schneider application note](https://www.se.com/ae/en/download/document/998-23528764_GMA/)

GE Vernova describes crawler images of wind-blade interiors being analyzed for anomalies, followed by technician review. Its earlier account includes cloud processing: use it as evidence of an inspection workflow, not disconnected operation. [GE Vernova inspection account](https://www.gevernova.com/news/articles/blade-runners-ge-vernova-deploying-ai-enabled-machines-boost-wind-turbine-blade-quality)

Sandvik identifies greater connectivity challenges underground and the need for structured data as mining adopts AI. John Deere describes onboard cameras and a vision processing unit making plant-level detections, plus rugged hardware interfaces. These support the importance of equipment integration and environmental constraints. [Sandvik data-management discussion](https://www.mining.sandvik/en/landing-page/data-management-minings-biggest-digital-transformation-opportunity/) · [John Deere VPU](https://www.deere.com/en-us/industries/electronics/autonomy)

The cold-chain row is an adjacent opportunity proposed here, not a researched customer case. It should receive dedicated validation before selection.

## What the product could consist of

Proposed architecture:

`Local machine records / sensors / cameras / approved documents`

`→ task-specific inference + explicit rules`

`→ operator interface / inspection queue / maintenance workflow`

- A small language model can retrieve, summarize and explain approved knowledge and structured results.
- Vision models handle image inspection; forecasting/anomaly models handle numerical time series. A language model may explain their outputs but does not replace their validation.
- Explicit rules apply operating thresholds and escalation criteria. The first deployment should provide recommendations and review queues; existing controllers and safety interlocks retain authority.
- Placement depends on the task: a plant server, industrial PC, camera-side computer or technician device. Hardware suitability must be measured, not inferred from the model's parameter count.
- Offline operation includes local retrieval, authentication, model assets, storage and application dependencies. Test restart and operation without an external connection. Plan controlled updates, logging and rollback.
- A device working offline is not automatically a secure or certified air-gapped deployment.

Microsoft's hybrid guidance illustrates that different edge products have different disconnected-operation requirements and limits. Cloud, intermittent and fully disconnected modes need separate checks. [Microsoft architecture guidance](https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/hybrid-considerations)

## Best first Clove demonstration

Recommendation: **a local maintenance assistant for one equipment family**. This is a fit judgment based on Clove's existing language-model, document-evaluation and inference work, not validated demand research.

The demonstration should begin with a real task: an operator sees an alarm. They open the equipment record, receive the relevant approved instruction and prior service context, identify what information is missing, and choose the documented next step. A lost external connection can be part of the demonstration only after the entire local path has been verified. No invented fault diagnosis or automatic actuation.

Next, build a separate visual-inspection demonstration using properly labeled images. A third demonstration could address pump or energy-demand forecasting, but it needs a time-series dataset, baseline, held-out evaluation and uncertainty treatment before any performance story.

## Implications for the film and wireframes

Creative proposition: **Make AI your own. Bring it where the work happens.**

Three possible hero passages:

1. **At the machine:** asset tag, alarm, technician, a readable local instruction and a chosen next step.
2. **On the line:** a real part, a real inspection image, a suspected defect, an inspection decision.
3. **At the remote site:** a pump or energy asset, its measured history, a forecast or anomaly, an operator action.

Use a device and interface suited to each job: large touch targets and a short task flow for the technician, image-first review for quality inspection, time-series and asset context for the operator. Do not reuse one generic desk dashboard for all three. Voice input is an option to test in noisy conditions, not an assumed replacement for touch controls.

The spiral typography can introduce the idea; camera moves should then follow an actual input, result and action. Industrial stock footage alone cannot establish capability. Label concepts, and replace them with recorded demonstrations when those exist.

## Current Clove evidence boundary

The current finance demo and ContractNLI development evaluation support document-based work. They do not prove defect detection, equipment forecasting, field deployment or industrial safety performance. `backend/AIRGAP_RUNBOOK.md` is explicitly marked design only and is not a deployment attestation. This research does not launch compute, connect to operational equipment, install software, or change any product claims.
