import { Product, Category } from "@/types";

export const PRODUCTS: Product[] = [
    {
        id: "1",
        slug: "micrometro-digital-exterior-coolant-proof",
        name: "Micrómetro Digital de Exterior Coolant Proof",
        model: "MDC-25SX",
        category: "Micrómetros",
        subcategory: "Digitales",
        shortDescription: "Micrómetro de alta precisión con protección IP65 contra refrigerantes y polvo.",
        fullDescription: "El micrómetro digital de exterior Coolant Proof de la serie MDC ofrece una precisión excepcional en entornos industriales exigentes. Cuenta con una pantalla LCD de fácil lectura, salida de datos y una durabilidad superior gracias a su protección IP65.",
        images: [
            "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=800"
        ],
        specs: [
            { label: "Rango de medición", value: "0 - 25 mm" },
            { label: "Precisión", value: "±1 µm" },
            { label: "Resolución", value: "0.001 mm" },
            { label: "Protección", value: "IP65 (Coolant Proof)" },
            { label: "Alimentación", value: "Batería SR44" },
            { label: "Salida de Datos", value: "Sí" }
        ],
        applications: [
            "Medición de piezas mecanizadas de precisión",
            "Control de calidad en líneas de producción",
            "Talleres de rectificado",
            "Industria automotriz y aeroespacial"
        ],
        priceRange: "$4,500 - $6,200 MXN"
    },
    {
        id: "2",
        slug: "calibrador-digital-absolut-aos",
        name: "Calibrador Digital Absolute AOS",
        model: "CD-6\"AX",
        category: "Calibradores",
        subcategory: "Digitales",
        shortDescription: "Calibrador con tecnología inductiva electromagnética para una medición impecable.",
        fullDescription: "Este calibrador digital utiliza el sensor AOS (Advanced Onsite Sensor) que ofrece mayor confiabilidad al no verse afectado por la suciedad en la escala. Su diseño ergonómico y pantalla grande permiten mediciones rápidas y precisas.",
        images: [
            "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1581092335397-9583ee92d0bb?auto=format&fit=crop&q=80&w=800"
        ],
        specs: [
            { label: "Rango de medición", value: "0 - 150 mm / 0 - 6\"" },
            { label: "Precisión", value: "±0.02 mm" },
            { label: "Resolución", value: "0.01 mm / .0005\"" },
            { label: "Certificación", value: "Certificado de Inspección incluido" },
            { label: "Peso", value: "168g" }
        ],
        applications: [
            "Uso general en mantenimiento industrial",
            "Mediciones rápidas de diámetros y profundidades",
            "Laboratorios de metrología ligera"
        ],
        priceRange: "$2,800 - $3,500 MXN"
    },
    {
        id: "3",
        slug: "indicador-caratula-digimatic-id-c",
        name: "Indicador de Carátula Digimatic ID-C",
        model: "543-390B",
        category: "Comparadores de carátula",
        subcategory: "Digitales",
        shortDescription: "Indicador digital avanzado con amplio rango de funciones y excelente legibilidad.",
        fullDescription: "El indicador ID-C de la serie 543 es un instrumento multifuncional con pantalla LCD orientable. Permite la fijación de límites de tolerancia y cuenta con salida de datos para integración con sistemas SPC.",
        images: [
            "https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&q=80&w=800"
        ],
        specs: [
            { label: "Rango de medición", value: "12.7 mm / .5\"" },
            { label: "Precisión", value: "0.003 mm" },
            { label: "Resolución", value: "0.001 mm" },
            { label: "Fuerza de medición", value: "1.5 N o menor" },
            { label: "Protección", value: "IP42" }
        ],
        applications: [
            "Medición de concentricidad",
            "Pruebas de planicidad",
            "Ajuste de máquinas herramienta",
            "Automatización de procesos"
        ],
        priceRange: "$7,200 - $9,000 MXN"
    },
    {
        id: "4",
        slug: "medidor-altura-linear-height-lh-600",
        name: "Medidor de Altura Linear Height LH-600",
        model: "LH-600F",
        category: "Medidores de altura",
        subcategory: "Especializados",
        shortDescription: "Sistema de medición 2D de alto rendimiento y precisión líder en su clase.",
        fullDescription: "El LH-600F es la cúspide de la medición de altura. Con una precisión de (1.1+0.6L/600)µm, ofrece capacidad de medición 2D vertical y horizontal, pantalla táctil a color y compensación automática de errores.",
        images: [
            "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800"
        ],
        specs: [
            { label: "Rango de medición", value: "0 - 600 mm (Recorrido del palpador)" },
            { label: "Precisión", value: "±1.1 + 0.6L/600 µm" },
            { label: "Resolución", value: "0.0001 mm / 0.001 mm" },
            { label: "Repetibilidad", value: "0.4 µm (2σ)" },
            { label: "Peso", value: "24 kg" }
        ],
        applications: [
            "Metrología de alta precisión",
            "Inspección final de piezas críticas",
            "Medición bidimensional de perforaciones",
            "Entornos de laboratorio controlados"
        ],
        priceRange: "$150,000 - $180,000 MXN"
    },
    {
        id: "5",
        slug: "durometro-rockwell-hr-530",
        name: "Durómetro Rockwell HR-530",
        model: "HR-530",
        category: "Durómetros",
        subcategory: "Rockwell",
        shortDescription: "Durómetro versátil con control electrónico de carga para mediciones rápidas y precisas.",
        fullDescription: "El HR-530 permite realizar ensayos de dureza Rockwell, Rockwell superficial y Brinell (opcional). Su pantalla táctil LCD y su robusta construcción lo hacen ideal tanto para laboratorios como para áreas de producción.",
        images: [
            "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800"
        ],
        specs: [
            { label: "Tipo de ensayo", value: "Rockwell / Rockwell Superficial" },
            { label: "Cargas de ensayo", value: "15, 30, 45, 60, 100, 150 kgf" },
            { label: "Altura máxima de pieza", value: "250 mm" },
            { label: "Pantalla", value: "Táctil a color de 7\"" },
            { label: "Salida", value: "RS-232C, Digimatic, USB" }
        ],
        applications: [
            "Control de materiales endurecidos",
            "Industria tratamentista térmica",
            "Inspección de materiales recibidos",
            "Investigación Metalúrgica"
        ],
        priceRange: "$120,000 - $145,000 MXN"
    },
    {
        id: "6",
        slug: "rugosimetro-portatil-sj-210",
        name: "Rugosímetro Portátil Surftest SJ-210",
        model: "SJ-210",
        category: "Rugosímetros",
        subcategory: "Portátiles",
        shortDescription: "Medidor de rugosidad compacto y potente con pantalla a color de fácil lectura.",
        fullDescription: "El Surftest SJ-210 es la solución ideal para mediciones de rugosidad en el sitio. Cuenta con una unidad de visualización de 2.4 pulgadas con retroiluminación y múltiples parámetros de rugosidad cumpliendo estándares internacionales.",
        images: [
            "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800"
        ],
        specs: [
            { label: "Parámetros", value: "Ra, Rq, Rz, Ry, Rv, Rt, R3z, Rsk, etc." },
            { label: "Rango de medición", value: "360 µm (-200 µm a +160 µm)" },
            { label: "Resolución", value: "0.02 µm (Ra)" },
            { label: "Estándares", value: "JIS, ISO, ANSI, VDA" },
            { label: "Alimentación", value: "Batería recargable integrada" }
        ],
        applications: [
            "Medición en línea de producción",
            "Inspección de acabado superficial",
            "Industria de moldes y matrices",
            "Aptitud para piezas grandes no transportables"
        ],
        priceRange: "$28,000 - $35,000 MXN"
    },
    {
        id: "7",
        slug: "proyector-perfiles-pv-5110",
        name: "Proyector de Perfiles PV-5110",
        model: "PV-5110",
        category: "Proyectores de perfiles",
        subcategory: "Ópticos",
        shortDescription: "Proyector de perfiles tipo vertical con pantalla circular de 500 mm.",
        fullDescription: "El PV-5110 ofrece una observación clara y precisa de perfiles de piezas pequeñas. Su mesa de coordenadas X-Y de alta precisión y su amplia pantalla permiten una medición dimensional eficiente y cómoda.",
        images: [
            "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800"
        ],
        specs: [
            { label: "Pantalla de proyección", value: "Rotatoria, Ø 500 mm" },
            { label: "Lente de proyección", value: "10X (Estándar), 20X, 50X, 100X" },
            { label: "Mesa XY", value: "200 x 100 mm" },
            { label: "Precisión de Magnificación", value: "±0.1% o menos" },
            { label: "Peso", value: "210 kg" }
        ],
        applications: [
            "Inspección de herramientas de corte",
            "Medición de componentes electrónicos",
            "Control de engranajes diminutos",
            "Industria de relojería y joyería"
        ],
        priceRange: "$250,000 - $310,000 MXN"
    },
    {
        id: "8",
        slug: "maquina-medicion-coordenadas-crysta-apex",
        name: "CMM Crysta-Apex V Series",
        model: "Crysta-Apex V574",
        category: "Máquinas de medición por coordenadas",
        subcategory: "CNC",
        shortDescription: "Máquina de medición por coordenadas CNC de alta velocidad y precisión.",
        fullDescription: "La serie Crysta-Apex V representa la nueva generación de CMMs de Mitutoyo. Diseñada para alta velocidad y aceleración, con compensación de temperatura incorporada para un rendimiento fiable en la planta de producción.",
        images: [
            "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800"
        ],
        specs: [
            { label: "Rango X x Y x Z", value: "500 x 700 x 400 mm" },
            { label: "Incertidumbre (E1,MPE)", value: "1.7+3L/1000 µm" },
            { label: "Velocidad de accionamiento", value: "519 mm/s (3D)" },
            { label: "Software", value: "MCOSMOS" },
            { label: "Sistema de palpado", value: "Renishaw compatible" }
        ],
        applications: [
            "Metrología dimensional de alta gama",
            "Ingeniería inversa",
            "Inspección automatizada por lotes",
            "Aeroespacial y Automotriz"
        ],
        priceRange: "$1,200,000 - $1,800,000 MXN"
    },
    {
        id: "9",
        slug: "palpador-digital-digimatic-lgs",
        name: "Palpador Lineal Digimatic LGS",
        model: "LGS-1010L",
        category: "Comparadores de carátula",
        subcategory: "Palpadores",
        shortDescription: "Sensor de medición compacto con salida de datos Digimatic.",
        fullDescription: "Palpador lineal robusto diseñado para su instalación en gabinetes o plantillas de medición. Ofrece una alta durabilidad y excelente repetibilidad en mediciones automáticas.",
        images: [
            "https://images.unsplash.com/photo-1549480133-7d7265a6f20e?auto=format&fit=crop&q=80&w=800"
        ],
        specs: [
            { label: "Rango", value: "10 mm" },
            { label: "Resolución", value: "0.01 mm" },
            { label: "Precisión", value: "0.015 mm" },
            { label: "Fuerza", value: "1.2 N o menor" }
        ],
        applications: [
            "Sistemas de medición integrados",
            "Chequeo de piezas en proceso",
            "Monitoreo de deformación"
        ],
        priceRange: "$2,200 - $3,100 MXN"
    },
    {
        id: "10",
        slug: "calibrador-altura-digital-lite",
        name: "Medidor de Altura HD-60AX",
        model: "192-632-10",
        category: "Medidores de altura",
        subcategory: "Digitales",
        shortDescription: "Medidor de altura económico y fiable para taller.",
        fullDescription: "Versión simplificada pero robusta de los medidores de altura Mitutoyo. Ideal para trazado y mediciones rápidas en la mesa de granito.",
        images: ["https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800"],
        specs: [
            { label: "Rango", value: "0 - 600 mm" },
            { label: "Resolución", value: "0.01 mm / .0005\"" },
            { label: "Precisión", value: "±0.05 mm" }
        ],
        applications: ["Taller de maquinados", "Trazado sobre mármol", "Control dimensional general"],
        priceRange: "$18,000 - $22,000 MXN"
    },
    {
        id: "11",
        slug: "micrometro-laser-scan-mic",
        name: "Láser Scan Micrometer LSM-503S",
        model: "LSM-503S",
        category: "Micrómetros",
        subcategory: "Láser",
        shortDescription: "Sistema de medición sin contacto de ultra alta velocidad.",
        fullDescription: "Utiliza un haz de láser de escaneo para medir diámetros y dimensiones exteriores sin tocar la pieza. Ideal para materiales suaves o calientes.",
        images: ["https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800"],
        specs: [
            { label: "Rango de medición", value: "0.3 - 30 mm" },
            { label: "Repetibilidad", value: "±0.1 µm" },
            { label: "Velocidad de escaneo", value: "3200 escaneos/seg" }
        ],
        applications: ["Producción continua de cables", "Vidrio caliente", "Piezas frágiles"],
        priceRange: "$85,000 - $110,000 MXN"
    },
    {
        id: "12",
        slug: "bloques-patron-acero-grado-0",
        name: "Juego de Bloques Patrón en Acero Grado 0",
        model: "516-942-10",
        category: "Accesorios",
        subcategory: "Patrones",
        shortDescription: "Estándar de referencia para calibración de instrumentos.",
        fullDescription: "Bloques patrón fabricados en acero tratatados para estabilidad dimensional. Grado 0 para inspección y calibración de otros bloques o calibres.",
        images: ["https://images.unsplash.com/photo-1581404917879-53e1925b3967?auto=format&fit=crop&q=80&w=800"],
        specs: [
            { label: "Cantidad de piezas", value: "81 piezas" },
            { label: "Grado", value: "0" },
            { label: "Material", value: "Acero aleado" }
        ],
        applications: ["Calibración interna", "Referencia en laboratorios", "Ajuste de instrumentos"],
        priceRange: "$45,000 - $55,000 MXN"
    },
    {
        id: "13",
        slug: "comparador-optico-ph-3515",
        name: "Comparador Óptico PH-3515F",
        model: "PH-3515F",
        category: "Proyectores de perfiles",
        subcategory: "Horizontales",
        shortDescription: "Proyector horizontal robusto con procesamiento de datos.",
        fullDescription: "Estructura horizontal ideal para piezas grandes y pesadas. Cuenta con sistema de iluminación halógena y excelente definición de imagen.",
        images: ["https://images.unsplash.com/photo-1549480133-7d7265a6f20e?auto=format&fit=crop&q=80&w=800"],
        specs: [
            { label: "Pantalla", value: "Ø 353 mm" },
            { label: "Mesa XY", value: "254 x 152 mm" },
            { label: "Carga máx. mesa", value: "45 kg" }
        ],
        applications: ["Piezas forjadas", "Herramientas de torno", "Engranajes pesados"],
        priceRange: "$210,000 - $260,000 MXN"
    },
    {
        id: "14",
        slug: "maquina-vision-quick-scope",
        name: "Quick Scope Series - CNC Vision System",
        model: "QS-L2010Z",
        category: "Máquinas de medición por coordenadas",
        subcategory: "Visión",
        shortDescription: "Sistema de medición por visión computarizada manual/CNC.",
        fullDescription: "Combina la flexibilidad de un microscopio con la potencia de una CMM. Software QSPAK para análisis automático de bordes y formas.",
        images: ["https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"],
        specs: [
            { label: "Rango", value: "200 x 100 x 150 mm" },
            { label: "Cámara", value: "CCD Color" },
            { label: "Aumento", value: "Zoom óptico 0.5X - 3.5X" }
        ],
        applications: ["PCB", "Componentes plásticos micro", "Dispositivos médicos"],
        priceRange: "$350,000 - $480,000 MXN"
    },
    {
        id: "15",
        slug: "durometro-vickers-hv-110",
        name: "Microdurómetro Vickers HV-110",
        model: "HV-110",
        category: "Durómetros",
        subcategory: "Vickers",
        shortDescription: "Sistema semiautomático para ensayos de microdureza.",
        fullDescription: "Precisión extrema en bajas cargas. Ideal para capas cementadas y piezas con secciones delgadas. Incluye cámara para medición de huella.",
        images: ["https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800"],
        specs: [
            { label: "Cargas", value: "10 gf - 1000 gf" },
            { label: "Torreta", value: "Automática" },
            { label: "Pantalla", value: "LCD con software AVPAK" }
        ],
        applications: ["Recubrimientos", "Cerámicos", "Secciones transversales de soldadura"],
        priceRange: "$180,000 - $230,000 MXN"
    },
    {
        id: "16",
        slug: "calibrador-profundidad-digital",
        name: "Calibrador Digital de Profundidad",
        model: "VDS-20AX",
        category: "Calibradores",
        subcategory: "Profundidad",
        shortDescription: "Especialmente diseñado para medir la profundidad de agujeros y ranuras.",
        fullDescription: "Base extendida y aguja templada para mayor estabilidad. Tecnología Absolute para mantener el punto cero.",
        images: ["https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&q=80&w=800"],
        specs: [
            { label: "Rango", value: "0 - 200 mm" },
            { label: "Resolución", value: "0.01 mm" },
            { label: "Base", value: "100 mm" }
        ],
        applications: ["Medición de barrenos", "Cavidades de moldes", "Mecánica general"],
        priceRange: "$4,100 - $5,500 MXN"
    },
    {
        id: "17",
        slug: "micrometro-interior-holtest",
        name: "Micrómetro de Interiores Holtest",
        model: "HT-50R",
        category: "Micrómetros",
        subcategory: "Interiores",
        shortDescription: "Medidor automático de 3 puntas para autocentrado.",
        fullDescription: "Sistema de tres puntos que garantiza un centrado perfecto y mediciones repetibles de diámetros internos. Superficies de contacto de carburo.",
        images: ["https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800"],
        specs: [
            { label: "Rango", value: "40 - 50 mm" },
            { label: "Precisión", value: "3 µm" },
            { label: "Trinquete", value: "Cojinete constante" }
        ],
        applications: ["Bloques de motor", "Cilindros hidráulicos", "Ajuste de bujes"],
        priceRange: "$12,000 - $16,000 MXN"
    },
    {
        id: "18",
        slug: "rugged-surface-plate-granite",
        name: "Mesa de Granito de Inspección",
        model: "GP-100/100",
        category: "Accesorios",
        subcategory: "Bases",
        shortDescription: "Superficie de referencia de ultra-precisión.",
        fullDescription: "Granito negro de grano fino, libre de tensiones y altamente resistente al desgaste. Grado AA (Laboratorio).",
        images: ["https://images.unsplash.com/photo-1518709766631-a6a7f4e921c3?auto=format&fit=crop&q=80&w=800"],
        specs: [
            { label: "Dimensiones", value: "1000 x 750 x 150 mm" },
            { label: "Grado", value: "AA (Laboratorio)" },
            { label: "Planicidad", value: "0.0035 mm" }
        ],
        applications: ["Base para medidores de altura", "Control de planicidad", "Ensamble de precisión"],
        priceRange: "$35,000 - $45,000 MXN"
    },
    {
        id: "19",
        slug: "comparador-digimatic-solar",
        name: "Indicador Digimatic ID-SS Solar",
        model: "543-500",
        category: "Comparadores de carátula",
        subcategory: "Solares",
        shortDescription: "Indicador alimentado por luz ambiental, sin baterías.",
        fullDescription: "Funciona con una iluminación mínima de 40 lux. Ideal para sostenibilidad y evitar cambios de batería frecuentes.",
        images: ["https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&q=80&w=800"],
        specs: [
            { label: "Rango", value: "12.7 mm" },
            { label: "Resolución", value: "0.001 mm" },
            { label: "Alimentación", value: "Célula solar integrada" }
        ],
        applications: ["Líneas de producción", "Uso rudo diario", "Medio ambiente"],
        priceRange: "$5,800 - $7,200 MXN"
    },
    {
        id: "20",
        slug: "contrahincadora-centrado",
        name: "Edge Finder - Localizador de Bordes",
        model: "EF-10-SH",
        category: "Accesorios",
        subcategory: "Herramientas",
        shortDescription: "Herramienta esencial para centrado en fresadoras.",
        fullDescription: "Punta templada con vástago rectificado. Permite localizar bordes de piezas con precisión de micras mediante contacto visual.",
        images: ["https://images.unsplash.com/photo-1581093192011-8f5cc020524e?auto=format&fit=crop&q=80&w=800"],
        specs: [
            { label: "Vástago", value: "Ø 10 mm" },
            { label: "Punta", value: "Ø 10 mm" },
            { label: "Material", value: "Acero para herramientas" }
        ],
        applications: ["Setups de fresado", "Centrado de husillos", "Operaciones manuales"],
        priceRange: "$1,200 - $1,800 MXN"
    }
];

export const CATEGORIES: Category[] = [
    { name: "Micrómetros", slug: "micrometros", image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837" },
    { name: "Calibradores", slug: "calibradores", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158" },
    { name: "Comparadores de carátula", slug: "comparadores", image: "https://images.unsplash.com/photo-1537462715879-360eeb61a0ad" },
    { name: "Medidores de altura", slug: "medidores-altura", image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122" },
    { name: "Durómetros", slug: "durometros", image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23" },
    { name: "Rugosímetros", slug: "rugosimetros", image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0" },
    { name: "Proyectores de perfiles", slug: "proyectores", image: "https://images.unsplash.com/photo-1531482615713-2afd69097998" },
    { name: "Máquinas de medición por coordenadas", slug: "cmm", image: "https://images.unsplash.com/photo-1563986768609-322da13575f3" },
];
