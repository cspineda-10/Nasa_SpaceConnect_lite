// Document types for identification
export const documentTypes = [
    'Cédula de ciudadanía',
    'Cédula de extranjería',
    'Pasaporte',
    'Tarjeta de identidad'
];

// Types of participants
export const participantTypes = [
    'Estudiante',
    'Docente',
    'Investigador',
    'Administrativo',
    'Externo'
];

// Nationalities list
export const nationalities = [
    'Colombia',
    'Argentina',
    'México',
    'Chile',
    'Perú',
    'Ecuador',
    'Venezuela',
    'Brasil',
    'España',
    'Estados Unidos',
    'Otra'
];

// Available institutions
export const institutions = [
    'Universidad Nacional Abierta y a Distancia - UNAD',
    'Universidad Nacional de Colombia',
    'Universidad de los Andes',
    'Universidad EAFIT',
    'Pontificia Universidad Javeriana',
    'Universidad del Valle',
    'Otra'
];

// Countries list
export const countries = [
    'Colombia',
    'Argentina',
    'México',
    'Chile',
    'Perú',
    'Ecuador',
    'Venezuela',
    'Brasil',
    'España',
    'Estados Unidos',
    'Otro'
];

// Academic programs
export const academicPrograms = [
    'Ingeniería de Sistemas',
    'Ingeniería Aeroespacial',
    'Ingeniería Electrónica',
    'Ingeniería Mecánica',
    'Ingeniería Ambiental',
    'Ingeniería Industrial',
    'Física',
    'Astronomía',
    'Matemáticas',
    'Ciencias de la Computación',
    'Ingeniería de Telecomunicaciones',
    'Geología',
    'Ciencias Ambientales',
    'Arquitectura',
    'Diseño Industrial',
    'Biología',
    'Química',
    'Ingeniería Biomédica',
    'Ciencia de Datos',
    'Ingeniería de Software',
    'Otro'
];

// UNAD zones
export const unadZones = [
    'Zona Amazonia-Orinoquia',
    'Zona Caribe',
    'Zona Centro Bogotá-Cundinamarca',
    'Zona Centro Boyacá',
    'Zona Centro Sur',
    'Zona Centro Oriente',
    'Zona Occidente',
    'Zona Sur',
    'No aplica'
];

// Areas of interest for the challenge
export const interests = [
    'Cambio Climático',
    'Análisis de Datos',
    'Inteligencia Artificial',
    'Observación Terrestre',
    'Exploración Espacial',
    'Sostenibilidad'
];

// Initial form data state
export const initialFormData = {
    // Authorization
    dataAuthorization: false,

    // Personal data
    fullName: '',
    documentType: '',
    documentNumber: '',
    participantType: '',
    nationality: '',

    // Institutional info
    customInstitution: '',
    customNationality: '',
    customCountry: '',
    customProgram: '',
    institution: '',
    institutionCountry: '',
    academicProgram: '',
    unadZone: '',
    unadCenter: '',
    researchGroup: '',
    institutionalEmail: '',

    // Participation
    participationMode: '',
    teamName: '',
    interest: '',

    // NASA
    nasaUsername: '',
    screenshot: null
};
