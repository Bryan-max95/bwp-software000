export interface IndustryContent {
  id: string;
  name: string;
  problems: string[];
  solutions: string[];
  modules: string[];
  integrations: string[];
  benefits: string[];
}

export const industriesEs: IndustryContent[] = [
    {
      id: "retail",
      name: "Comercio y Retail",
      problems: [
        "Descuadres constantes de cajas registradoras y arqueos.",
        "Pérdida de control del inventario físico contra el sistema.",
        "Lentitud en la atención al cliente durante picos de venta."
      ],
      solutions: [
        "Sistemas POS integrados con arqueos de caja ciegos.",
        "Control de stock multidepósito en tiempo real.",
        "Soporte de periféricos locales para facturación ágil."
      ],
      modules: [
        "Punto de Venta (POS)",
        "Control de Inventarios y Bodegas",
        "Arqueos y Cierres de Cajas"
      ],
      integrations: [
        "Impresoras térmicas de tickets",
        "Lectores de códigos de barra",
        "Terminales bancarias de cobro"
      ],
      benefits: [
        "Arqueos de caja más fáciles de conciliar al final de la jornada.",
        "Atención más ágil en caja.",
        "Información actualizada de existencias."
      ]
    },
    {
      id: "hoteles",
      name: "Hoteles y Turismo",
      problems: [
        "Sobreventa de habitaciones (Overbooking) entre canales de reservas.",
        "Falta de comunicación sobre el estado de limpieza de habitaciones.",
        "Pérdida de cargos de consumos extras durante el check-out."
      ],
      solutions: [
        "Gestor de reservas en tiempo real integrado con PMS local.",
        "Panel visual dinámico para camaristas y limpieza.",
        "Software de bar/restaurante imputando cobros directo al folio."
      ],
      modules: [
        "Calendario y Control de Reservas",
        "Ama de Llaves & Estado de Habitaciones",
        "Facturación y Folio de Huéspedes"
      ],
      integrations: [
        "Sistemas de cerraduras de tarjetas",
        "Pasarelas de reservas internacionales",
        "POS de restaurante local"
      ],
      benefits: [
        "Mayor visibilidad de habitaciones disponibles.",
        "Recepción puede consultar qué habitaciones están listas.",
        "Los consumos se consolidan antes de la salida."
      ]
    },
    {
      id: "restaurantes",
      name: "Restaurantes",
      problems: [
        "Errores constantes en comandas enviadas a la cocina.",
        "Desperdicio y merma de insumos por falta de receta estándar.",
        "Falta de control de ventas entre salón y pedidos a domicilio."
      ],
      solutions: [
        "Sistemas de comandas móviles en tablets e impresoras de cocina.",
        "Control detallado de recetas con deducción automática de stock.",
        "Consolidación unificada de canales de venta."
      ],
      modules: [
        "Comandera Digital para Meseros",
        "Pantalla de Cocina (KDS)",
        "Control de Recetario y Costeo"
      ],
      integrations: [
        "Impresoras térmicas de cocina",
        "Plataformas de delivery online",
        "Lectores de comandas de código QR"
      ],
      benefits: [
        "Mayor precisión en las comandas.",
        "Mejor control del desperdicio de insumos.",
        "Cierres de turno más sencillos."
      ]
    },
    {
      id: "logistica",
      name: "Logística y Transporte",
      problems: [
        "Falta de trazabilidad física y geográfica de entregas en ruta.",
        "Pérdida de evidencias de recibo (firmas o fotografías).",
        "Planificación ineficiente de las rutas de despacho."
      ],
      solutions: [
        "Aplicación móvil para choferes con geolocalización.",
        "Captura digital de firmas de recibido y fotos de entregas.",
        "Planificador de despacho y ruteo inteligente."
      ],
      modules: [
        "Gestión de Flota e Historial de Unidades",
        "App de Conductor de Campo",
        "Programador de Rutas y Cargas"
      ],
      integrations: [
        "Dispositivos GPS de flotas",
        "Sistemas de mapas y rutas",
        "Lectores de código de barras de bultos"
      ],
      benefits: [
        "Seguimiento del despacho en tiempo real.",
        "Acceso inmediato a las evidencias de entrega.",
        "Mejor planificación del combustible y los tiempos de traslado."
      ]
    },
    {
      id: "almacenamiento",
      name: "Almacenamiento",
      problems: [
        "Dificultad para localizar existencias en bodegas grandes.",
        "Errores constantes en la preparación de pedidos (picking).",
        "Mala rotación de productos vencidos o perecederos."
      ],
      solutions: [
        "Sistemas de gestión de almacén (WMS) guiados por barra.",
        "Flujos interactivos de picking en terminales móviles.",
        "Alertas automatizadas de proximidad de vencimientos (PEPS)."
      ],
      modules: [
        "Mapa de Ubicaciones Físicas (Racks/Estantes)",
        "Control de Lotes y Fechas de Vencimiento",
        "Guiado de Picking y Packing"
      ],
      integrations: [
        "Lectores de códigos de barra portátiles",
        "Impresoras de etiquetas de estantería",
        "Integración ERP (SAP)"
      ],
      benefits: [
        "Mejor aprovechamiento del espacio físico.",
        "Mayor precisión en los despachos.",
        "Menos pérdidas por caducidad."
      ]
    },
    {
      id: "distribucion",
      name: "Distribución",
      problems: [
        "Falta de control de inventarios en camiones de reparto.",
        "Tardanza en el ingreso de pedidos tomados en el campo.",
        "Diferencias constantes entre facturas y cobros del repartidor."
      ],
      solutions: [
        "Sistemas de preventa y autoventa móvil integrados al ERP.",
        "Sincronización instantánea de stock de camiones.",
        "Módulo de liquidación diaria para conductores-repartidores."
      ],
      modules: [
        "Gestión de Rutas de Ventas",
        "App de Preventa y Catálogo Móvil",
        "Liquidación y Arqueo de Conductores"
      ],
      integrations: [
        "Impresoras portátiles bluetooth",
        "Servicios de mapas",
        "SAP Business One en backend"
      ],
      benefits: [
        "Los pedidos de campo llegan al almacén con mayor rapidez.",
        "Visibilidad de la mercadería en tránsito.",
        "Conciliación de cobros en un solo lugar."
      ]
    },
    {
      id: "inmobiliarias",
      name: "Inmobiliarias",
      problems: [
        "Retrasos y confusión en cobros recurrentes de alquileres.",
        "Dificultad para rastrear vencimientos de contratos de renta.",
        "Desorden en asignación de técnicos de reparaciones de propiedades."
      ],
      solutions: [
        "Software de cobros automáticos e historial de inquilinos.",
        "Alertas y firmas de prórrogas de contratos digitales.",
        "Bandeja de mantenimiento y tickets de atención."
      ],
      modules: [
        "Control de Propiedades y Unidades",
        "Gestor de Alquileres y Contratos",
        "Tickets de Mantenimiento y Proveedores"
      ],
      integrations: [
        "Pasarelas de pagos con tarjeta de crédito",
        "Servicios de firma digital de contratos",
        "Sistemas de notificaciones vía correo"
      ],
      benefits: [
        "Mejor seguimiento de alquileres pendientes.",
        "Historial unificado de incidencias por propiedad.",
        "Mayor visibilidad de contratos vigentes."
      ]
    },
    {
      id: "construccion",
      name: "Construcción",
      problems: [
        "Falta de control de materiales solicitados contra presupuestos.",
        "Dificultad en medir el avance físico real contra el financiero.",
        "Descontrol de subcontratistas, mano de obra y rendimientos."
      ],
      solutions: [
        "Gestor de presupuestos de obra detallado con control de APU.",
        "Registro de avances físicos y valuaciones de obra.",
        "Módulo de nóminas de campo integradas a proyectos."
      ],
      modules: [
        "Presupuesto de Obra e Historial de APUs",
        "Requerimientos y Órdenes de Materiales de Obra",
        "Control de Avance Físico y Valuaciones"
      ],
      integrations: [
        "Software CAD o BIM",
        "Carga masiva de planillas Excel",
        "Sistemas de compras corporativas"
      ],
      benefits: [
        "Detección temprana de desviaciones presupuestarias.",
        "Mayor precisión en el cálculo de costos unitarios.",
        "Historial de materiales despachados por fase."
      ]
    },
    {
      id: "salud",
      name: "Clínicas y Salud",
      problems: [
        "Historiales clínicos de pacientes traspapelados o ilegibles.",
        "Inasistencia recurrente de pacientes por falta de confirmación.",
        "Descontrol en cobros de honorarios médicos y aseguradoras."
      ],
      solutions: [
        "Expedientes clínicos digitales en la nube con altos accesos.",
        "Notificaciones masivas automáticas de confirmación de citas.",
        "Módulo de liquidaciones y copagos de seguros médicos."
      ],
      modules: [
        "Agenda de Citas Médicas e Historial",
        "Expediente Clínico Digital Integrado",
        "Facturación Médica, Copagos y Seguros"
      ],
      integrations: [
        "WhatsApp API de recordatorios",
        "Visores de imágenes médicas DICOM",
        "Pasarelas de pago online"
      ],
      benefits: [
        "Expediente disponible antes de la consulta.",
        "Mejor seguimiento de las citas.",
        "Conciliación más clara con aseguradoras y médicos."
      ]
    },
    {
      id: "educacion",
      name: "Educación",
      problems: [
        "Lentitud extrema en cobros de matrículas y mensualidades.",
        "Falta de comunicación directa de calificaciones e inasistencias.",
        "Dificultad en coordinar asignaturas, horarios y profesores."
      ],
      solutions: [
        "Portal de autoservicio escolar para cobros y calificaciones.",
        "Gestor de matrículas e historial académico unificado.",
        "Programador inteligente de horarios y cupos por aula."
      ],
      modules: [
        "Control Académico y Calificaciones",
        "Matrícula Online y Cobros Recurrentes",
        "Portal para Alumnos y Padres"
      ],
      integrations: [
        "Bancos locales para pagos escolares",
        "Plataformas de videollamadas",
        "Pasarelas de correos corporativos"
      ],
      benefits: [
        "Mayor visibilidad de mensualidades pendientes.",
        "Las familias pueden consultar las calificaciones.",
        "Horarios coordinados para profesores y estudiantes."
      ]
    },
    {
      id: "servicios",
      name: "Servicios Profesionales",
      problems: [
        "Dificultad para rastrear horas de consultores por proyecto.",
        "Lentitud en la facturación de servicios y contratos recurrentes.",
        "Falta de visibilidad de los márgenes de ganancia reales por cuenta."
      ],
      solutions: [
        "Control de tiempos (Timesheets) móvil y web por proyecto.",
        "Sistemas de facturación automatizada por hitos o abonos.",
        "Dashboards de costeo de horas y rentabilidad por cliente."
      ],
      modules: [
        "Registro de Tareas & Timesheets",
        "Gestión de Contratos y Cobros de Abonos",
        "Análisis de Rentabilidad por Proyecto"
      ],
      integrations: [
        "Calendarios corporativos",
        "Plataformas de firma electrónica",
        "Sistemas ERP financieros"
      ],
      benefits: [
        "Mejor registro de horas facturables.",
        "Emisión de facturas al alcanzar hitos.",
        "Visibilidad de la rentabilidad por cliente."
      ]
    },
    {
      id: "manufactura",
      name: "Manufactura",
      problems: [
        "Descontrol en el costo de la materia prima en órdenes de producción.",
        "Falta de trazabilidad de los operarios por fase de ensamble.",
        "Tiempos muertos por desabasto imprevisto de insumos básicos."
      ],
      solutions: [
        "Explosión de lista de materiales (BOM) estricta.",
        "Módulo de control de tiempos de operarios por estación.",
        "Cálculo de punto de reorden automático para insumos."
      ],
      modules: [
        "Lista de Materiales e Insumos (BOM)",
        "Órdenes de Producción y Fases de Trabajo",
        "Costeo de Producto Terminado"
      ],
      integrations: [
        "Sensores de maquinaria industrial",
        "Impresoras de códigos de barra",
        "Sistemas SAP Business One"
      ],
      benefits: [
        "Mejor cálculo del costo unitario.",
        "Menos interrupciones por falta de insumos.",
        "Compras alineadas con las necesidades de producción."
      ]
    },
    {
      id: "sucursales",
      name: "Empresas con varias sucursales",
      problems: [
        "Silos de información; imposibilidad de ver stock consolidado.",
        "Diferencias de precios y promociones no homologadas por tienda.",
        "Falta de control centralizado de los ingresos diarios."
      ],
      solutions: [
        "Plataforma centralizada en la nube con acceso multi-sucursal.",
        "Sincronizador central de catálogos de precios y ofertas.",
        "Consolidador financiero y transferencias de stock automáticas."
      ],
      modules: [
        "Catálogo de Precios y Ofertas Central",
        "Transferencias de Mercadería Inter-sucursal",
        "Consolidador de Cajas y Reportes Ejecutivo"
      ],
      integrations: [
        "APIs de nubes descentralizadas",
        "Impresoras térmicas remotas",
        "Servidores de bases de datos distribuidas"
      ],
      benefits: [
        "Visibilidad del inventario de toda la cadena.",
        "Precios y promociones consistentes.",
        "Cierres e información financiera consolidados."
      ]
    },
    {
      id: "publico",
      name: "Sector Público",
      problems: [
        "Lentitud en la gestión de solicitudes y trámites ciudadanos.",
        "Falta de transparencia en el seguimiento de expedientes públicos.",
        "Dificultad de los ciudadanos para realizar pagos de tasas online."
      ],
      solutions: [
        "Portal de trámites ciudadanos online con firma digital.",
        "Gestor documental público con trazabilidad de expedientes.",
        "Módulo de recaudación de impuestos municipales seguro."
      ],
      modules: [
        "Portal del Ciudadano & Ventanilla Única",
        "Gestión de Expedientes y Flujos de Aprobación",
        "Recaudación e Integración de Cajas de Cobro"
      ],
      integrations: [
        "Pasarelas de cobro bancario del estado",
        "Servicios de autenticación ciudadana",
        "Sistemas de archivo gubernamental"
      ],
      benefits: [
        "Menos filas para trámites habituales.",
        "Seguimiento del estado y el historial del expediente.",
        "Mayor facilidad para el pago de tasas."
      ]
    },
    {
      id: "sap",
      name: "Empresas con SAP Business One",
      problems: [
        "Altos costos de licencias SAP para registrar tareas operativas simples.",
        "Falta de soluciones móviles ágiles conectadas en tiempo real al ERP.",
        "Doble digitación manual de ventas de campo o inventario a SAP."
      ],
      solutions: [
        "Desarrollo de portales web y apps móviles satélite conectadas.",
        "Sincronización bidireccional mediante Service Layer.",
        "Módulos simplificados de facturación de campo, cobros y bodegas."
      ],
      modules: [
        "Sincronizador BWP API",
        "Portal Web para Vendedores Externos",
        "App de Bodega para Inventarios Físicos"
      ],
      integrations: [
        "SAP Service Layer / DI API",
        "SQL Server o SAP HANA de la empresa",
        "Terminales de cobro móvil"
      ],
      benefits: [
        "Uso más eficiente de las licencias SAP.",
        "Menos doble digitación de datos.",
        "Operaciones de campo conectadas a las finanzas del ERP."
      ]
    }
  ];

