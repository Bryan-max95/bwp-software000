// Spanish copy is based on the original BWP service and delivery catalog.
export const homeContent = {
  es: {
    impact: [
      ["Control ejecutivo", "Reportes e indicadores reúnen ventas, costos y existencias para que la gerencia pueda decidir con información consolidada."],
      ["Operación conectada", "Caja, bodega, compras, finanzas y equipos de campo trabajan sobre los mismos movimientos."],
      ["Gobierno y seguridad", "Cada rol tiene permisos definidos. Las bitácoras y los respaldos permiten rastrear cambios y recuperar información."],
      ["Capacidad de crecimiento", "Una sucursal, un canal de venta o una integración pueden incorporarse como módulos de la misma plataforma."]
    ],
    layers: [
      ["Experiencia y canales", "Portales web, autoservicio B2B y B2C, aplicaciones móviles y estaciones de escritorio."],
      ["Procesos de negocio", "Ventas y CRM, compras, inventario, logística, administración y finanzas."],
      ["Integración y datos", "API, webhooks, SAP Business One, migraciones y reportes para gerencia."],
      ["Plataforma y control", "Identidad, permisos, auditoría, copias de seguridad y despliegues locales, en la nube o híbridos."]
    ],
    capabilities: [
      ["Desarrollo web empresarial", "Portales, ERP e intranets que permiten a distintos departamentos trabajar con la misma información.", "/servicios"],
      ["Software de escritorio", "Aplicaciones para Windows conectadas con impresoras térmicas, balanzas y lectores de códigos.", "/servicios"],
      ["Aplicaciones móviles", "Herramientas Android y multiplataforma para ventas en campo, despachos e inventarios.", "/servicios"],
      ["Integraciones y API", "Intercambio de pedidos, pagos y facturas con SAP Business One y los sistemas existentes.", "/integraciones"],
      ["Bases de datos y reportes", "Modelos de SQL Server, PostgreSQL y MySQL para consultar operaciones y preparar reportes ejecutivos.", "/tecnologias"],
      ["Desarrollo con Python, Rust y Go", "Automatización de procesos, componentes de alto rendimiento y servicios que atienden tareas concurrentes.", "/python-rust-go"]
    ],
    delivery: [
      ["Proyecto llave en mano", "Acordamos alcance, fases, entregables y criterios de aceptación para una implementación integral."],
      ["Evolución por módulos", "Ponemos en marcha el proceso prioritario y ampliamos la plataforma a medida que el equipo la adopta."],
      ["Integración especializada", "Diseñamos conectores y sincronizaciones entre los sistemas que la empresa ya opera."],
      ["Acompañamiento continuo", "Planificamos correcciones, mantenimiento y nuevas funciones después de la puesta en producción."]
    ],
    steps: [
      ["Análisis", "Documentamos el proceso, los problemas recurrentes y los objetivos del negocio."],
      ["Diseño", "Definimos módulos, flujos de trabajo, roles de usuario e interfaces."],
      ["Desarrollo", "Construimos entregas que el equipo puede revisar durante el proyecto."],
      ["Pruebas", "Validamos permisos, rendimiento, integraciones, periféricos y reglas de negocio."],
      ["Implementación", "Preparamos los servidores o la nube, migramos datos y capacitamos a los usuarios."],
      ["Soporte", "Damos seguimiento a la operación y acordamos las siguientes mejoras."]
    ],
    reasons: ["Diseño a la medida del proceso", "Integración con sistemas existentes", "Desarrollo multiplataforma", "Instalación local, en la nube o híbrida", "Bases de datos empresariales", "Arquitectura modular", "Seguridad desde el diseño", "Soporte después del lanzamiento", "Capacitación para los usuarios", "Acompañamiento técnico"]
  },
  en: {
    impact: [
      ["Management visibility", "Sales, costs and stock levels are brought together so managers can make decisions from a consistent set of records."],
      ["Connected operations", "Checkout, warehousing, purchasing, finance and field staff work from the same transactions."],
      ["Governance and security", "Each role has defined permissions. Audit logs and backups support tracing changes and recovering information."],
      ["Room to grow", "New locations, sales channels and integrations can become modules on the same platform."]
    ],
    layers: [
      ["Channels and user experience", "Web portals, B2B and B2C self-service, mobile apps and desktop workstations."],
      ["Business processes", "Sales and CRM, purchasing, inventory, logistics, administration and finance."],
      ["Integration and data", "APIs, webhooks, SAP Business One, data migration and management reporting."],
      ["Platform and controls", "Identity, permissions, audit trails, backups and cloud, on-premises or hybrid deployments."]
    ],
    capabilities: [
      ["Enterprise web development", "Portals, ERP systems and intranets that let departments work with shared information.", "/servicios"],
      ["Desktop software", "Windows applications connected to receipt printers, scales and barcode scanners.", "/servicios"],
      ["Mobile applications", "Android and cross-platform tools for field sales, deliveries and inventory counts.", "/servicios"],
      ["Integrations and APIs", "Exchange orders, payments and invoices with SAP Business One and existing systems.", "/integraciones"],
      ["Databases and reporting", "SQL Server, PostgreSQL and MySQL data models for operations and management reporting.", "/tecnologias"],
      ["Python, Rust and Go development", "Process automation, performance-critical components and services that handle concurrent work.", "/python-rust-go"]
    ],
    delivery: [
      ["End-to-end implementation", "We agree on scope, phases, deliverables and acceptance criteria for a complete implementation."],
      ["Phased development", "Launch the highest-priority process first and extend the platform as the team adopts it."],
      ["Specialist integration", "Connectors and synchronization services bring together the systems you already run."],
      ["Ongoing support", "Plan fixes, maintenance and functional improvements with us after launch."]
    ],
    steps: [
      ["Discovery", "Document workflows, recurring problems and business objectives."],
      ["Design", "Define modules, user roles, workflows and interfaces."],
      ["Development", "Build in increments your team can review throughout the project."],
      ["Testing", "Validate permissions, performance, integrations, peripherals and business rules."],
      ["Implementation", "Prepare servers or cloud resources, migrate records and train users."],
      ["Support", "Monitor the system in use and agree on the next improvements."]
    ],
    reasons: ["Software tailored to your workflows", "Integration with existing systems", "Cross-platform development", "On-premises, cloud or hybrid deployment", "Enterprise databases", "Modular architecture", "Security by design", "Post-launch support", "User training", "Technical guidance"]
  }
} as const;
