// Fuente única de datos del portafolio. Para publicar una actividad pendiente,
// copia su archivo a public/evidencias/unidad-N/ y agrega la propiedad `archivo`.

export const perfil = {
  institucion: 'Tecnológico Nacional de México',
  plantel: 'Instituto Tecnológico de Saltillo',
  materia: 'Cómputo en la Nube',
  docente: 'Miguel Salazar del Bosque',
  alumno: 'Jesús Armando García Dávila',
  control: 'C21051584',
  carrera: 'Ingeniería en Sistemas Computacionales',
  lugar: 'Saltillo, Coahuila',
};

export const capacidades = {
  intro:
    'Competencias específicas que el curso busca desarrollar, según el programa de estudios de la asignatura (SATCA 3-2-5).',
  generales: [
    'Definir la infraestructura de una Nube y de SaaS aplicando los conceptos de cómputo en la Nube.',
    'Analizar qué es el cómputo en la Nube y distinguir los modelos de implementación y los servicios que puede ofrecer.',
    'Identificar las diferentes alternativas para implementar una Nube privada.',
    'Aplicar principios y herramientas para el desarrollo de una Nube Privada.',
    'Identificar áreas de oportunidad para elaborar una propuesta de solución mediante el desarrollo de SaaS.',
    'Aplicar principios y herramientas para el desarrollo de aplicaciones en la Nube: análisis, diseño, desarrollo y despliegue del SaaS.',
    'Conocer los aspectos que caracterizan el cómputo en la nube, así como los riesgos y beneficios de implementar aplicaciones en ella.',
    'Buscar herramientas de administración de aplicaciones en la nube, describiendo los usos y aplicaciones de cada una.',
    'Crear e implementar una aplicación informática en la nube.',
  ],
};

export type Actividad = {
  numero: string; // se muestra como "Actividad {numero}"
  titulo: string;
  tipo: 'pdf' | 'video';
  archivo?: string; // ruta bajo /evidencias; sin archivo => pendiente
  nota?: string;
};

export type Unidad = {
  id: string;
  numero: number;
  nombre: string;
  competencia: string;
  actividades: Actividad[];
};

const E = (u: number, f: string) => `evidencias/unidad-${u}/${f}`;

