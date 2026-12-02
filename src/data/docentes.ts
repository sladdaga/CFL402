// Docentes a cargo de cada curso (se muestran en la ventana que abre el botón "Ver docente a cargo").
// Cómo cargar un docente: agregar una entrada cuya clave sea el id del curso (el mismo de src/data/cursos.ts):
//
//   'programacion-web': {
//     nombre: 'Nombre Apellido',
//     referencias: ['Primera referencia.', 'Segunda referencia.'],
//   },
//
// Foto (opcional): guardarla en src/assets/docentes/<id-del-curso>.jpg (por ejemplo programacion-web.jpg).
// Si un curso todavía no tiene docente cargado, la ventana muestra un aviso de que la información se publicará pronto.
export interface Docente {
  nombre: string
  referencias: string[]
}

// Catalina dicta más de un curso: la misma ficha se usa para cada uno (y la foto se copia con el id de cada curso).
const catalina: Docente = {
  nombre: 'Catalina Florencia de Arrieta',
  referencias: [
    'Contadora Pública Nacional (UNMdP, Facultad de Cs. Económicas y Sociales).',
    'Licenciada en Administración de Empresas (UNMdP, Facultad de Cs. Económicas y Sociales).',
    'Profesora en Docencia Superior (UTN, Instituto Nacional Superior del Profesorado Técnico).',
    'Instructora en Formación Profesional (DGCyE, Dirección Provincial de Educación Técnico Profesional).',
    'Diplomatura en nuevos desafíos educativos y pastorales (Escuela Universitaria de Teología).',
    'Instructora en el CFL N° 402 y Fundación UOCRA (Coronel Vidal) desde 2019: Liquidación de Impuestos, Administrativo, Auxiliar Contable, Operador de software de gestión administrativo-contable, Administración de Microempresas, Emprendedorismo e Informática para Administración y Gestión de Oficina.',
    'Ejercicio de la profesión independiente y profesora de nivel secundario.',
  ],
}

export const docentes: Record<string, Docente> = {
  'liquidacion-impuestos': catalina,
  'administracion-pymes': catalina,
}
