import Link from 'next/link';
import StructuredData from './StructuredData';
import QualityCertifications from './QualityCertifications';
import {faqSchema,type FaqQuestion} from '../lib/faq-schema';

type AppendixContent={
  engineering:string;
  designNote:string;
  reviewNote:string;
  bullets:string[];
  faqs:FaqQuestion[];
  qualityHeading?:string;
  trustBlock?:boolean;
};

const content:Record<string,AppendixContent>={
  'markets-index':{
    engineering:'Across industries, begin with the job the component must perform, its interfaces and the conditions it will meet. PARK moulds closed-cell Expanded Polypropylene (EPP) at custom densities from 20–200 g/L. For returnable dunnage, 30–60 g/L is the standard range; grade and geometry still need to be matched to the application.',
    designNote:'A cross-functional brief is useful when procurement, engineering and operations share responsibility. Record the part owner, drawing revision, assembly interfaces and conditions that matter most. For packaging, map the full journey from pack-out through delivery, empty-pack collection and return. These details help distinguish a material discussion from the requirements of the finished part and its supply-chain role.',
    reviewNote:'Compare pack concepts against the payload, handling conditions and return route before settling on a packaging specification.',
    bullets:['EPP operating range: -40°C to +110°C; confirm the full assembly conditions.','Returnable designs can be planned for 100+ closed-loop supply-chain trips.','EPP is Resin Code 5 and 100% recyclable.'],
    faqs:[
      {question:'How should a team compare EPP across different industries?',answer:'Start with the part, load, interfaces, operating conditions and service-life target. Then compare candidate grades and geometries against those requirements. The 20–200 g/L range describes custom moulding options, not a universal grade recommendation.'},
      {question:'When is 30–60 g/L relevant?',answer:'This is the standard density range for returnable dunnage. It is a starting point for a packaging discussion; the finished part, payload, handling route and acceptance criteria determine the design.'},
      {question:'What information helps PARK review an application?',answer:'Share a drawing or sample, dimensions, load or payload, operating temperatures, assembly interfaces and intended service life. For returnables, also describe cleaning, inspection and the closed-loop route.'},
    ],
  },
  'materials-index':{
    engineering:'Material selection connects a moulded density to geometry, load, temperature and the expected service environment. PARK uses closed-cell Expanded Polypropylene (EPP), with custom moulding densities from 20–200 g/L. The standard returnable-dunnage range is 30–60 g/L, while the finished design must still be assessed as a complete component.',
    designNote:'When comparing candidate grades, keep the component shape and test conditions consistent. Note the surfaces carrying load, the contact area, support points and any temperature exposure. For a returnable part, include cleaning and handling in the review. A density range can narrow a conversation, but the drawing, operating brief and agreed evaluation criteria are needed to discuss a particular application.',
    reviewNote:'Keep each grade discussion linked to a representative geometry, defined loading and the operating profile for the finished part.',
    bullets:['Discuss grade and geometry together; density alone does not define performance.','The EPP operating temperature range is -40°C to +110°C.','For returnable applications, plan around 100+ closed-loop trips; EPP is Resin Code 5 and 100% recyclable.'],
    faqs:[
      {question:'Does a higher EPP density automatically suit a higher load?',answer:'Density is one design input, alongside wall sections, support locations, contact area and part geometry. Share the load case and interfaces so candidate moulded parts can be assessed for the application.'},
      {question:'What does the 20–200 g/L range describe?',answer:'It is PARK’s custom EPP moulding density range. Standard returnable dunnage uses 30–60 g/L. The appropriate density depends on the finished component and its intended use.'},
      {question:'Can the EPP operating range be used as the equipment rating?',answer:'No. The stated material operating range is -40°C to +110°C. Confirm the temperature profile and suitability of the complete assembly, including its interfaces and any other materials.'},
    ],
  },
  'products-index':{
    engineering:'Product selection should begin with the part being protected, supported, insulated or integrated, then move to geometry, fit and use conditions. PARK moulds closed-cell Expanded Polypropylene (EPP) at custom densities from 20–200 g/L. Standard returnable dunnage is 30–60 g/L; specific product designs depend on the application brief.',
    designNote:'For an initial comparison, group product options by the job they perform and the interfaces they must fit. Gather drawings, dimensions, payload or load, operating conditions and assembly constraints before asking for a recommendation. If the product is returnable packaging, also describe the route, cleaning, inspection and empty-pack return plan so that the complete format can be discussed.',
    reviewNote:'Use the product drawing and operating brief to identify interfaces, loads and conditions that need evaluation before selection.',
    bullets:['Review the EPP operating range of -40°C to +110°C against the full application.','Plan returnable packaging for 100+ closed-loop supply-chain trips where suitable.','EPP is Resin Code 5 and 100% recyclable.'],
    faqs:[
      {question:'What should an OEM include in a product enquiry?',answer:'Include the product or component drawing, dimensions, intended use, load or payload, assembly interfaces, operating temperatures and quantity requirement. These details help frame a product-specific engineering discussion.'},
      {question:'Are all products made at the same EPP density?',answer:'No single density is appropriate for every product. PARK offers custom moulding from 20–200 g/L; standard returnable dunnage uses 30–60 g/L. Geometry and application requirements guide the selection.'},
      {question:'How should a returnable product be specified?',answer:'Describe the payload, handling route, cleaning and inspection process, and how empty packaging returns. Designs can be planned for 100+ closed-loop supply-chain trips, with suitability confirmed for the intended route.'},
    ],
  },
  'solutions-index':{
    engineering:'A useful solution brief states the challenge in measurable terms: what must be protected, insulated, positioned or reduced, and in which operating conditions. Closed-cell Expanded Polypropylene (EPP) can be custom moulded at 20–200 g/L. Standard returnable dunnage uses 30–60 g/L, with the final design tied to the complete application.',
    designNote:'Bring the current format and the reason for review into the conversation. Define the part, where it sits in the assembly, what it contacts and how it is handled. Record operating temperatures and service-life expectations. When transport packaging is involved, add payload, route and return logistics. A clear problem statement gives engineering and purchasing a shared basis for comparing a proposed design.',
    reviewNote:'Write down the current problem and the result needed so a proposed component or pack can be reviewed against the brief.',
    bullets:['Check the -40°C to +110°C EPP operating range against the real temperature profile.','For suitable returnable systems, plan for 100+ closed-loop supply-chain trips.','EPP uses Resin Code 5 and is 100% recyclable.'],
    faqs:[
      {question:'How should a team define an EPP design challenge?',answer:'Describe the current part or packaging, the issue to solve, its dimensions, load, interfaces, operating conditions and service-life target. Clear constraints help focus design and validation discussions.'},
      {question:'Can EPP density be selected before geometry is known?',answer:'A preliminary range can be discussed, but density should be considered with geometry and load conditions. PARK’s custom moulding range is 20–200 g/L; 30–60 g/L is standard for returnable dunnage.'},
      {question:'What is needed to assess a closed-loop packaging solution?',answer:'Share payload, route, handling, cleaning and inspection details, plus how empty packs return. A suitable returnable design can be planned for 100+ supply-chain trips and reviewed against the actual loop.'},
    ],
  },
  'markets-mobility':{
    engineering:'Automotive programmes need components that fit surrounding parts and the assembly sequence. Start with the vehicle interface, load case, available envelope and operating conditions, then discuss a moulded closed-cell Expanded Polypropylene (EPP) design. Custom moulding densities span 20–200 g/L; selection depends on the specific component and its validation plan.',
    designNote:'For supplier review, identify the vehicle programme and component location, then attach a drawing with relevant datums and clearances. Note the assembly sequence, expected contact or support areas and any defined evaluation conditions. Keep returnable packaging as a separate part of the brief: its payload, handling route and recovery process determine how the closed-loop dunnage should be considered.',
    reviewNote:'Use programme drawings and stated interfaces to keep a candidate component aligned with the specific vehicle application.',
    bullets:['Compare the -40°C to +110°C EPP operating range with the vehicle environment.','Resin Code 5 EPP is 100% recyclable.','For returnable automotive dunnage, 30–60 g/L is standard and 100+ closed-loop trips can be planned.'],
    faqs:[
      {question:'What should an automotive EPP component brief include?',answer:'Provide the drawing, installation interfaces, load case, packaging or assembly constraints, temperature profile and validation requirements. State the programme context and any customer-defined acceptance criteria.'},
      {question:'Is 30–60 g/L the density for every mobility component?',answer:'No. That range is standard for returnable dunnage. Custom EPP moulding spans 20–200 g/L, and the appropriate grade depends on component geometry and its application requirements.'},
      {question:'How can automotive parts move through a closed-loop route?',answer:'For returnable packaging, map payload, collection, inspection, cleaning and return handling. The dunnage can be planned for 100+ supply-chain trips, subject to the finished design and operating route.'},
    ],
  },
  'markets-hvac':{
    engineering:'HVAC component development starts with equipment geometry, airflow path, connection points, service access and the intended temperature profile. Closed-cell Expanded Polypropylene (EPP) supports custom moulded forms at 20–200 g/L. Review the finished component and assembly requirements together before selecting a density or confirming fit.',
    designNote:'A useful HVAC drawing identifies inlet and outlet interfaces, mounting points, service clearances and adjoining parts. Add the operating profile and any assembly constraints that affect the shape. If packaging is required for component movement, provide the payload, route and handling steps separately. This lets the review distinguish the moulded equipment part from its transport format and evaluate each around its actual use.',
    reviewNote:'Record connection positions and equipment interfaces clearly so the component layout can be reviewed against the assembly.',
    bullets:['Compare operating conditions with the EPP range of -40°C to +110°C.','Use Resin Code 5 EPP, which is 100% recyclable.','For returnable HVAC component packaging, standard dunnage density is 30–60 g/L and routes can be planned for 100+ trips.'],
    faqs:[
      {question:'What information is useful for an HVAC EPP component review?',answer:'Share equipment geometry, airflow and connection details, service access needs, assembly interfaces and the operating temperature profile. Include a drawing or sample when available.'},
      {question:'Does the EPP temperature range confirm system performance?',answer:'The stated EPP operating range is -40°C to +110°C. Confirm suitability for the complete HVAC assembly and its actual exposure, interfaces and operating conditions.'},
      {question:'What density range can be considered for HVAC mouldings?',answer:'PARK’s custom EPP moulding range is 20–200 g/L. Select a candidate density with the component geometry, interfaces and requirements in view; 30–60 g/L is the standard range for returnable dunnage.'},
    ],
  },
  'markets-defence':{
    engineering:'Protective packaging for defence equipment should be specified around the authorised item, its contact surfaces, storage orientation, handling route and documentation needs. Closed-cell Expanded Polypropylene (EPP) can be custom moulded at 20–200 g/L. The finished package should be reviewed against the actual payload and use conditions.',
    designNote:'Keep the request specific to the authorised item and approved application. Provide the case envelope, orientation, contact points, payload and expected handling sequence, along with customer-defined documentation requirements. For a returnable format, identify who inspects, cleans, collects and returns empty packaging. Review the pack and route together so that the conversation stays grounded in the intended use.',
    reviewNote:'Keep the item drawing, case envelope and approved handling conditions together in the project brief.',
    bullets:['Assess the stated -40°C to +110°C EPP operating range against the storage and transport profile.','EPP is Resin Code 5 and 100% recyclable.','For suitable returnable packaging, standard dunnage density is 30–60 g/L and the loop can be planned for 100+ trips.'],
    faqs:[
      {question:'What should be supplied for a protective packaging discussion?',answer:'Share item dimensions, contact points, orientation, payload, case envelope, handling route and storage conditions. Identify applicable customer requirements and the documentation needed to assess the package.'},
      {question:'Can a moulded EPP package be planned for repeated use?',answer:'A returnable design can be planned for 100+ closed-loop supply-chain trips. The finished packaging and route should be considered together, including inspection, handling, cleaning and return processes.'},
      {question:'What does the standard 30–60 g/L range apply to?',answer:'It is the standard density range for returnable dunnage. Custom EPP moulding is available from 20–200 g/L; the application brief guides which range to evaluate.'},
    ],
  },
  'markets-sports-leisure':{
    engineering:'Sports, leisure and early-childhood components must be considered as part of the complete product, including user contact, fit, attachments and the applicable product validation. PARK custom moulds closed-cell Expanded Polypropylene (EPP) at 20–200 g/L. Density and geometry should be discussed against the component’s intended function.',
    designNote:'A product team can make the brief clearer by separating the component shape from the complete-product requirements. Identify the intended user, contact areas, attachment points, assembly sequence and evaluation plan. If reusable packaging is also needed for distribution, document its payload and return route independently. Those details prevent transport-packaging guidance from being mistaken for a sports or leisure component claim.',
    reviewNote:'Identify the intended user, part interfaces and product evaluation requirements before discussing a particular moulded shape.',
    bullets:['Check the -40°C to +110°C EPP operating range against the planned use conditions.','EPP is Resin Code 5 and 100% recyclable.','For reusable transport packaging, 30–60 g/L is standard returnable-dunnage density; suitable routes can be planned for 100+ trips.'],
    faqs:[
      {question:'What should be considered for a sports or leisure EPP part?',answer:'Define the user, fit, contact surfaces, attachment points, operating conditions and complete-product validation needs. Share component geometry and intended function before discussing candidate densities.'},
      {question:'Does the 20–200 g/L range specify a helmet liner grade?',answer:'It describes custom EPP moulding densities, not a product-specific recommendation. The finished liner geometry, fit, integration and product validation requirements need to guide the discussion.'},
      {question:'Where does the 100+ trip figure apply?',answer:'It applies to suitable closed-loop supply-chain and returnable packaging applications. It is not a claim about the use life of a sports or leisure component.'},
    ],
  },
  'products-sports-helmet-foam-liners':{
    engineering:'A helmet liner brief should cover the shell interface, available geometry, fit, ventilation openings and the requirements for evaluating the complete helmet. PARK custom moulds closed-cell Expanded Polypropylene (EPP) at 20–200 g/L; a candidate density must be reviewed in the context of the component and its validation plan.',
    designNote:'For a technical discussion, identify the helmet platform, liner regions, shell contact surfaces, attachment details and dimensional constraints. Provide the current drawing revision and the complete-product evaluation criteria defined by the programme. The material density range is a moulding option; it does not establish liner fit, product approval or safety performance without the applicable design and validation work.',
    reviewNote:'Include the shell drawing and programme criteria so liner geometry can be reviewed in its complete-product context.',
    bullets:['Compare the -40°C to +110°C EPP operating range with the intended environment.','EPP uses Resin Code 5 and is 100% recyclable.','The 30–60 g/L standard range and 100+ closed-loop trips relate to returnable dunnage, not helmet service-life claims.'],
    faqs:[
      {question:'What details help scope a helmet liner component?',answer:'Provide shell and liner interfaces, component dimensions, fit constraints, ventilation geometry and any programme-defined evaluation requirements. The full helmet design and applicable validation must be considered.'},
      {question:'Can density alone confirm a suitable helmet liner?',answer:'No. Density is one input alongside geometry, fit and integration. The 20–200 g/L figure is the custom EPP moulding range, not a grade recommendation or product approval.'},
      {question:'Does 100+ trips describe helmet use?',answer:'No. The 100+ figure refers to closed-loop supply-chain trips for suitable returnable applications. It does not state the service life or safety performance of a helmet liner.'},
    ],
  },
  'products-moulded-air-ducts':{
    engineering:'Moulded air duct development should start with the equipment envelope, airflow path, joins, mounting points and assembly sequence. Closed-cell Expanded Polypropylene (EPP) is custom moulded at 20–200 g/L. Discuss the complete part geometry and operating conditions so the design brief reflects the specific HVAC equipment.',
    designNote:'Include an equipment drawing that identifies duct connections, transitions, mounting locations and surrounding components. Add the expected operating profile and service-access constraints. If the duct will be shipped in a returnable pack, provide the packaging payload and route as a separate requirement. This supports a focused review of part geometry, assembly fit and the transport format without assuming an unverified airflow or thermal result.',
    reviewNote:'Show connection locations and adjoining components in the drawing to clarify equipment fit and assembly interfaces.',
    bullets:['Review the -40°C to +110°C EPP operating range against the equipment temperature profile.','EPP is Resin Code 5 and 100% recyclable.','For returnable transport packaging around components, 30–60 g/L is standard dunnage density and 100+ trips can be planned.'],
    faqs:[
      {question:'What should a moulded air duct RFQ include?',answer:'Include the equipment envelope, airflow path, connection and mounting details, assembly constraints, operating temperatures and available drawings. Clarify which interfaces and fit points need to be reviewed.'},
      {question:'What EPP density should be specified for an air duct?',answer:'PARK’s custom moulding range is 20–200 g/L, but the range does not identify a single suitable density. Review the geometry, interfaces and application conditions before selecting a candidate.'},
      {question:'Does 30–60 g/L apply to the duct itself?',answer:'That is the standard range for returnable dunnage. It can inform packaging discussions for moving components; it is not a stated density requirement for an HVAC air duct.'},
    ],
  },
  'products-vehicle-floor-panels':{
    engineering:'Vehicle floor panel development is driven by the vehicle envelope, surrounding interfaces, assembly method and defined load conditions. PARK custom moulds closed-cell Expanded Polypropylene (EPP) at 20–200 g/L. Share the panel geometry and relevant programme requirements to discuss a component-specific design and evaluation plan.',
    designNote:'An automotive panel brief should identify the vehicle location, adjacent parts, mounting or retention interfaces and drawing datums. State the load conditions and assembly sequence that should inform the review. For packaging the panel between production stages, document the payload, route and handling separately. A clear split keeps the moulded component specification distinct from any returnable transport dunnage requirement.',
    reviewNote:'Include surrounding trim and attachment points so the panel outline and assembly interfaces can be reviewed together.',
    bullets:['Compare the -40°C to +110°C EPP range with the vehicle operating environment.','EPP uses Resin Code 5 and is 100% recyclable.','For returnable transport packaging, 30–60 g/L is standard dunnage density; suitable closed-loop routes can be planned for 100+ trips.'],
    faqs:[
      {question:'What information helps assess an EPP vehicle floor panel?',answer:'Provide the floor and adjacent component geometry, assembly interfaces, load conditions, operating temperature profile and programme-defined acceptance criteria. Drawings help identify fit and integration details.'},
      {question:'Is 20–200 g/L a specified floor panel density?',answer:'It is the custom EPP moulding density range, not a specific floor panel grade. The chosen density must be considered with part geometry, interfaces and the application requirements.'},
      {question:'Do the 100+ trips refer to vehicle panel life?',answer:'No. That figure concerns suitable returnable packaging in a closed-loop supply chain. It should not be read as a service-life claim for a vehicle floor panel.'},
    ],
  },
  'products-solar-cells-packaging':{
    engineering:'Solar cell packaging needs a brief that identifies the item dimensions, contact areas, pack layout, handling stages and return or recovery route. PARK custom moulds closed-cell Expanded Polypropylene (EPP) at 20–200 g/L. Discuss the geometry and payload before choosing a tray or protective format.',
    designNote:'Share the cell or module drawing, contact zones, pack count, stack arrangement and handling points. Note the conditions at each transfer stage, including storage and transport, and identify how empty packaging is collected and returned. These details help define a tray layout and the correct closed-loop discussion. Confirm the finished package against the actual payload and operating route before treating it as a specified solution.',
    reviewNote:'Mark cell contact areas and stack arrangement so each tray pocket can be discussed in the package context.',
    bullets:['Check the -40°C to +110°C EPP operating range against storage and transport conditions.','EPP is Resin Code 5 and 100% recyclable.','For suitable returnable solar-cell packaging, 30–60 g/L is standard dunnage density and a closed loop can be planned for 100+ trips.'],
    faqs:[
      {question:'What should a solar cell packaging brief contain?',answer:'Share cell dimensions, contact areas, payload, handling and stacking stages, pack layout, transport conditions and return requirements. A drawing or sample can help clarify the protective geometry.'},
      {question:'What density options are available for a custom tray?',answer:'PARK’s custom EPP moulding range is 20–200 g/L. Standard returnable dunnage uses 30–60 g/L. The appropriate candidate depends on the tray design and application requirements.'},
      {question:'How can reusable packaging fit a solar supply chain?',answer:'Describe collection, inspection, cleaning and return handling. Suitable closed-loop packaging can be planned for 100+ supply-chain trips; confirm the design against the actual route and payload.'},
    ],
  },
  'products-hard-disks-packaging':{
    engineering:'Hard-disk packaging development starts with drive dimensions, connector clearance, quantity per pack and the handling route. Closed-cell Expanded Polypropylene (EPP) can be custom moulded at 20–200 g/L. Compartment geometry and material density should be reviewed around the storage and transport requirements for the specific drive format.',
    designNote:'Provide a current drawing or sample, including connector locations and surfaces that need clearance. State the pack arrangement, handling stages, storage conditions and any customer-defined transport requirements. If additional requirements apply, identify them for project-specific review; this page does not claim an ESD certification or a tested performance result.',
    reviewNote:'Evaluate the complete fitted pack against the drive, handling route and requirements defined for the application.',
    bullets:['Custom EPP moulding density: 20–200 g/L; 30–60 g/L is standard for returnable dunnage.','EPP operating temperature range: -40°C to +110°C.','Resin Code 5 EPP is 100% recyclable; 100+ trips apply to suitable closed-loop packaging.'],
    qualityHeading:'Quality Standards & Manufacturing Scale',trustBlock:true,
    faqs:[
      {question:'What details are needed to design hard-disk EPP packaging?',answer:'Share the drive format, dimensions, connector clearance, quantity per pack, storage conditions and handling route. A drawing or sample helps define the compartment layout.'},
      {question:'Does EPP density alone confirm protection for a hard disk?',answer:'No. The 20–200 g/L range describes custom moulding options. Compartment geometry and transport requirements also need review for the intended drive and pack.'},
      {question:'Does this page claim ESD certification?',answer:'No. ESD certification or test results are not claimed here. Identify any customer-required ESD or transport criteria so they can be reviewed for the specific project.'},
    ],
  },
  'products-hydraulic-manifold-insulation':{
    engineering:'A hydraulic-manifold insulation brief should identify the equipment envelope, pipe connections, access points and operating conditions. Closed-cell Expanded Polypropylene (EPP) can be custom moulded at 20–200 g/L. Review a fitted shape around the manifold and its interfaces; density alone does not establish the behaviour of the complete assembly.',
    designNote:'Provide dimensions or a drawing showing each connection, service access requirement, adjoining part and available clearance. Include the temperature profile and assembly steps relevant to the application. Note which surfaces need coverage and which must remain accessible so the proposed form can be considered around the real equipment.',
    reviewNote:'Confirm the candidate geometry and material selection against the intended operating profile and assembly requirements.',
    bullets:['Custom EPP moulding density: 20–200 g/L; 30–60 g/L is standard for returnable dunnage.','EPP operating temperature range: -40°C to +110°C.','Resin Code 5 EPP is 100% recyclable; 100+ trips apply to suitable returnable packaging.'],
    qualityHeading:'Quality Standards & Manufacturing Scale',trustBlock:true,
    faqs:[
      {question:'What should a hydraulic-manifold insulation enquiry include?',answer:'Include a drawing, connection positions, dimensions, service access needs, operating temperatures and assembly constraints. Identify the surfaces to cover and the interfaces that need clearance.'},
      {question:'What EPP density should be used for a manifold form?',answer:'PARK’s custom moulding range is 20–200 g/L. Select a candidate only after reviewing the component geometry and application conditions; the range is not a project-specific recommendation.'},
      {question:'Does the stated temperature range guarantee the assembly rating?',answer:'No. The stated EPP operating range is -40°C to +110°C. Review the complete assembly and its actual temperature profile before confirming suitability.'},
    ],
  },
  'products-hvac-insulation-housings':{
    engineering:'HVAC insulation housing development depends on equipment geometry, thermal interfaces, joints, seals and service access. Closed-cell Expanded Polypropylene (EPP) can be custom moulded at 20–200 g/L. Discuss the housing as part of the complete equipment design, including surrounding components and the intended operating profile.',
    designNote:'Share an equipment drawing with connection locations, mounting points, wall transitions and adjacent parts. Note operating temperatures, access needed for maintenance and assembly constraints. These details help frame a fitted housing discussion without assuming a thermal result or equipment-level performance from the material range alone.',
    reviewNote:'Review the complete housing and equipment interfaces against the defined operating conditions and assembly needs.',
    bullets:['Custom EPP moulding density: 20–200 g/L; 30–60 g/L is standard for returnable dunnage.','EPP operating temperature range: -40°C to +110°C.','Resin Code 5 EPP is 100% recyclable; 100+ trips apply to suitable returnable packaging.'],
    qualityHeading:'Quality Standards & Manufacturing Scale',trustBlock:true,
    faqs:[
      {question:'What details help scope an HVAC insulation housing?',answer:'Provide the equipment envelope, connection and mounting points, adjacent parts, service access requirements and operating temperature profile. A drawing helps establish the housing interfaces.'},
      {question:'Can the EPP temperature range be treated as an HVAC rating?',answer:'No. -40°C to +110°C is the stated material operating range. The equipment and full assembly need review against their actual operating profile and interfaces.'},
      {question:'How should density be selected for a custom housing?',answer:'Custom EPP moulding is available from 20–200 g/L. Consider a candidate with the housing geometry and application brief; density alone does not specify equipment performance.'},
    ],
  },
  'products-drone-components':{
    engineering:'A drone-component brief should describe the assembly envelope, installed equipment, interfaces and defined impact or handling requirements. Closed-cell Expanded Polypropylene (EPP) can be custom moulded at 20–200 g/L. Review the proposed shape within the complete drone design; the material range alone does not establish flight, impact or safety performance.',
    designNote:'Provide a current assembly drawing with equipment locations, attachment interfaces, available clearances and the operating conditions. State the component’s role and any programme-defined evaluation requirements. Keep protective transit packaging as a separate part of the brief, including the item, pack quantity and handling route.',
    reviewNote:'Assess the finished component in its complete assembly against the project’s stated design and validation criteria.',
    bullets:['Custom EPP moulding density: 20–200 g/L; 30–60 g/L is standard for returnable dunnage.','EPP operating temperature range: -40°C to +110°C.','Resin Code 5 EPP is 100% recyclable; 100+ trips apply to suitable returnable packaging.'],
    qualityHeading:'Quality Standards & Manufacturing Scale',trustBlock:true,
    faqs:[
      {question:'What should a custom drone-component brief include?',answer:'Share the assembly envelope, installed equipment, interfaces, dimensions, operating conditions and project-defined evaluation requirements. Drawings help identify fit and clearance constraints.'},
      {question:'Does EPP density determine drone performance?',answer:'No. The 20–200 g/L range describes custom moulding options. It does not establish flight, impact or safety performance for the complete drone.'},
      {question:'Does the 100+ trip figure apply to drone components?',answer:'No. It applies to suitable closed-loop returnable packaging, not the service life of a drone component. Transit packaging needs a separate application review.'},
    ],
  },
  'products-heat-pump-covers':{
    engineering:'Heat-pump cover development starts with the assembly envelope, pipe connections, openings, mounting points and access needs. Closed-cell Expanded Polypropylene (EPP) can be custom moulded at 20–200 g/L. Discuss a candidate form around the complete equipment and its temperature profile; do not infer system performance from the material range alone.',
    designNote:'Provide a drawing that shows adjoining components, connection positions, clearances and any service access needed after assembly. Include operating conditions and the assembly sequence. Identify whether the request concerns a component cover or separate returnable packaging, so design and transport requirements stay clear.',
    reviewNote:'Check the proposed form against the equipment interfaces and operating conditions defined for the project.',
    bullets:['Custom EPP moulding density: 20–200 g/L; 30–60 g/L is standard for returnable dunnage.','EPP operating temperature range: -40°C to +110°C.','Resin Code 5 EPP is 100% recyclable; 100+ trips apply to suitable closed-loop packaging.'],
    qualityHeading:'Quality Standards & Manufacturing Scale',trustBlock:true,
    faqs:[
      {question:'What details help develop a heat-pump cover?',answer:'Share the equipment envelope, openings, pipe connections, mounting points, adjoining components, service access needs and operating profile. A drawing helps define the fitted geometry.'},
      {question:'Does the stated EPP range confirm heat-pump system performance?',answer:'No. The stated material operating range is -40°C to +110°C. Review the full equipment assembly and its actual operating conditions before confirming suitability.'},
      {question:'Is 30–60 g/L the standard density for a heat-pump cover?',answer:'No. That range is standard for returnable dunnage. Custom EPP moulding spans 20–200 g/L; a candidate cover density depends on the part and its application.'},
    ],
  },
  'products-energy-absorbers-for-bumpers':{
    engineering:'A bumper energy-absorber brief should define the vehicle envelope, adjoining parts, interface geometry and programme load cases. Closed-cell Expanded Polypropylene (EPP) can be custom moulded at 20–200 g/L. Assess the finished absorber within the complete bumper assembly; the material range does not establish impact or vehicle safety performance.',
    designNote:'Share the relevant bumper drawing, component boundaries, attachment points, adjacent parts and programme-defined evaluation criteria. Describe the load cases and operating conditions to be considered. Keep transport dunnage requirements separate from the absorber’s component design and validation brief.',
    reviewNote:'Review the absorber geometry in the complete assembly against the specific programme requirements and validation plan.',
    bullets:['Custom EPP moulding density: 20–200 g/L; 30–60 g/L is standard for returnable dunnage.','EPP operating temperature range: -40°C to +110°C.','Resin Code 5 EPP is 100% recyclable; 100+ trips apply to suitable returnable packaging.'],
    qualityHeading:'Quality Standards & Manufacturing Scale',trustBlock:true,
    faqs:[
      {question:'What should a bumper absorber project brief include?',answer:'Provide the bumper envelope, component interfaces, adjacent parts, defined load cases and programme evaluation requirements. Include the drawing revision and validation plan where available.'},
      {question:'Does the EPP density range confirm impact performance?',answer:'No. The 20–200 g/L range describes custom moulding options. It does not establish an absorber’s impact or vehicle safety performance; assess the complete design against programme criteria.'},
      {question:'Do 100+ supply-chain trips describe bumper absorber life?',answer:'No. The 100+ figure applies to suitable closed-loop returnable packaging. It is not a service-life claim for a bumper absorber.'},
    ],
  },
};