export const industriesEn: IndustryContent[] = [
  {
    id: "retail", name: "Retail",
    problems: ["Differences between register totals and cash counts.", "Physical stock does not match inventory records.", "Long checkout lines during busy periods."],
    solutions: ["Point of sale with blind cash counts.", "Live stock levels across warehouses.", "Local checkout hardware for faster invoicing."],
    modules: ["Point of sale", "Inventory and warehouses", "Register counts and closing"],
    integrations: ["Receipt printers", "Barcode scanners", "Card payment terminals"],
    benefits: ["Easier reconciliation at close.", "Faster checkout.", "Up-to-date stock information."]
  },
  {
    id: "hoteles", name: "Hotels and tourism",
    problems: ["Overbooking across reservation channels.", "Front desk and housekeeping see different room statuses.", "Extra charges are missed at checkout."],
    solutions: ["A live booking calendar connected to the property management system.", "A housekeeping dashboard for room status.", "Restaurant and bar charges posted to the guest folio."],
    modules: ["Reservations calendar", "Housekeeping and room status", "Guest folios and invoicing"],
    integrations: ["Key card systems", "Online booking channels", "Restaurant POS"],
    benefits: ["Better visibility of room availability.", "Front desk knows when rooms are ready.", "Guest charges are consolidated before checkout."]
  },
  {
    id: "restaurantes", name: "Restaurants",
    problems: ["Orders reach the kitchen with errors.", "Ingredient waste without standard recipes.", "Dine-in and delivery sales are recorded separately."],
    solutions: ["Tablet ordering connected to kitchen printers.", "Recipe-based stock deductions.", "Sales channels in one system."],
    modules: ["Server order entry", "Kitchen display system", "Recipes and costing"],
    integrations: ["Kitchen printers", "Online delivery platforms", "QR order scanners"],
    benefits: ["More accurate kitchen orders.", "Better control over ingredient waste.", "Simpler cashier shift closing."]
  },
  {
    id: "logistica", name: "Logistics and transportation",
    problems: ["Deliveries are hard to locate in transit.", "Paper delivery confirmations are lost.", "Dispatch routes are difficult to plan."],
    solutions: ["A GPS-enabled driver app.", "Digital signatures and photographic proof of delivery.", "Dispatch and route planning."],
    modules: ["Fleet and vehicle history", "Driver app", "Route and load scheduling"],
    integrations: ["Fleet GPS devices", "Mapping and routing services", "Parcel barcode readers"],
    benefits: ["Live dispatch status.", "Immediate access to proof of delivery.", "Better planning of fuel use and journey time."]
  },
  {
    id: "almacenamiento", name: "Warehousing",
    problems: ["Items are difficult to locate in large warehouses.", "Picking errors delay fulfillment.", "Perishable products expire before dispatch."],
    solutions: ["Barcode-directed warehouse management.", "Guided picking on handheld devices.", "Expiration alerts and first-in, first-out rotation."],
    modules: ["Rack and bin locations", "Lots and expiration dates", "Picking and packing"],
    integrations: ["Handheld barcode scanners", "Shelf label printers", "ERP and SAP integration"],
    benefits: ["Better use of storage space.", "More accurate shipments.", "Fewer losses from expired stock."]
  },
  {
    id: "distribucion", name: "Distribution",
    problems: ["Limited visibility into truck inventory.", "Delays entering orders taken in the field.", "Discrepancies between invoices and driver collections."],
    solutions: ["Mobile order entry and direct sales connected to the ERP.", "Live truck inventory updates.", "End-of-day driver settlement."],
    modules: ["Sales route management", "Mobile order entry and catalog", "Driver settlement and cash counts"],
    integrations: ["Portable Bluetooth printers", "Mapping services", "SAP Business One"],
    benefits: ["Field orders reach the warehouse promptly.", "Visibility into goods in transit.", "Consolidated collections and settlement."]
  },
  {
    id: "inmobiliarias", name: "Real estate",
    problems: ["Delayed recurring rent collection.", "Lease expirations are hard to track.", "Maintenance assignments are scattered."],
    solutions: ["Automated billing and tenant histories.", "Lease renewal alerts and digital signatures.", "Maintenance tickets and work queues."],
    modules: ["Properties and units", "Rent and leases", "Maintenance and vendors"],
    integrations: ["Card payment gateways", "Electronic signature services", "Email notifications"],
    benefits: ["Clearer rental collection follow-up.", "Maintenance history by property.", "Greater visibility into active leases."]
  },
  {
    id: "construccion", name: "Construction",
    problems: ["Material requests are difficult to reconcile against budgets.", "Physical progress is hard to compare with spending.", "Subcontractor labor and output are hard to track."],
    solutions: ["Project budgets with unit cost analysis.", "Progress and valuation records.", "Field payroll linked to projects."],
    modules: ["Budgets and unit cost history", "Material requests and orders", "Progress measurements and valuations"],
    integrations: ["CAD or BIM software", "Bulk Excel imports", "Procurement systems"],
    benefits: ["Earlier visibility into budget deviations.", "More precise unit costs.", "Material dispatch history by phase."]
  },
  {
    id: "salud", name: "Clinics and healthcare",
    problems: ["Missing or illegible patient records.", "Missed appointments without confirmation.", "Difficulty reconciling professional fees and insurer payments."],
    solutions: ["Cloud-based patient records.", "Automated appointment confirmations.", "Insurance settlement and copayment management."],
    modules: ["Appointments and visit history", "Electronic health records", "Medical billing, insurance and copayments"],
    integrations: ["WhatsApp reminders", "DICOM image viewers", "Online payment gateways"],
    benefits: ["Records available before a visit.", "Better appointment follow-up.", "Clearer reconciliation with insurers and physicians."]
  },
  {
    id: "educacion", name: "Education",
    problems: ["Slow enrollment and tuition collection.", "Limited visibility into grades and attendance.", "Scheduling teachers, classes and rooms is difficult."],
    solutions: ["A self-service portal for payments and grades.", "Enrollment and unified academic records.", "Scheduling with classroom capacity controls."],
    modules: ["Student records and grades", "Online enrollment and recurring payments", "Student and family portal"],
    integrations: ["Local banks", "Video conferencing platforms", "Institutional email services"],
    benefits: ["Better visibility into outstanding tuition.", "Timely access to grades for families.", "Coordinated timetables for teachers and students."]
  },
  {
    id: "servicios", name: "Professional services",
    problems: ["Consultant time is difficult to track per project.", "Recurring services and retainers take time to invoice.", "Account profitability is hard to measure."],
    solutions: ["Mobile and web timesheets.", "Milestone and recurring invoicing.", "Dashboards for labor cost and client profitability."],
    modules: ["Tasks and timesheets", "Contracts and retainer billing", "Project profitability"],
    integrations: ["Business calendars", "Electronic signature platforms", "Finance ERP systems"],
    benefits: ["Better records of billable hours.", "Automatic invoicing at milestones.", "Visibility into profitability by client."]
  },
  {
    id: "manufactura", name: "Manufacturing",
    problems: ["Material costs are hard to trace to production orders.", "Operator time is not tracked by assembly stage.", "Unplanned shortages interrupt production."],
    solutions: ["Bill of materials calculations.", "Operator time tracking at each station.", "Reorder point calculations."],
    modules: ["Bills of materials", "Production orders and work stages", "Finished goods costing"],
    integrations: ["Machinery sensors", "Barcode printers", "SAP Business One"],
    benefits: ["Better unit cost estimates.", "Reduced downtime from shortages.", "Purchasing aligned with production requirements."]
  },
  {
    id: "sucursales", name: "Multi-location businesses",
    problems: ["Stock information is isolated by location.", "Prices and promotions differ across stores.", "Daily revenue is difficult to consolidate."],
    solutions: ["A shared cloud platform with location-based access.", "Central pricing and promotion catalogs.", "Financial consolidation and stock transfers."],
    modules: ["Central price catalog", "Inter-branch stock transfers", "Register consolidation and executive reports"],
    integrations: ["Cloud APIs", "Remote receipt printers", "Distributed databases"],
    benefits: ["Inventory visibility across the chain.", "Consistent pricing and promotions.", "Consolidated financial and closing reports."]
  },
  {
    id: "publico", name: "Public sector",
    problems: ["Long processing times for citizen requests.", "Case progress is difficult to follow.", "Residents have limited options for paying fees online."],
    solutions: ["Online services with digital signatures.", "Document and case tracking.", "Municipal tax collection tools."],
    modules: ["Citizen self-service portal", "Cases and approval workflows", "Revenue collection and payment desks"],
    integrations: ["Public-sector banking gateways", "Citizen identity services", "Government records systems"],
    benefits: ["Shorter queues for routine services.", "Visible case status and history.", "Easier payment of public fees."]
  },
  {
    id: "sap", name: "Companies using SAP Business One",
    problems: ["Licensing costs for simple operational tasks.", "Mobile teams lack real-time ERP access.", "Sales and inventory are entered twice."],
    solutions: ["Companion portals and mobile apps.", "Two-way synchronization through Service Layer.", "Field invoicing, collections and warehouse modules."],
    modules: ["BWP API synchronization", "Field sales portal", "Warehouse stock count app"],
    integrations: ["SAP Service Layer and DI API", "SQL Server or SAP HANA", "Mobile payment terminals"],
    benefits: ["More targeted use of SAP licenses.", "Less duplicate data entry.", "Field transactions connected to ERP finance."]
  }
];
