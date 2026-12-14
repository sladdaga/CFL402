// Docentes a cargo de cada curso (se muestran en la ventana que abre el botón "Ver docente a cargo").
// Cómo cargar un docente: agregar una entrada cuya clave sea el id del curso (el mismo de src/data/cursos.ts):
//
//   'programacion-web': {
//     nombre: 'Nombre Apellido',
//     referencias: ['Primera referencia.', 'Segunda referencia.'],
//   },
//
// Las referencias son una presentación breve: 3 puntos cortos por docente (título principal, rol y vínculo con el centro).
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
    'Contadora Pública y Licenciada en Administración de Empresas (UNMdP).',
    'Profesora en Docencia Superior (UTN) e instructora en Formación Profesional (DGCyE). Ejerce la profesión de forma independiente y es profesora de nivel secundario.',
    'Instructora en el CFL N° 402 desde 2019: Liquidación de Impuestos, Administrativo, Auxiliar Contable, Administración de Microempresas y Operador de software de gestión administrativo-contable.',
  ],
}

export const docentes: Record<string, Docente> = {
  'programacion-web': {
    nombre: 'Santiago Manuel Laddaga',
    referencias: [
      'Docente en Formación Profesional y formador de instructores (DGCyE). Consultor técnico en economía social y desarrollo de software.',
      'Técnico en Economía Social (UNDAV) y Auxiliar en Programación y Desarrollo Web.',
      'Diplomado en Administrador de Redes Linux, Ciberseguridad y Ethical Hacking (UTN): servidores web, SSH, bases de datos y Docker.',
    ],
  },
  // Referencias pendientes: completar con la formación y el rol de Fernando cuando se tengan.
  'gasista-unifuncionales': {
    nombre: 'Fernando Laurenti',
    referencias: [],
  },
  // Referencias pendientes: completar con la formación y el rol de Manuel cuando se tengan.
  'electricista-inmuebles': {
    nombre: 'Manuel Bogarin',
    referencias: [],
  },
  'liquidacion-impuestos': catalina,
  'administracion-pymes': catalina,
}
