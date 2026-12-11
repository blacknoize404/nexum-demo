/* Nexum · Demo — datos de demostración.
   TODOS los negocios y personas son FICTICIOS. Las cifras marcadas «sim» son simuladas (🔴).
   Las marcadas «real» salen de 02 Base de conocimiento/Datos y cifras clave.md, con su fuente. */
window.NX_DATOS = {
  tasa: 975, // CUP por USD: cifra de referencia del pitch (Análisis de precios). El cobro real va a la tasa oficial flotante del día.

  negocio: {
    nombre: "Confitería Merengue y Canela",
    tipo: "Mipyme privada · Elaboración de dulces y confituras",
    municipio: "Cerro, La Habana",
    titular: "Marta Ledesma Ruiz",
    codigo: "DEMO-00417",
    trabajadores: 9,
    alta: "11 dic 2026"
  },

  auditoria: [
    { id: "registro", texto: "Inscripción en el registro mercantil", detalle: "Escritura de constitución y certificado de inscripción" },
    { id: "licencia", texto: "Licencia de la actividad", detalle: "Elaboración y venta de productos alimenticios" },
    { id: "fiscal", texto: "Situación fiscal al día", detalle: "Constancia de la ONAT del último período" },
    { id: "sanitaria", texto: "Licencia sanitaria", detalle: "Vigente hasta jun 2027" },
    { id: "bufete", texto: "Revisión del bufete socio", detalle: "Coteja los documentos y firma el dictamen" }
  ],

  fichas: [
    {
      id: "carton",
      nombre: "Recortes de cartón y papel",
      tecnico: "Cartón corrugado y papel kraft, recortes de troquelado y embalaje",
      cantidad: 400, unidad: "kg", cadencia: "mensual",
      ubicacion: "Cerro, La Habana",
      condicion: "Limpio, seco, sin grasa; en pacas atadas de ≈ 20 kg",
      foto: "carton"
    },
    {
      id: "azucar",
      nombre: "Azúcar invertida sobrante",
      tecnico: "Jarabe de azúcar invertida (≈ 75 °Brix), excedente de producción",
      cantidad: 60, unidad: "kg", cadencia: "mensual",
      ubicacion: "Cerro, La Habana",
      condicion: "En garrafas de 20 L selladas; consumir antes de 60 días",
      foto: "azucar"
    }
  ],

  coincidencias: [
    {
      ficha: "carton",
      actor: "Imprenta Papel Vivo",
      tipo: "Mipyme · Imprenta y cartonaje",
      municipio: "Plaza de la Revolución",
      km: 4, afinidad: 94,
      necesidad: "Compra cartón limpio para fabricar cajas: hasta 1,5 t al mes",
      hoy: "Hoy importa el cartón para sus cajas"
    },
    {
      ficha: "azucar",
      actor: "Destilería artesanal Alambique Azul",
      tipo: "Mipyme · Licores y cremas",
      municipio: "Diez de Octubre",
      km: 6, afinidad: 88,
      necesidad: "Busca azúcar invertida para licores de frutas: 50–80 kg al mes",
      hoy: "Hoy la prepara ella misma con azúcar comprada"
    }
  ],

  // Precio del cartón recuperado (CUP/kg). SIMULADO: no hay aún un precio con fuente en la base de conocimiento.
  precioCarton: {
    historico: [8.5, 8.8, 9.0, 8.7, 9.2, 9.6, 9.4, 9.9, 10.2, 10.0, 10.5, 10.8],
    prediccion: [11.0, 11.2, 11.3, 11.5, 11.6, 11.6, 11.7, 11.8],
    bandaMin: 10, bandaMax: 13, sugerido: 11
  },
  precioAzucar: { bandaMin: 160, bandaMax: 210, sugerido: 180 },

  compradores: [
    { actor: "Imprenta Papel Vivo", detalle: "Plaza · 4 km · verificada", afinidad: 94, precio: "11–12 CUP/kg" },
    { actor: "Punto de acopio estatal (ficticio)", detalle: "Cerro · 7,5 km · verificado", afinidad: 71, precio: "8–9 CUP/kg" },
    { actor: "Taller Papel Maché", detalle: "Centro Habana · 9 km · verificado", afinidad: 58, precio: "10 CUP/kg, pocas cantidades" }
  ],

  plantillas: [
    { id: "suministro", nombre: "Contrato de suministro de material reciclable", autor: "Subida por una imprenta de Boyeros", usos: 37, valoracion: 4.8 },
    { id: "compraventa", nombre: "Compraventa de materia prima entre mipymes", autor: "Subida por un bufete socio", usos: 112, valoracion: 4.6 },
    { id: "servicio", nombre: "Prestación de servicios de transporte de carga", autor: "Subida por una cooperativa de transporte", usos: 54, valoracion: 4.5 }
  ],

  contrato: { meses: 12, kgMes: 400, precio: 11 }, // operación del caso (simulada)

  // Cifras REALES (con fuente) que la demo muestra como contexto.
  reales: {
    rsu: { texto: "En Cuba se generan ≈ 2,69 Mt de residuos sólidos urbanos al año; se recicla el 40 % y ≈ 1 615 800 t van a vertederos o al medio.", fuente: "MINDUS (mar-2026), cifra del GER", conf: "🟡" },
    mipymes: { texto: "4 258 mipymes en La Habana (≈ 43 % del país), cierre de 2025.", fuente: "Ecosistema de negocios en La Habana (base de conocimiento)", conf: "🟡" },
    aluminio: { texto: "Compra de aluminio en una casa de materias primas: 60 CUP/kg (oct-2026, Nueva Gerona).", fuente: "periodicovictoria.cu", conf: "🟡" },
    comisiones: { texto: "Otros mercados de residuos cobran más: Polen 10 %, Resite 15 %; Cyrkl, 99 €/mes de suscripción.", fuente: "cyrkl.com · criptofacil.com", conf: "🟢/🟡" }
  },

  planes: [
    { id: "gratis", nombre: "Gratis", lema: "Entra al mercado", mes: 0, anio: 0,
      incluye: ["Ficha verificada en el catálogo", "Hasta 10 publicaciones (productos, servicios o residuos)", "Alertas básicas de coincidencia", "Biblioteca de plantillas de contrato"] },
    { id: "basico", nombre: "Básico", lema: "Hazte visible y encuentra", mes: 5, anio: 50,
      incluye: ["Publicaciones sin límite", "Buscador con filtros y contacto directo", "Precios de referencia oficiales y tasa del día", "Centro de ayuda y chat de soporte"] },
    { id: "avanzado", nombre: "Avanzado + IA general", lema: "Entiende tu mercado", mes: 15, anio: 150, destacado: true,
      incluye: ["Predicción de precios de su sector, con evidencia", "Emparejamiento y proveedores sugeridos", "Alertas semanales e informe mensual", "7 días de prueba de la IA especializada"] },
    { id: "empresarial", nombre: "Empresarial + IA especializada", lema: "Decide con tus propios datos", mes: 60, anio: 600, soloAnual: true,
      incluye: ["Predicción de sus propios productos e insumos", "Mapa de su cadena de suministro", "Plan de aprovechamiento de residuos e impacto", "Responsable de cuenta"] }
  ],

  // Vista de CETA: necesidades agregadas → contratos definidos (SIMULADO).
  ceta: {
    kpis: [
      { cifra: "1 240", texto: "actores verificados en el piloto" },
      { cifra: "318", texto: "necesidades sin oferta local" },
      { cifra: "3", texto: "contratos definidos propuestos este mes" }
    ],
    necesidades: [
      { necesidad: "Envases de cartón para alimentos", senal: "38 negocios lo piden · 12 imprentas con capacidad ociosa", contrato: "Diseño de una línea de cartonaje con cartón recuperado", tipo: "Servicio técnico + transferencia", estado: "Propuesto" },
      { necesidad: "Piezas de repuesto importadas", senal: "21 talleres buscan sustituirlas · 4 tornerías verificadas", contrato: "Fabricación local de 6 piezas de alta rotación", tipo: "I+D aplicada", estado: "En negociación" },
      { necesidad: "Residuos orgánicos de cafeterías", senal: "46 cafeterías los publican · sin comprador", contrato: "Estudio de compostaje para un consejo popular", tipo: "Estudio de factibilidad", estado: "Detectado" }
    ]
  }
};