export default function EngineeringSeoAppendix({page,productName}:{page?:string;productName?:string}){
  const entry=page?content[page]:undefined;
  const productEntry:AppendixContent|undefined=productName?{
    engineering:`For ${productName} projects, start with the part drawing, dimensions, interfaces, load or payload, and operating conditions. Closed-cell Expanded Polypropylene (EPP) is custom moulded at 20–200 g/L. Density is one design input; discuss a candidate component against the specific application brief.`,
    designNote:'Include the drawing revision, important contact surfaces, and any assembly or handling steps. For packaging, also describe payload, route, cleaning, inspection and the return plan. Keep the operating profile and any project-defined validation requirements with the brief.',
    reviewNote:'Review the finished design against its specified application; the material range alone does not confirm product suitability or performance.',
    bullets:['Custom EPP moulding density: 20–200 g/L; standard returnable dunnage: 30–60 g/L.','EPP operating temperature range: -40°C to +110°C.','Resin Code 5 EPP is 100% recyclable; 100+ closed-loop trips apply to suitable returnable packaging.'],
    faqs:[
      {question:`What information should I share about ${productName}?`,answer:'Share a drawing or sample, dimensions, interfaces, load or payload, and operating conditions. For packaging, include the transport route, handling, cleaning and return requirements.'},
      {question:'What EPP density options are available?',answer:'Custom EPP moulding is available across 20–200 g/L. The standard range for returnable dunnage is 30–60 g/L. These ranges are starting points, not a product-specific grade recommendation.'},
      {question:'Does 100+ trips apply to every EPP product?',answer:'No. The 100+ figure refers to suitable closed-loop returnable packaging. It is not a service-life claim for every product or component.'},
    ],
  }:undefined;
  const selected=entry||productEntry;
  if(!selected)return null;
  return <section className="section" aria-label="Engineering and quality information">
    <section className="detail-body">
      <div>
        <p className="eyebrow">APPLICATION ENGINEERING</p>
        <h2>Key Engineering &amp; Performance Advantages</h2>
        <p>{selected.engineering}</p>
        <p>{selected.designNote}</p>
        <p>{selected.reviewNote}</p>
      </div>
      <aside className="aside-box">
        <h3>Material reference</h3>
        <ul>{selected.bullets.map(item=><li key={item}>{item}</li>)}</ul>
      </aside>
    </section>
    <section className="section tight-top">
      <div className="section-heading">
        <div>
          <p className="eyebrow">CERTIFICATIONS</p>
          <h2>{selected.qualityHeading||'Quality Certifications'}</h2>
        </div>
      </div>
      {selected.trustBlock&&<p>PARK lists ISO 9001:2015, ISO 14001:2015, ISO 45001:2018 and MSME ZED Gold among its quality credentials. Review <Link href="/certifications/">certificate details</Link> or <Link href="/contact/">contact PARK</Link> to discuss your application.</p>}
      <QualityCertifications/>
    </section>
    <section className="section tight-top faq" aria-labelledby="engineering-faq-heading">
      <div className="section-heading">
        <div>
          <p className="eyebrow">BUYER FAQs</p>
          <h2 id="engineering-faq-heading">Frequently Asked Questions</h2>
        </div>
      </div>
      {selected.faqs.map(({question,answer})=><details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}
    </section>
    <StructuredData data={faqSchema(selected.faqs)}/>
  </section>;
}