export const unidades: Unidad[] = [
  {
    id: 'unidad-1',
    numero: 1,
    nombre: 'Introducción y fundamentos de cómputo en la nube',
    competencia:
      'Describir las principales características del cómputo en la nube, así como sus diferentes modelos de implementación y servicios.',
    actividades: [
      { numero: '1.1', titulo: 'Introducción a los conceptos del cómputo en la nube', tipo: 'pdf' },
      { numero: '1.2', titulo: 'Síntesis de las características del cómputo en la nube', tipo: 'pdf', archivo: E(1, 'act-1.2_sintesis-caracteristicas.pdf') },
      { numero: '1.3', titulo: 'Ventajas, desventajas y riesgos del cómputo en la nube', tipo: 'pdf', archivo: E(1, 'act-1.3_ventajas-desventajas-riesgos.pdf') },
      { numero: '1.4', titulo: 'Tipos de servicios de cómputo en la nube', tipo: 'pdf', archivo: E(1, 'act-1.4_tipos-de-servicios.pdf') },
      { numero: '1.5', titulo: 'Modelos de implementación de los servicios de cómputo en la nube', tipo: 'pdf', archivo: E(1, 'act-1.5_modelos-de-implementacion.pdf') },
      { numero: '1.6', titulo: 'Mapa mental de los elementos del cómputo en la nube', tipo: 'pdf', archivo: E(1, 'act-1.6_mapa-mental.pdf') },
    ],
  },
  {
    id: 'unidad-2',
    numero: 2,
    nombre: 'Arquitectura de la nube',
    competencia:
      'Conocer las plataformas de cómputo en la nube (básicas y especializadas), motores de base de datos y herramientas de gestión para seleccionar los elementos necesarios en el desarrollo de una aplicación en la nube.',
    actividades: [
      { numero: '2.1', titulo: 'Explorar la plataforma Amazon Web Services (AWS)', tipo: 'pdf', archivo: E(2, 'act-2.1_explorar-aws.pdf') },
      { numero: '2.1.1', titulo: 'Rentar un servidor Ubuntu en AWS', tipo: 'pdf', archivo: E(2, 'act-2.1.1_servidor-ubuntu-aws.pdf') },
      { numero: '2.2', titulo: 'Explorar la plataforma Google Cloud', tipo: 'pdf', archivo: E(2, 'act-2.2_explorar-google-cloud.pdf') },
      { numero: '2.2.1', titulo: 'Rentar un servidor Ubuntu en Google Cloud', tipo: 'pdf', archivo: E(2, 'act-2.2.1_servidor-ubuntu-google-cloud.pdf') },
      { numero: '2.3', titulo: 'Explorar la plataforma Microsoft Azure', tipo: 'pdf', archivo: E(2, 'act-2.3_explorar-azure.pdf') },
      { numero: '2.3.1', titulo: 'Rentar un servidor Ubuntu en Microsoft Azure', tipo: 'pdf', archivo: E(2, 'act-2.3.1_servidor-ubuntu-azure.pdf') },
      { numero: '2.4.1.1', titulo: 'Actividad GitHub', tipo: 'pdf', archivo: E(2, 'act-2.4.1.1_github.pdf') },
      { numero: '2.4.1.2', titulo: 'GitHub: proyecto de página web estática del ITS', tipo: 'pdf', archivo: E(2, 'act-2.4.1.2_github-pagina-estatica-its.pdf') },
      { numero: '2.5.1.1', titulo: 'Gestor de base de datos: práctica guiada de MySQL en Azure', tipo: 'pdf', archivo: E(2, 'act-2.5.1.1_mysql-azure.pdf') },
    ],
  },
  {
    id: 'unidad-3',
    numero: 3,
    nombre: 'Consideraciones para el desarrollo',
    competencia:
      'Conocer y aplicar los aspectos necesarios para el desarrollo de una aplicación, así como las herramientas existentes para su realización.',
    actividades: [
      { numero: '3.1', titulo: 'Implementar un modelo de arquitectura web local', tipo: 'video', archivo: E(3, 'act-3.1_arquitectura-web-local.mp4') },
      { numero: '3.2', titulo: 'Utilización de microservicios de MS Azure', tipo: 'pdf' },
      { numero: '3.3', titulo: 'Conceptos de virtualización y dockerización', tipo: 'pdf' },
      { numero: '3.4', titulo: 'Práctica: de Windows o Mac a Ubuntu Server con Docker', tipo: 'pdf', archivo: E(3, 'act-3.4_docker-windows-ubuntu-server.pdf') },
    ],
  },
  {
    id: 'unidad-4',
    numero: 4,
    nombre: 'Seguridad',
    competencia:
      'Identificar las consideraciones, riesgos y vulnerabilidades de seguridad en la nube, así como las formas de prevención y reducción de impactos.',
    actividades: [
      { numero: '4.1a', titulo: 'Práctica de seguridad: escalada de privilegios con sudo', tipo: 'pdf', archivo: E(4, 'act-4.1a_escalada-de-privilegios.pdf') },
      { numero: '4.1b', titulo: '¿Quién protege mis archivos en la nube?', tipo: 'pdf', archivo: E(4, 'act-4.1b_quien-protege-mis-archivos.pdf') },
      { numero: '4.2', titulo: 'Demostrar la inyección SQL', tipo: 'pdf' },
      { numero: '4.3', titulo: 'Seguridad (hardening) en servidor web Apache 2', tipo: 'pdf' },
      { numero: '4.4', titulo: 'Encontrar la contraseña (OverTheWire: Bandit)', tipo: 'pdf', archivo: E(4, 'act-4.4_overthewire-bandit.pdf') },
      { numero: '4.5', titulo: 'Políticas de ciberseguridad en cómputo en la nube', tipo: 'pdf' },
      { numero: '4.6', titulo: 'Análisis de tráfico de red con Wireshark', tipo: 'pdf', archivo: E(4, 'act-4.6_analisis-trafico-wireshark.pdf') },
    ],
  },
];
