# Componentes

Estado actual de componentes y paginas del frontend.

## Componentes principales

- `Login.jsx` (diseño del usuario, 2026-11-05): fondo morado con puntos en
  toda la pantalla; desde 1024 px, una cuadrícula con el logo y "Volver al
  inicio" arriba, `IlustracionAulaLogin` grande y el formulario (columna de
  370 px, centrado en la altura del aula) en medio, y el lema `Tu aula, tu
  camino, tu futuro.` abajo. En la tablet vertical el formulario se agranda un
  25 % (`zoom`) y queda centrado en el espacio libre. Más
  angosto (celular y tablet vertical) arriba van solo el logo y el lema, sin
  el dibujo, y el formulario queda enseguida. Pide las fuentes del diseño con
  `useFuentesLogin`. Conecta `useComandoLogin` con `LoginFormView` como raíz
  de composición.
- `components/autenticacion/IlustracionAulaLogin.jsx`: el dibujo del aula del
  diseño (SVG) con las etiquetas Boletines, Horarios y Planeadores; animado
  con las clases `login-*` de `index.css`, quieto si el equipo pide menos
  movimiento.
- `components/autenticacion/LoginFormView.jsx`: formulario presentacional de
  acceso en una tarjeta "burbuja" (`burbuja-login`) de 370 px, con campos y
  botón en forma de píldora ("¡Hola de nuevo!"). Recibe campos, estados y
  acciones desde `pages/Login.jsx`; permite mostrar u ocultar la contraseña,
  muestra respuesta inmediata al enviar y avisa cuando la conexión tarda más
  de lo esperado. "¿La olvidaste?" muestra a quién pedirla (no hay
  recuperación de contraseña); sin la casilla "Recordarme" del diseño, porque
  la sesión dura siempre lo mismo.
- `components/autenticacion/CambiarPasswordView.jsx`: formulario
  presentacional del cambio obligatorio; recibe valores, cambios, submit y
  estado de guardado desde `pages/CambiarPassword.jsx`.
- `components/autenticacion/MenuLateralView.jsx` (2026-11-04): menú lateral
  del admin y del profesor, con su marco. Recibe `modo` de `useMenuLateral`:
  `abierto` (264 px), `riel` (92 px, ícono con su nombre) o `celular`. Los
  grupos del admin se abren con clic (en el riel, en un panel al lado); los
  del profesor (`siempreAbierto`) son títulos con sus páginas debajo, y en el
  riel una línea los separa. En celular, el admin tiene barra oscura arriba y
  un menú que se desliza; el profesor (`barraInferior`) tiene abajo Dashboard,
  Planilla, Asistencia, Plan de clases y «Más», que abre una hoja con el resto
  (Malla Curricular, Observador, Boletín Final; desde el 2026-11-10) y
  «Cerrar sesión». Arriba del contenido, desde tablet, una barra blanca con
  la ubicación, el año (`renderSelectorAnio`, solo admin) y la campana
  (`renderNotificaciones`); los dos reciben `{ tono }` para pintarse según la
  barra. El nombre va en la tarjeta de abajo y «Cerrar sesión» en su menú.
  Todo lleva `print:hidden`.
- `components/autenticacion/IconoMenu.jsx`: íconos de línea del menú lateral,
  dibujados a mano como los de la landing.
- `NavAdminView.jsx`, `NavProfesorView.jsx` y `DesktopAnimatedNav.jsx` (las
  barras moradas de arriba) se borraron el 2026-11-04, con su CSS
  `.desktop-animated-nav*`; las reemplazó `MenuLateralView`.
- `components/planeaciones/TextoConEnlaces.jsx`: pinta el texto libre de una
  planeación reconociendo los enlaces `http`/`https`. Parte el texto con
  `utils/planeaciones/enlaces.js` y deja que React escape cada tramo; no inyecta
  HTML. Un video de YouTube se vuelve un botón `Reproducir video`; cualquier otro
  enlace muestra la URL completa como etiqueta y abre con `target="_blank"` y
  `rel="noopener noreferrer"`. Lo usan la presentación del profesor y el detalle
  del admin.
- `components/planeaciones/CapaVisorPlaneacion.jsx`: base compartida de las capas
  que muestran una evidencia sola sobre la pantalla actual. Aporta el fondo, el
  botón de cerrar, el enlace externo opcional y el cierre tocando fuera. Escucha
  Escape en **fase de captura** y detiene su propagación, para que cerrar la capa
  no cierre también la presentación de clase que hay debajo.
- `components/planeaciones/ReproductorVideoPlaneacion.jsx`: la capa con el video
  solo, servido desde `youtube-nocookie.com`. Conserva un enlace
  `Abrir en YouTube` por si el video no permite incrustarse.
- `components/planeaciones/VisorPdfPlaneacion.jsx`: la capa con el PDF solo.
  Recibe una URL `blob:` ya descargada con la sesión del usuario, nunca una ruta
  del servidor, y ofrece `Abrir en otra pestaña` como salida para los navegadores
  que no incrustan PDF.
- `components/planeaciones/ContenidoEvidencia.jsx`: pinta el interior de una
  evidencia. Una imagen se muestra tal cual; un PDF no se puede previsualizar sin
  descargarlo entero, así que se anuncia con una portada y su nombre en vez de
  dejar un recuadro roto. También resuelve los estados de carga y error.
- `components/planeaciones/NotificacionesPlaneadores.jsx`: campana compartida
  por admin y profesor. Es un conector mínimo entre el hook de consulta, el
  router, el estado local del panel y `NotificacionesPlaneadoresVista.jsx`.
  Mediante el servicio consulta `GET /notificaciones/planeadores`, muestra
  contador y hasta ocho
  pendientes para profesor; en admin consulta hasta veinte envíos recientes y
  recibe un resumen por docente. Cada tarjeta muestra la cantidad total y abre
  directamente la bandeja `Todas + Pendiente`, filtrada con el identificador
  exacto del profesor; ya no despliega las clases dentro de la campana. Se
  refresca cada 60 segundos/foco/evento local. La notificacion administrativa
  permanece hasta aprobar o solicitar un ajuste; una observacion del profesor
  no se marca como leida hasta abrir su historial. En móvil y tablet, la
  ventana se posiciona dentro del encabezado con márgenes laterales seguros y
  una altura máxima dinámica, por lo que acompaña al navbar y sale del viewport
  al desplazar la página; encabezado y acción inferior permanecen visibles
  mientras la lista central hace scroll. En escritorio continúa anclada
  directamente a la campana.
- En el menú admin, `Administración` agrupa `Estructura académica` (`/admin`) y
  `Años lectivos` (`/admin/anios-lectivos`). Desde el 2026-11-04 el menú
  lateral arma PC, tablet y celular con esa misma lista; sus pruebas recorren
  los 19 destinos en cada modo.
- `components/autenticacion/NavSuperAdminView.jsx`: menu principal para super
  admin de plataforma.
- Las vistas de navegación muestran el logotipo
  transparente de `Auligo` en lugar del texto `Scholarix`; la marca conserva su
  enlace al inicio correspondiente de cada perfil. En la barra del super admin
  (`.nav-brand-logo`) sus elementos verdes usan mayor brillo y saturacion, con
  una sombra al contorno y un brillo discreto. En el menú lateral va tal cual
  sobre el morado oscuro, y en el riel solo se ve la «A» con el birrete.
- `index.html` declara el favicon de Auligo en formatos ICO, PNG de `16x16` y
  `32x32`, ademas del icono Apple de `180x180`. Usa una `A` morada minimalista
  sobre tarjeta blanca redondeada, sin elementos adicionales ni contorno de
  color, y con exterior transparente.
- `components/autenticacion/TenantStatusBannerView.jsx`: aviso global
  presentacional cuando el hook entrega un tenant en mora.
- `hooks/planeaciones/useAperturaEvidencia.js`: decide cómo se abre una evidencia
  ya descargada. Un PDF se muestra en una capa sobre la pantalla, para no sacar al
  profesor de la clase; una imagen sigue abriéndose en otra pestaña, como siempre.
  Lo usan los cuatro lugares que muestran evidencias.
- `hooks/planeaciones/useImagenProtegida.js`: administra la carga, error y ciclo
  de vida de imágenes autenticadas para presentación, evidencias del profesor y
  detalle admin; el transporte blob permanece en `planeacionesApi.js`.
- `components/administracionAcademica/asignaciones/AsignarClase.jsx`:
  contenedor de asignaciones; conecta consultas, disponibilidad y comandos con
  selector, formulario y calendarios presentacionales. No selecciona un curso
  por defecto al cargar.
- `components/administracionAcademica/cursos/CrearCurso.jsx`: contenedor de
  creación, edición, estado y listado de cursos.
- `components/administracionAcademica/materias/CrearMateria.jsx`: contenedor de
  creación, edición, estado y listado de materias. Compone
  `DialogoCambioNombreMateria` cuando el backend avisa que un cambio de nombre
  también afectaría otros años; el diálogo solo presenta el mensaje y delega
  "Cambiar igual" o "Crear una materia nueva".
- `components/administracionAcademica/profesores/CrearProfesor.jsx`: contenedor
  de creación, edición, búsqueda, estado y listado de profesores.
- Profesores, cursos y materias (2026-11-05): mientras guardan, el botón de
  crear o actualizar (y "Cambiar igual" de materias) se desactiva y dice
  "Guardando...". El hook de comandos de cada uno (`guardando`, `enCursoRef`)
  frena un segundo clic: antes, el doble clic creaba el registro dos veces.
- `pages/OrdenBoletin.jsx`: raíz de composición del orden responsive de
  materias por curso para impresión de boletines.
- `components/administracionAcademica/horarios/HorariosProfesores.jsx` y
  `HorariosPorCurso.jsx`: contenedores de consulta para calendarios por profesor
  y curso; delegan toda la presentación a componentes del mismo dominio.
- `components/pagos/FacturaModerna.jsx`: cuerpo del comprobante de pago,
  compuesto dentro de `DocumentoImprimible` por `ComprobantePago.jsx`.
- `components/planilla/PlanillaRow.jsx`: fila de planilla; muestra las notas
  por columna y el promedio del estudiante.
- `components/asistencia/AsistenciaRow.jsx`: fila de asistencia; muestra botones
  presente/ausente y contador de inasistencias cuando el historial ya cargó.
- `components/estudiantesObservador/Observaciones.jsx`: contenedor del
  observador por estudiante; conecta el hook editable con SweetAlert2 y
  `DocumentoImprimible`. Activa la consulta al acercarse al viewport, usa
  cancelación con tiempo límite, distingue errores de registros pendientes,
  permite reintentar y conserva el guardado parcial.
- `dashboard/CumpleanosSemana.jsx`: panel reutilizable para mostrar cumpleaños
  de estudiantes de los proximos 7 dias en dashboards con estados de carga,
  error y lista vacia.

## Dashboard admin

- `pages/AdminDashboard.jsx`: panel inicial del perfil admin en
  `/dashboard-admin`.
- El encabezado saluda con `Hola`, primer nombre del admin en negrita y una
  frase corta de inicio de labor al lado del nombre.
- La card destacada de cartera mantiene su presencia visual original.
- Las cards principales de pagos, estudiantes, gestion academica y reportes son
  accesos compactos con fondo tintado, franja lateral de color, burbuja visual
  suave y elevacion en hover/focus.
- Debajo de las cards muestra `Cumpleaños de la semana` consumiendo
  `/dashboard/cumpleanos/admin?dias=7`.
- La animacion respeta `prefers-reduced-motion` y no cambia rutas, permisos ni
  carga de datos.
- Este cambio no aplica al dashboard profesor ni a la pagina academica
  `pages/Admin.jsx`.

## Dashboard profesor

- `pages/DashboardProfesor.jsx`: panel inicial del perfil profesor.
- El encabezado saluda con `Hola`, primer nombre del profesor en negrita y una
  frase corta para iniciar la jornada docente al lado del nombre.
- Muestra `Cumpleaños de la semana` con estudiantes activos de cursos
  asignados al profesor, consumiendo
  `/dashboard/cumpleanos/profesor/{profesor_id}?dias=7`.
- Carga `GET /mis-clases/{profesor_id}` una sola vez y reutiliza esa respuesta
  para el horario semanal y el filtro de rendimiento.
- Desde el 2026-11-09 ya no tiene el bloque `Contexto de trabajo` (clase,
  período y fecha) ni el selector de planeaciones recientes que iba debajo:
  cada pantalla elige su clase y su período arriba (`SelectorClaseTrabajo`).
  Lo que sigue describe ese bloque como era antes.
- Al seleccionar una clase, debajo del control principal aparece un selector
  de las cinco planeaciones más recientes de esa materia y curso. La consulta
  es independiente, limitada y reutiliza una caché temporal por asignación;
  elegir una opción abre el plan de la fecha correspondiente directamente en
  `Presentación de clase`, una vez terminada la carga de sus datos.
- El bloque termina al finalizar los controles; no repite la clase seleccionada
  en un resumen inferior. La opcion general conserva el valor vacio usado por
  los filtros existentes.
- Clase, periodo y fecha usan respectivamente fondos morado, verde y azul para
  corresponder con sus iconos. El selector de clase no agrega indicadores junto
  a la flecha; las opciones nativas conservan el simbolo de jornada.
- La distribucion usa una columna en movil, dos en tablet y da mayor espacio a
  la clase en escritorio.
- El horario semanal se divide en jornada mañana y tarde. Cuando existen ambas,
  ofrece el filtro `Ambas | Mañana | Tarde`; cuando solo existe una, la muestra
  directamente.
- Los selectores muestran la jornada y deduplican las clases por `curso_id` y
  materia para no mezclar cursos homonimos.
- La pantalla ya no depende de un `loading` global. Cada bloque muestra su
  propio estado de carga:
  - horario/clases;
  - ranking de inasistencias;
  - rendimiento bajo y alto.
- Las consultas de rendimiento bajo y alto se ejecutan en paralelo cuando hay
  curso seleccionado.

## Planilla de notas profesor

- `pages/Planilla.jsx`: raíz de composición para la captura y gestión de
  notas del perfil profesor. Lee el contexto superior, conserva navegación y
  conecta hooks con componentes; no conoce rutas HTTP ni contiene comandos o
  bloques visuales extensos.
- `services/planillaApi.js` encapsula clases, planilla, guardado de nota y
  eliminación de tipo de evaluación; acepta señales de cancelación y propaga
  errores sin decidir interfaz.
- `utils/planilla/notas.js` contiene la columna interna reservada, el
  formateo de etiquetas, las notas visibles, el cálculo de promedio, la
  normalización de coma decimal, la construcción del payload de nota y la
  comparación `hayCambioDeNota`, que decide si una celda merece una petición.
- `hooks/planilla/useConsultasPlanillaProfesor.js` carga clases y planilla
  (estudiantes y columnas visibles) y descarta respuestas obsoletas.
- `hooks/planilla/useComandosPlanillaProfesor.js` administra el guardado y
  limpieza de notas, las valoraciones de desarrollo y el alta/baja de tipos
  de evaluación con su progreso. Guardar una nota cuesta **una sola
  escritura**: no recarga la planilla, no guarda si el valor no cambió y
  encola los guardados de una misma celda. Expone `notasSinGuardar`, las
  celdas cuyo guardado falló.
- `components/planilla/PlanillaMobileCard.jsx` y
  `components/planilla/PlanillaRow.jsx` presentan la tarjeta móvil y la fila
  de escritorio de cada estudiante. Una celda cuyo guardado falló se marca en
  rojo con el título "Sin guardar" y conserva el valor escrito; volver a salir
  de ella reintenta.
- `components/planilla/SelectorTipoEvaluacion.jsx` presenta el control
  `Tipo de calificación`; `components/planilla/GestionTiposEvaluacion.jsx`
  presenta el alta y baja de tipos; `components/planilla/TablaNotasPlanilla.jsx`
  compone el título, la lista móvil y la tabla de escritorio.
- **Subnotas** (desde el 2026-10-21, ver
  `docs/funcionalidades/SUBNOTAS_PLANILLA.md`). Con `subnotasPorTipo` y
  `onAbrirSubnotas`, que les pasa la página, la fila y la tarjeta cambian así:
  - una celda a mano conserva su campo o sus caritas y suma
    `components/planilla/BotonSubnotasPlanilla.jsx` (el botón `▤`);
  - una celda con subnotas calificadas es
    `components/planilla/CeldaCalculadaPlanilla.jsx`: muestra el promedio (o
    la carita) y cuántas subnotas tiene, no se escribe a mano y abre el modal.

  Sin esas dos props se ven exactamente como antes.
  `components/planilla/ModalSubnotasPlanilla.jsx` es el modal de un
  estudiante en un tipo de nota. Tiene las subnotas (casillas o caritas), el
  promedio en vivo, los avisos de nota a mano y de celda vacía, y agregar,
  renombrar y borrar subnotas. Lleva Anterior/Guardar/Siguiente: Enter pasa a
  la subnota de abajo y, en la última, al estudiante siguiente; Esc cierra.
  Solo presenta: todo llega de `hooks/planilla/useComandosSubnotasPlanilla.js`.
- **Porcentajes por tipo de nota** (desde el 2026-10-22, paso B4b de
  `docs/funcionalidades/SUBNOTAS_PLANILLA.md`, parte B).
  `components/planilla/PorcentajesPlanilla.jsx` es la franja encima de la
  tabla: una pastilla por tipo ("Quiz · 40 %", o "+ %" si no tiene) que se
  edita en el mismo lugar (Enter guarda, Esc cancela), la suma ("Porcentajes:
  70 % de 100 %") y el aviso "Faltan porcentajes: se usa el promedio simple."
  mientras no estén completos. Sin ningún porcentaje no hay suma ni aviso. Va
  fuera de la tabla para que sirva igual en celular. Solo presenta: guarda
  `hooks/planilla/useComandosPorcentajesPlanilla.js`.
  `TablaNotasPlanilla.jsx`, con `porcentajesPorTipo`, muestra el porcentaje
  junto al nombre de cada columna; `GestionTiposEvaluacion.jsx`, con
  `onCambiarNuevoPorcentaje`, suma el campo opcional "Porcentaje (%)" al crear
  un tipo. Sin esas props se ven como antes.
- `components/CampoPesos.jsx` (compartido, 2026-10-31): campo para escribir
  pesos. Pone los puntos de miles mientras se escribe ("150.000") y entrega
  solo los dígitos ("150000") en `onCambiar(valor)`, así el estado y el envío
  al backend no cambian. Ignora el punto y la coma que se escriban a mano
  (pesos enteros), conserva el cursor al corregir en medio, abre el teclado
  numérico en el celular y reemplaza `min`/`max` con el aviso del navegador.
  Las reglas puras están en `utils/formatoPesos.js`. Hoy lo usan Pagos y
  "Valores de pago" al matricular (`anioLectivo/ValoresPagoMatriculaView.jsx`).
- `components/EncabezadoContextoCurso.jsx` reúne en una sola tarjeta la
  composición compacta del encabezado y el contexto de materia, salón, período
  y fecha. Con `controles`, en vez de esos datos de solo lectura muestra los
  campos para elegirlos (Planilla y Asistencia, desde el 2026-11-09).
- `components/SelectorClaseTrabajo.jsx` (2026-11-09): «Clase / grupo» y
  «Período», grandes, con el aspecto de la tarjeta del panel. Recibe las
  opciones ya filtradas, lo elegido y qué hacer al cambiarlo; `children` son
  los campos propios de cada pantalla (Planilla: `Tipo de calificación`;
  Asistencia: `components/asistencia/CampoFechaAsistencia.jsx`, que arranca en
  hoy y avisa «No es hoy» con «Volver a hoy»). Si la lista falla, ofrece
  «Reintentar».
- El mismo selector va en el Planeador anual (dentro de
  `components/mallaCurricular/EncabezadoMallaCurricular.jsx`, que recibe
  `selector` y `estadoVisual`) y en los rankings
  (`components/dashboards/profesor/SeleccionClaseRanking.jsx`), desde el
  2026-11-09.
- `components/AvisoSinClaseElegida.jsx` (2026-11-09): lo que se ve en lugar de
  la planilla o la lista de asistencia mientras no hay clase: cargando, «Elige
  arriba la clase…» o el motivo (ya no está asignada, preescolar sin
  «Asistencia diaria»…).
- Las acciones para agregar o eliminar tipos de evaluacion muestran spinner,
  bloquean temporalmente los controles y evitan envios duplicados mientras
  responde el backend. Cada boton aparece inmediatamente debajo de su campo
  correspondiente; usa fondo blanco, borde de color y ancho compacto en
  escritorio, alineado al lado izquierdo.
- Al completar `Agregar Tipo`, un modal breve confirma que el nuevo tipo de
  evaluacion fue guardado.
- En escritorio conserva la tabla tradicional con estudiantes en filas, tipos
  de evaluacion en columnas y promedio al final, con color verde desde `3.0` y
  rojo por debajo de `3.0`. Una columna compacta `N.º` numera los estudiantes
  segun su orden actual; permanece fija junto con `Estudiante` al desplazar la
  tabla horizontalmente. Toda la columna usa un fondo morado suave y plano, sin
  degradado. Su encabezado muestra un simbolo numeral vectorial de trazo grueso
  y extremos redondeados, sin capsula ni recuadro, y comparte el mismo fondo de
  las celdas numeradas. Una linea morada continua recorre el borde derecho de la
  columna hasta la ultima fila. La celda `Estudiante` permanece completamente
  blanca y sin degradado lateral.
- El encabezado de escritorio mantiene fondo blanco en `Estudiante`, tipos de
  evaluacion y `Promedio`. La diferenciacion usa texto, iconos lineales,
  contenedores de icono y una linea horizontal gris continua. Los separadores
  verticales de los tipos de nota usan una linea violeta visible al inicio de
  cada columna y un degradado que se desvanece solo hacia la derecha.
  `Estudiante` permanece blanco y sin degradado lateral. En `Promedio`, el
  separador cambia a verde esmeralda y continua por todas sus celdas hasta la
  ultima fila. El degradado verde se limita a la celda del encabezado
  `Promedio`; las celdas con valores mantienen fondo blanco. Lineas horizontales
  grises de alta transparencia separan cada fila de forma continua desde
  `Estudiante`, atraviesan las notas y llegan hasta `Promedio`. Los nombres
  conservan colores planos y `Estudiante` usa un morado mas visible, cercano al
  tono de su icono. Los tipos de nota centran verticalmente icono y nombre con
  la misma altura de `Promedio`. Las cabeceras permanecen visibles durante el
  desplazamiento.
- Lineas verticales de un pixel y alta transparencia separan `Estudiante`, cada
  columna de nota y `Promedio` sin generar bordes dominantes. La division de
  `Promedio` conserva verde esmeralda, pero con la misma intensidad tenue.
- La franja `Notas de Estudiantes` conserva fondo blanco; la tabla separa los
  bordes para renderizar las curvas de los extremos sin artefactos visuales.
- En movil usa tarjetas por estudiante para evitar que el nombre y las columnas
  queden comprimidos. Cada tarjeta muestra la numeracion en una insignia junto
  al nombre y lista los tipos de evaluacion de forma vertical.
- En calificacion numerica, la vista movil usa inputs de ancho completo con
  `inputMode="decimal"` para facilitar captura desde teclado movil.
- El promedio de cada tarjeta movil se pinta verde desde `3.0` y rojo por
  debajo de `3.0`.
- Al guardar una nota numerica, la tarjeta movil recalcula el promedio local
  mientras la planilla se sincroniza con el backend.
- La captura numerica normaliza coma decimal de teclado movil a punto para que
  el calculo local y el envio al backend usen el mismo valor.
- Si se escribe una nota fuera del rango de `1` a `5`, la celda restaura la
  ultima nota valida; si antes estaba vacia, vuelve a quedar vacia. El valor
  invalido no se envia al backend.
- En desarrollo infantil, reutiliza las opciones compartidas desde
  `constants/valoracionesDesarrollo.js` y muestra botones tactiles con
  etiqueta humana.
- La planilla marca nombres, etiquetas e inputs con `translate="no"` para
  reducir traducciones automaticas del navegador sobre textos guardados por el
  profesor.
- Oculta columnas internas como `mas_alto` para que no aparezcan como tipos de
  nota reales.

## Asistencia profesor

- `pages/Asistencia.jsx`: raíz de composición para registrar asistencia por
  fecha, asignación y período. Lee el contexto superior, conserva navegación y
  conecta hooks con componentes; no conoce rutas HTTP ni contiene comandos o
  bloques visuales extensos.
- Reutiliza `components/EncabezadoContextoCurso.jsx` para mostrar en una sola
  tarjeta el encabezado y la información de materia, salón, período y fecha,
  sin alterar la marcación.
- `services/asistenciaApi.js` encapsula planilla, clases, historial y guardado;
  acepta señales de cancelación y propaga errores sin decidir interfaz.
- `utils/asistencia/profesor.js` contiene normalización de fechas, índice del
  historial, resumen, detección de cambios, marcación masiva y payload.
- `hooks/asistencia/useConsultasAsistenciaProfesor.js` carga estudiantes,
  clases e historial, conserva el reintento corto y descarta respuestas
  obsoletas.
- `hooks/asistencia/useComandosAsistenciaProfesor.js` administra hidratación,
  edición, validaciones, confirmaciones, guardado y recarga posterior.
- `components/asistencia/AvisoRegistroAsistencia.jsx` muestra registro guardado
  o edición pendiente.
- `components/asistencia/PanelAsistenciaProfesor.jsx` presenta carga/error,
  reintento, marcación rápida, resumen, filas y estado vacío.
- `components/asistencia/BarraGuardadoAsistencia.jsx` presenta el resumen
  inferior y delega el comando de guardado. Desde el 2026-11-07 no recibe
  `guardando` ni dice "Guardando...": la espera va en la tarjeta que sale al
  oprimir, y el botón queda bloqueado por `puedeGuardar`.
- `components/asistencia/AsistenciaRow.jsx` conserva los controles accesibles y
  el contador histórico por estudiante.
- Si existe registro para la fecha seleccionada, muestra aviso
  `Asistencia del día ya tomada`, precarga los botones presente/ausente y
  permite editarlo con estado visible de cambios pendientes.
- La fecha sigue dependiendo de la seleccion realizada en el dashboard; en
  Asistencia se muestra como dato de solo lectura.
- Incluye `Marcar todos presentes`, contadores de presentes/ausentes/pendientes,
  restauracion del estado guardado y confirmacion del resumen antes de guardar.
- La confirmacion de guardado usa un modal con resumen visual, bloqueo mientras
  responde el backend y resultado claro de exito o error.
- Los controles `Presente` y `Ausente` usan botones grandes con texto para
  facilitar la captura desde movil.
- Mientras el historial esta cargando, las filas muestran
  `Cargando historial...` en lugar de un contador provisional.

## Plan de clases profesor

- `pages/PlanDeClases.jsx`: pantalla de elaboracion diaria de planes de clase
  del perfil profesor.
- La primera capa de modularización delega estados iniciales, estados visuales,
  claves recordadas y formateo de fechas en
  `utils/planeaciones/profesor.js`. En esa etapa el componente mantuvo intactos
  el estado, los efectos, las llamadas API y la presentación.
- La segunda capa consume `services/planeacionesApi.js` y deja de conocer rutas
  HTTP o configuraciones de Axios. Conserva el armado de `FormData`, las
  decisiones ante conflictos, el estado de React y la presentación.
- La tercera capa delega paginación, carga y actualización del historial en
  `hooks/planeaciones/useHistorialPlaneacionesProfesor.js`, y la apertura,
  lectura y errores de comentarios en
  `hooks/planeaciones/useObservacionesPlaneacionProfesor.js`.
- En la tercera capa, el formulario, la carga del plan diario, el guardado, las
  imágenes y la presentación permanecieron coordinados por la página.
- La cuarta capa delega campos, periodo, fecha, imágenes, valores recordados y
  estado local de guardado en
  `hooks/planeaciones/useFormularioPlaneacionProfesor.js`.
- `hooks/planeaciones/useCargaPlanDiarioProfesor.js` administra la consulta y
  recarga del plan activo, descartando respuestas de una selección anterior.
- En la cuarta capa, la página conservó el envío remoto, la resolución de
  conflictos, los reintentos y las decisiones asociadas al guardado.
- La quinta capa delega esas responsabilidades en
  `hooks/planeaciones/useGuardadoPlaneacionProfesor.js`, incluyendo el multipart
  y la recuperación ante conflicto o conexión interrumpida.
- La página recibe el resultado para actualizar el identificador, el mensaje y
  la confirmación visual, sin conocer SweetAlert2 ni ejecutar el `POST`.
- La sexta capa incorpora
  `components/planeaciones/profesor/SeguimientoPlanProfesor.jsx` para estado y
  comentarios administrativos.
- `components/planeaciones/profesor/HistorialPlanesProfesor.jsx` presenta los
  planes guardados, su paginación y la selección activa.
- `components/planeaciones/profesor/EstadoRevisionBadge.jsx` es la insignia
  compartida por seguimiento e historial. Los tres componentes son
  presentacionales y reciben datos y callbacks mediante props.
- La séptima capa traslada toda la guía editable a
  `components/planeaciones/profesor/GuiaDidacticaProfesor.jsx`.
- `components/planeaciones/profesor/CampoTextareaPlanProfesor.jsx` unifica los
  campos con contador y límite de caracteres.
- `components/planeaciones/profesor/EvidenciasPlanProfesor.jsx` presenta la
  carga, previsualización y eliminación de evidencias nuevas o guardadas: una
  imagen de hasta 5MB o un PDF de hasta 15MB por espacio.
- Estos componentes no administran el formulario ni consultan la API:
  `PlanDeClases.jsx` continúa coordinando los hooks y entrega valores y
  callbacks mediante props.
- La octava capa extrae la ventana completa a
  `components/planeaciones/profesor/PresentacionClaseProfesor.jsx`.
- La presentación administra únicamente efectos de interfaz propios del modal:
  portal al `body`, bloqueo y restauración del scroll, cierre con Escape y
  apertura segura de evidencias.
- Su contenido se deriva de props, delega la resolución protegida de imágenes
  al hook compartido y no modifica el formulario. La página mantiene solo el
  estado de apertura y cierre.
- Cada campo se pinta con `TextoConEnlaces`, de modo que un link de YouTube
  escrito dentro del texto se reproduce con un clic sobre la misma presentación,
  sin cambiar de pestaña ni salir de la clase.
- La novena capa incorpora
  `components/planeaciones/profesor/EncabezadoPlanProfesor.jsx` para el título,
  la identificación del plan y el estado visual del guardado.
- `components/planeaciones/profesor/ConfiguracionPlanProfesor.jsx` presenta los
  selectores de clase y periodo junto con la fecha activa.
- La página conserva los estados seleccionados y entrega callbacks a la
  configuración. La traducción del estado de guardado a textos y estilos se
  resuelve en `utils/planeaciones/profesor.js`.
- La décima capa traslada la confirmación visual a
  `components/planeaciones/profesor/GuardadoPlanProfesor.jsx`.
- El panel recibe progreso, texto, mensaje y acción mediante props. No construye
  el multipart, no muestra alertas de conflicto y no ejecuta directamente el
  servicio de planeaciones.
- El hook `useGuardadoPlaneacionProfesor` continúa siendo el único responsable
  del comando remoto y sus recuperaciones.
- La undécima capa completa la consolidación del profesor con
  `useClasesPlaneacionProfesor`, `useSeguimientoPlaneacionProfesor` y
  `useEliminacionImagenPlanProfesor`.
- Estos hooks aíslan respectivamente el contexto de clases, la coordinación de
  revisión/comentarios y el comando de eliminación de evidencias.
- `pages/PlanDeClases.jsx` queda como raíz de composición: conecta hooks con
  componentes y no importa el servicio HTTP de planeaciones.
- Año lectivo, paso 7.4: `hooks/planeaciones/usePlanesAnioAnteriorProfesor.js`
  pide la lista de planes del año pasado al crear un plan (una vez por clase,
  y anota en el navegador la clase que no tiene), trae el texto del elegido y
  confirma antes de reemplazar cambios sin guardar;
  `components/planeaciones/profesor/PlanesAnioAnteriorProfesor.jsx` muestra
  "Usar un plan del año pasado" y la lista con fecha, periodo, unidad y tema.
  `useFormularioPlaneacionProfesor` suma `usarTextoDePlan`, que llena solo los
  textos.
- El encabezado utiliza una composición compacta: título y contexto a la
  izquierda, con el estado de guardado en una cápsula horizontal adaptable.
- Al guardar correctamente, la vista vuelve al encabezado y la cápsula
  `Guardado` se balancea una sola vez como confirmación no bloqueante. El
  movimiento se omite cuando el sistema solicita reducir animaciones.
- La acción final `Guardar plan` utiliza una tarjeta violeta destacada con
  icono, mensaje contextual y botón de alto contraste. El estado permanece
  únicamente en el encabezado principal para evitar duplicados.
- La configuración de la planeación distribuye clase, periodo y fecha en una
  barra `50 / 20 / 30`. Sus etiquetas reutilizan los iconos lineales y fondos
  suaves del dashboard del profesor.
- El cuadro `Guia didactica` presenta un spinner durante la carga inicial de
  clases y la consulta del plan de la fecha; los campos aparecen únicamente
  cuando los datos ya están listos para editar.
- Su encabezado muestra materia, curso y jornada en una cápsula verde
  adaptable; se oculta cuando todavía no se ha elegido una clase. Este resumen
  reemplaza la barra secundaria de clase seleccionada.
- El mismo encabezado ofrece `Presentación de clase`, una vista continua de
  lectura que utiliza el estado actual del formulario y conserva los cambios
  sin guardar al regresar. Organiza únicamente los bloques con contenido y
  muestra las dos evidencias actuales solo como imágenes, con apertura a tamaño
  completo; no incluye historial, guardado ni seguimiento administrativo. La
  vista se monta en una capa opaca independiente sobre toda la aplicación para
  ocultar correctamente el nav y bloquear la página de fondo.
- Toda la guía utiliza un fondo lavanda repetible con útiles escolares medianos
  en los bordes. Los bloques internos usan transparencias suaves para que la
  ilustración también se insinúe detrás de las superficies sin reducir la
  legibilidad.
- La guía inicia con un bloque de `Contexto pedagógico` que agrupa unidad, tema,
  logro y estándar sin volver obligatorios los campos ni limitar la longitud
  del contenido. Este bloque usa una superficie neutral sin fondo propio.
- `Clase` y `Actividad en clase` se presentan dentro de un bloque de
  `Desarrollo de la clase`, con seis líneas visibles y longitud de contenido
  indefinida.
- Desarrollo cognitivo y actividad en casa se agrupan en `Evidencias y
  continuidad`, con tarjetas morada y ámbar, descripciones amplias y selectores
  de archivo accesibles.
- Mantiene el guardado hacia `POST /plan-de-clases` con los campos y la
  evidencia visual opcional, y agrega `version_esperada` para impedir que una
  pestaña atrasada sobrescriba un guardado más reciente.
- Ante un conflicto `409`, ofrece cargar la versión actual del servidor o
  conservar temporalmente los cambios locales visibles para poder revisarlos
  antes de recargar.
- Si el guardado falla sin obtener una respuesta HTTP, distingue entre
  desconexión confirmada y servidor inaccesible. El modal permite reintentar o
  seguir editando sin limpiar textos ni imágenes.
- La interfaz se organiza como taller docente: contexto de clase, estado de
  guardado, guia didactica y evidencias.
- `Unidad` y `Tema` no aplican contador ni límite de caracteres en el frontend.
- `Unidad` y `Estándar` se recuerdan en `localStorage` por profesor y
  asignacion despues de un guardado correcto, y se precargan al crear otro plan
  nuevo para esa misma clase.
- El guardado permite campos academicos vacios; solo requiere clase/asignacion,
  periodo y fecha para ubicar el plan.
- Las evidencias visuales ya no se muestran en una seccion general: `imagen1`
  se presenta como evidencia de `Desarrollo cognitivo` e `imagen2` como
  evidencia de `Actividad en casa`, usando el contrato actual del backend.
- El historial permanece al final de la pantalla y muestra como máximo tres
  tarjetas por vista. Cada tarjeta presenta fecha, periodo, tema, unidad,
  estado de revisión y comentarios nuevos; su única acción es abrir la fecha
  seleccionada.
- La navegación consulta tres planes más recientes o más antiguos sin acumular
  tarjetas. Solicita un cuarto registro como indicador de continuación y no
  vuelve a cargar el historial cuando solo cambia la fecha abierta.
- Los apoyos laterales de plantillas rapidas e ideas para enriquecer fueron
  retirados temporalmente; el trabajo futuro es sugerir contenido desde la
  Malla Curricular de la asignacion y periodo.
- Un bloque independiente de `Seguimiento administrativo` aparece cuando la
  fecha seleccionada ya tiene un plan guardado. No reemplaza el indicador local
  de guardado del formulario. Se presenta como una barra compacta con estado,
  versión, fecha relevante y acceso desplegable a los comentarios; usa fondo
  lavanda, contorno violeta y un acento morado izquierdo para destacar su
  aparición sin aumentar el tamaño.
- El profesor distingue `Pendiente de revision`, `Revisado` y `Revisado con
  observacion`; esta ultima etiqueta se calcula por la existencia real de
  comentarios administrativos. Abrir el plan desde administracion no muestra
  un estado intermedio al profesor.
- Las observaciones permanecen cerradas hasta que el profesor pulsa `Ver`;
  solo entonces se consultan y se confirma su lectura en el backend.
- El historial conserva la version sobre la cual se escribio cada observacion.
  Una correccion solicitada aumenta la version sin volver a pendiente ni
  reenviarse a administracion.
- El plan correspondiente a la fecha activa se identifica en verde como
  `Plan en edición` y no permite volver a ejecutar la misma carga. Al elegir
  otra tarjeta, la vista sube para mostrar la clase seleccionada.
- Eliminar una evidencia recarga el plan y su historial porque esa accion crea
  una nueva version pendiente de revision.

## Malla Curricular profesor

- `pages/PlaneadorAnual.jsx`: raíz de composición de la ruta
  `/planeador-anual`; conecta hooks, contexto e impresión sin conocer endpoints,
  payloads ni bloques visuales extensos.
- `services/mallaCurricularApi.js`: frontera HTTP única para asignaciones,
  consulta por período y guardado posicional.
- `utils/mallaCurricular/planeadorAnual.js`: contrato puro de ocho filas,
  mapeo por `slot`, normalización, validaciones y payload.
- `hooks/mallaCurricular/useConsultasMallaCurricular.js`: administra período,
  persistencia, asignación, carga, recarga y descarte de respuestas antiguas.
- `hooks/mallaCurricular/useComandosMallaCurricular.js`: administra filas
  editables, validaciones, progreso, guardado, confirmaciones y errores.
- `components/mallaCurricular/EncabezadoMallaCurricular.jsx`: título, contexto,
  estado y selector controlado de período.
- `components/mallaCurricular/EditorMallaCurricular.jsx`: ocho tarjetas móviles
  y tabla de escritorio, campos obligatorios y autoajuste de textareas.
- `components/mallaCurricular/AccionesMallaCurricular.jsx`: progreso y acciones
  controladas de guardar e imprimir.
- `components/mallaCurricular/EstadosMallaCurricular.jsx` y
  `VistaImprimibleMallaCurricular.jsx`: carga, ausencia de asignación e impreso
  contextual con regreso al editor.
- `components/mallaCurricular/estadoVisualMallaCurricular.js`: representación
  única de “Verificando”, “Cambios sin guardar”, “Guardado” y “Pendiente”.
- Año lectivo, paso 7.3: `hooks/mallaCurricular/usePlaneadorAnioAnterior.js`
  pregunta al backend si se puede traer el planeador del año pasado (solo
  cuando el periodo cargado llegó vacío, una vez) y lo trae;
  `components/mallaCurricular/TraerPlaneadorAnioAnteriorView.jsx` muestra el
  aviso y el botón “Traer el planeador del año pasado”. La página lo muestra
  solo con `puede_traer` del backend y sin cambios sin guardar.
- Cada fila admite uno o varios campos academicos, pero requiere una fecha
  limite cuando contiene informacion.
- Rechaza en la interfaz tanto contenido sin fecha como fecha sin contenido y
  explica la fila que debe corregirse.
- Las filas completamente vacias son validas y no crean registros; si una fila
  guardada se vacia, el backend elimina ese `slot` al actualizar.
- La carga respeta el `slot` retornado por el backend, evitando mover contenido
  cuando hay filas vacias entre registros.
- El boton muestra spinner durante el guardado y SweetAlert2 confirma el
  resultado.
- Los componentes reciben valores y callbacks mediante props y no conocen el
  transporte ni el almacenamiento del dominio.

## Planeadores admin

- `pages/PlaneadoresClasesAdmin.jsx`: bandeja administrativa a ancho completo
  de planes enviados por profesores.
- La primera capa de modularización delega constantes de filtros, fechas,
  normalización de respuestas, parámetros de consulta y mensajes de error en
  `utils/planeaciones/admin.js`. En esa etapa el componente mantuvo intactos el
  estado, los efectos, las llamadas API y la presentación.
- La segunda capa consume `services/planeacionesApi.js` para bandeja, conteos,
  profesores, detalle, revisión, comentarios e imágenes. La pantalla mantiene
  la coordinación de esas operaciones y sus estados visuales.
- La tercera capa administrativa traslada filtros, búsqueda, profesores,
  consultas, contador pendiente, URL y paginación a
  `hooks/planeaciones/useListadoPlaneacionesAdmin.js`.
- La bandeja recibe del hook datos y acciones preparados, conserva el render y
  navega al detalle sin importar los servicios de listado.
- Las utilidades del profesor y administrador viven bajo
  `utils/planeaciones/`, organizadas por dominio en lugar de acumular archivos
  en la raíz de `utils`.
- La cuarta capa administrativa traslada carga del detalle, revisión,
  comentarios y conflictos a
  `hooks/planeaciones/useDetallePlaneacionAdmin.js`.
- `hooks/planeaciones/useEliminacionImagenPlaneacionAdmin.js` encapsula la
  confirmación y el comando de borrado de evidencias.
- La página recibe estados y acciones de ambos hooks y deja de importar
  directamente cualquier operación del servicio de planeaciones.
- La quinta capa administrativa traslada el encabezado y selector temporal a
  `components/planeaciones/admin/EncabezadoPlaneacionesAdmin.jsx`, y los
  filtros de profesor y revisión a
  `components/planeaciones/admin/FiltrosPlaneacionesAdmin.jsx`.
- `components/planeaciones/admin/ElementosPlaneacionAdmin.jsx` concentra
  badges, mensajes accesibles, spinner y la clase visual compartida de campos.
- Los componentes administrativos reciben valores y callbacks mediante props.
  La página conserva la composición, navegación y conexión con los hooks, sin
  duplicar esos bloques presentacionales.
- La sexta capa administrativa traslada búsqueda, cabecera de resultados,
  tabla, tarjetas móviles, estados y paginación a
  `components/planeaciones/admin/ResultadosPlaneacionesAdmin.jsx`.
- El componente de resultados recibe planes, filtros visibles, estado de carga
  y callbacks. La página conserva el hook de listado y la navegación al
  detalle, incluyendo los parámetros actuales de la URL.
- La séptima capa administrativa traslada carga, error, reporte del plan,
  revisión, historial y evidencias a
  `components/planeaciones/admin/DetallePlaneacionAdmin.jsx`.
- El detalle recibe estado y acciones desde el hook de la página, y reutiliza
  `useImagenProtegida` para mostrar adjuntos autenticados sin conocer los
  servicios de planeaciones.
- Los bloques de texto del plan también se pintan con `TextoConEnlaces`, para que
  administración pueda abrir el material enlazado al revisar.
- `pages/PlaneadoresClasesAdmin.jsx` queda como raíz de composición de la
  bandeja y el detalle, responsable únicamente de hooks, rutas y navegación.
- Año lectivo, paso 4.6 (2026-10-05): la bandeja y sus contadores son los del
  año que mira el admin (la página lee `useAnioLectivo()`). En un año cerrado,
  solo consulta: la página no pasa las casillas ni "Marcar como vistos" a
  `ResultadosPlaneacionesAdmin`, y `DetallePlaneacionAdmin` (prop
  `puedeEditar`, `true` si no llega) esconde el formulario de revisión y el
  botón "Borrar" de las evidencias. Listas de seguimiento hace lo mismo con
  `VistaListasSeguimiento` (prop `puedeEditar`): ver
  `docs/funcionalidades/LISTAS_SEGUIMIENTO.md`.
- La columna lateral `Envios recibidos` y su scroll vertical interno fueron
  retirados. La lista usa todo el ancho disponible y el desplazamiento normal
  de la pagina.
- Nombres de los cuadros (2026-10-31,
  `docs/funcionalidades/NOMBRES_CUADROS_PLAN.md`): ninguna pantalla del plan
  escribe a mano el nombre de un cuadro. `GuiaDidacticaProfesor`,
  `EvidenciasPlanProfesor`, `PresentacionClaseProfesor` y
  `DetallePlaneacionAdmin` reciben la prop `cuadros` (los originales si no
  llega) y toman de ahí el nombre, el texto de ayuda y el nombre de cada
  archivo. "Contexto pedagógico" y "Actividad en clase" siguen fijos.
- `components/planeaciones/admin/VentanaCuadrosPlanAdmin.jsx`: la ventana
  donde el admin renombra los cuadros. Arriba, el aviso de que renombrar no
  cambia lo que recibe el cuadro ni borra lo escrito; después, una fila por
  cuadro con el nombre original, el nombre, el texto de ayuda (solo en los de
  texto) y qué recibe. Sin haber leído los nombres actuales no muestra campos
  ni deja guardar. Mismo patrón que `VentanaFirmaAnotacion`: portal,
  `z-[60]`, pantalla completa en el celular, no se cierra al tocar fuera. La
  abre el botón "Nombres de los cuadros" de `EncabezadoPlaneacionesAdmin`
  (prop `onAbrirNombresCuadros`; sin ella no hay botón). El estado vive en
  `hooks/planeaciones/useEdicionCuadrosPlanAdmin.js`.
- Al entrar, `Hoy y próximas` queda seleccionado por defecto. El administrador
  puede cambiar a `Anteriores` o `Todas`; `Anteriores` usa fechas previas al
  dia actual y la fecha de hoy pertenece a `Hoy y próximas`.
- El selector `Vista por fecha` se diferencia del resto de la cabecera con una
  paleta esmeralda y turquesa; la opción activa usa fondo esmeralda sólido y
  contraste blanco.
- El selector explica el alcance temporal elegido y reemplaza los antiguos
  contadores de resultados, elementos por pagina y evidencias.
- El filtro visible ofrece solamente `Pendiente` y `Revisado` y permite
  desactivar la selección al pulsarla otra vez. Para conservar compatibilidad,
  `Pendiente` agrupa el estado interno `visto` y `Revisado` agrupa
  `con_observaciones`.
- La bandeja no consulta ni muestra filas hasta que el administrador tiene una
  vista por fecha y un estado de revisión. `Hoy y próximas` completa la vista
  inicial; el estado guiado solicita elegir el estado pendiente. Al regresar de
  un detalle ambos valores se recuperan desde la URL.
- Al volver del detalle o actualizar los filtros, el área de resultados muestra
  un spinner centrado y un mensaje acorde con el estado seleccionado; la
  cabecera, el profesor, los estados y la búsqueda permanecen visibles.
- La tarjeta de filtros alinea en una misma fila de escritorio el selector de
  profesor y las cápsulas compactas de estado, sin numeración. Las cápsulas
  conservan su tamaño original, flotan con separación uniforme y pueden
  reorganizarse debajo del profesor en móvil. Las burbujas de conteo mantienen
  sin cambios su apariencia flotante. El profesor se aplica inmediatamente.
  La búsqueda por materia o clase vive dentro de la tarjeta del historial y se
  aplica automáticamente tras 120 milisegundos desde dos caracteres; al
  vaciarla se restauran inmediatamente los resultados sin modificar los demás
  filtros.
- Solo `Pendiente` muestra un contador tipo notificación, calculado según la
  vista temporal, el profesor y la búsqueda aplicados. `Revisado` permanece sin
  contador para reducir ruido visual.
- Cada fila presenta el tema con un peso visual moderado, diferencia la materia
  del curso para facilitar la lectura y muestra `Revisión N` en lugar de la
  etiqueta técnica `Versión N`. La misma jerarquía se conserva en móvil.
- Consume `GET /admin/plan-de-clases` con profesor, búsqueda por materia o
  tema, estado, `limit` y `offset`. Los límites de fecha se generan desde la
  vista temporal superior; no existen campos manuales `Desde` y `Hasta`.
- Usa paginas de 12 registros con controles `Anterior` y `Siguiente`; ya no
  acumula resultados mediante `Cargar mas`.
- Cada planeacion abre una vista independiente en
  `/admin/planeadores-clases/:planId`. Los filtros y la pagina se conservan en
  la URL para regresar al mismo punto de la bandeja.
- El detalle consume `GET /admin/plan-de-clases/{plan_id}` sin cambiar el
  estado por la simple apertura y presenta una sola caja de comentario con dos
  decisiones: solicitar un ajuste obligatorio o aprobar con reconocimiento
  opcional, hasta 3000 caracteres.
- La aprobación con comentario agrega el mensaje al historial y conserva el
  estado `revisado`; la solicitud de ajuste usa internamente
  `con_observaciones`, pero se presenta dentro de `Revisado`.
- Después de aprobar o solicitar un ajuste con éxito, la vista vuelve
  automáticamente al inicio del detalle para mostrar el estado y la
  confirmación.
- La confirmación exitosa entra con una animación breve y muestra
  `Actualización nueva`; el movimiento ocurre una sola vez y respeta la
  preferencia de reducción de movimiento del dispositivo.
- Si el profesor guarda otra version mientras el admin revisa, el conflicto
  `409` recarga el contenido reciente y evita aprobar u observar datos viejos.
- El historial identifica la version observada y si el profesor ya confirmo
  su lectura.
- El detalle conserva la gestion de imagenes adjuntas.
- Las evidencias del plan se etiquetan por campo: desarrollo cognitivo y
  actividad en casa.
- El cuerpo del plan seleccionado se presenta como reporte visual: encabezado
  compacto con estado y revisión debajo del tema y el docente destacado a la
  derecha con separación adicional del borde, cuadrícula de materia, curso,
  periodo, fecha, evidencias y `Comentarios de admin`, fundamentos pedagogicos
  en bloques, ruta de clase destacada, actividades separadas y evidencias al
  final. Si falta el tema, usa materia y curso como título y muestra un aviso
  secundario.
- Dentro de los bloques del detalle solo aparece el nombre real del campo en
  violeta; se omiten etiquetas auxiliares como `Eje de trabajo`, `Proceso`,
  `Durante la jornada` o `Continuidad`. Los campos pedagógicos comienzan
  directamente, sin los encabezados `Fundamentos` y `Base pedagógica del plan`.

## Comportamiento UX movil documentado

- `components/autenticacion/MenuLateralView.jsx`: en celular, el menú del
  admin se desliza desde la izquierda sobre la página (no la empuja hacia
  abajo). Los grupos se abren con un toque y el de la página actual ya viene
  abierto; cada fila mide 44 px para el dedo. Se cierra al elegir, con
  Escape, con la X o tocando fuera, y «Cerrar sesión» va a la vista abajo.
  Un celular acostado (menos de 560 px de alto) también usa este menú.
  El profesor, en cambio, tiene una barra abajo con Dashboard, Planilla,
  Asistencia, Plan de Clases y «Más» (una hoja con Malla Curricular,
  Observador, Boletín Final y «Cerrar sesión»; desde el 2026-11-10). La página deja libre ese alto
  y «Guardar asistencia» queda encima de la barra (`--alto-barra-inferior`).
- `DocumentoImprimible.jsx`: recibe `className` para marcar documentos que
  necesitan comportamiento especial de pantalla. Los documentos marcados como
  boletin, certificado o cartera usan root con scroll lateral en movil.
- `components/boletin/BoletinImprimible.jsx`: el impreso final conserva ancho
  A4 en movil y se desplaza a los lados. El botón "Atrás" va arriba de la
  hoja, dentro de la página, con `certificadosImpresion/BarraCertificado.jsx`
  (2026-11-07): fijo en la esquina quedaba metido en el menú lateral.
- Las vistas imprimibles de `components/certificadosImpresion/` conservan ancho
  A4 en movil, scroll lateral y boton `Atras` arriba. El reporte parcial permite
  imprimir curso completo o estudiante individual por periodo y materia,
  incluyendo inasistencias del periodo.
- `CarteraVencidaAdmin.jsx`: los estados de cuenta por estudiante y por curso
  conservan ancho A4 en movil y usan scroll lateral.
- `EstudiantesAdmin.jsx`: el modal de detalle del estudiante organiza el
  observador en tarjetas con chips de periodo, materia, profesor y fecha. En
  movil las secciones se apilan; en escritorio se muestran como columnas.

## Componentes por modulo

### Autenticación y navegación

- `components/autenticacion/`: seis vistas presentacionales para acceso,
  cambio obligatorio de password, tenant y navegación por rol.
- `pages/Login.jsx` y `pages/CambiarPassword.jsx`: raíces de composición de los
  dos formularios.
- `App.jsx`: raíz de rutas, guards, layouts, navegación y aviso tenant. En
  el layout del admin conecta también el año lectivo: `AnioLectivoProvider`,
  el selector (que `MenuLateralView` dibuja con `renderSelectorAnio`, como las
  notificaciones) y el aviso, y reinicia la página al cambiar de año
  (`RutasDelAnio`). El admin trabaja dentro de `MarcoAdmin`: menú lateral a la
  izquierda y la página, con sus avisos, a la derecha.
- `components/anioLectivo/SelectorAnioLectivoView.jsx`: la cajita para elegir
  el año en la barra del admin. Solo aparece con más de un año y en las
  pantallas que siguen el año.
- `components/anioLectivo/AvisoAnioLectivoView.jsx`: el aviso debajo de la
  navegación ("Estás viendo el año 2026 (cerrado). Solo consulta.", "Estás
  preparando el año 2027.") con el botón para volver al año activo. Mismo
  lugar y forma que el aviso del tenant, en azul.
- `components/autenticacion/MenuLateralView.jsx`: menú lateral compartido por
  admin y profesor; `App.jsx` le pasa la lista y lo propio de cada uno
  (`MENU_ADMIN`, `MENU_PROFESOR`).
- `components/planeaciones/NotificacionesPlaneadores.jsx`: componente
  compartido del dominio de planeaciones integrado mediante rol y callback de
  navegación; consume `useNotificacionesPlaneadores` y delega el marcado en
  `NotificacionesPlaneadoresVista.jsx`. El contrato puro del evento está en
  `utils/planeaciones/notificacionesContratos.js` y su sincronización en hooks.
  El hook admite **una sola consulta en vuelo** (volver a la pestaña dispara
  `focus` y `visibilitychange` a la vez) y salta el sondeo de 60 s mientras la
  pestaña está oculta.

### Asistencia

- `components/asistencia/AvisoRegistroAsistencia.jsx`
- `components/asistencia/BarraGuardadoAsistencia.jsx`
- `components/asistencia/PanelAsistenciaProfesor.jsx`
- `components/asistencia/AsistenciaRow.jsx`

### Planilla

- `components/planilla/PlanillaMobileCard.jsx`
- `components/planilla/PlanillaRow.jsx`
- `components/planilla/SelectorTipoEvaluacion.jsx`
- `components/planilla/GestionTiposEvaluacion.jsx`
- `components/planilla/TablaNotasPlanilla.jsx`: tarjetas solo por debajo de
  600 px; desde ahí, la tabla, también en tablets Android pequeñas (de 600 a
  767 px en vertical, pedido el 2026-11-05; antes la tabla empezaba en `md`).
  En tablet (de 600 px a `xl`) las columnas fijas son más angostas (número de
  40 px, nombre de hasta 150 px en dos líneas, promedio de 96 px) y sin
  íconos en el encabezado, y la página no suma su margen lateral; desde
  `xl`, como en PC (2026-11-04).
- `components/planilla/BotonSubnotasPlanilla.jsx`
- `components/planilla/CeldaCalculadaPlanilla.jsx`
- `components/planilla/ModalSubnotasPlanilla.jsx`
- `components/planilla/PorcentajesPlanilla.jsx`

### Admin

- `pages/OrdenBoletin.jsx`: raíz cargada por la pestaña de Administración para
  definir el orden de materias por curso, con flechas, posición numérica y
  guardado por curso.
- `pages/Admin.jsx`: la pestaña abierta vive en la dirección
  (`/admin?modulo=cursos`) desde el paso 4.2 del año lectivo (2026-10-03);
  las pestañas se ven igual.
- Año lectivo, paso 4.2: Cursos, Asignaciones, Orden boletín y los dos
  horarios cargan los datos del año que mira el admin (sus contenedores leen
  `useAnioLectivo()` y pasan `parametrosAnio` a sus hooks). Los botones siguen
  el estado de ese año: en uno en preparación se edita lo que ya existe, pero
  el formulario de Cursos no ofrece crear (un curso nuevo nacería en el año
  activo); en uno cerrado, `ListaCursos`, `HorarioCursoAsignacion` y
  `VistaOrdenBoletin` (prop `puedeEditar`) quedan solo para consultar, y no se
  muestran los formularios de curso ni de clase.

### Boletin

- `components/boletin/SeleccionBoletinAdministrativo.jsx`: filtros, tabla de
  estudiantes y acción para generar el boletín administrativo.
- `components/boletin/BoletinImprimible.jsx`: documento A4 con escalas,
  promedio, materias, observaciones y contrato de `DocumentoImprimible`. La
  observación general sale con la que guardó el director (2026-11-07); se
  puede retocar solo para esa impresión.
- `components/boletin/VistaIngresoBoletinProfesor.jsx`: ingreso de
  observaciones del boletín final; oculta notas técnicas como `mas_alto` y
  protege etiquetas humanas con `translate="no"`. Durante un cambio de clase,
  espera que notas y observaciones pertenezcan a la misma consulta antes de
  mostrar cada tarjeta. Cada estudiante tiene "Ver cómo queda" (2026-11-06).
  Si falla la carga de clases o de estudiantes, muestra el aviso con
  "Reintentar" en vez de las tarjetas (2026-11-07). Si al entrar hay un
  borrador sin guardar, avisa "Recuperamos lo que no habías guardado" con
  "Descartar" (2026-11-07; ver `useBorradorBoletinProfesor`). Cada tarjeta:
  arriba la definitiva y "Ver cómo queda"; abajo a la derecha, su botón de
  guardar. Sin "Guardar todo": el grupo se guarda con "Copiar a todos y
  guardar" (2026-11-07), que vive en la tarjeta del primer estudiante
  ("Plantilla del grupo", con los pasos del proceso y un enlace "Guardar solo
  a …"). Mientras guarda el grupo, `ProgresoGuardadoGrupo` muestra cuántos van.
  Para el director de grupo, pestañas "Mis materias" / "Mi curso (director de
  grupo)" (2026-11-07).
- `components/boletin/MiCursoDirector.jsx`: ranking del curso del director
  (tabla en PC, tarjetas en celular), aviso de materias sin guardar y notas
  sin guardar en gris. Lo alimenta `hooks/boletines/useConsultaMiCursoDirector.js`.
  El aviso (2026-11-07) va agrupado por profesor: una tarjeta por profesor
  con sus materias y «X de N» guardados (`agruparPendientesPorProfesor`,
  `textoAvanceMateria` y `porcentajeGuardado` en `utils/boletines/miCurso.js`).
  Desde el paso 4, cada estudiante tiene su caja de observación general con su
  botón (`hooks/boletines/useComandosObservacionesDirector.js`, con borrador).
- `components/boletin/VistaPreviaBoletinProfesor.jsx`: ventana "Ver cómo
  queda" del profesor. Usa el membrete real (`DocumentoImprimible` con
  `mostrarBarra={false}`, sin Descargar PDF ni Imprimir) y las piezas del
  impreso del admin (`FichaEstudianteBoletin`, `Escala`, `MateriaBoletin`),
  pero solo con las materias del profesor en ese curso: la que llena, con lo
  que tiene en pantalla aunque no esté guardado, y las otras (en orden
  alfabético, consultadas al abrir por `useConsultaOtrasMateriasBoletin`) con
  lo último guardado y un aviso si falta guardar. Anterior, Siguiente y
  Cerrar; Escape y el bloqueo del fondo los pone
  `hooks/boletines/useVistaPreviaBoletinProfesor.js`.
- `components/boletin/VistaOrdenBoletin.jsx`: controles y lista presentacional
  del orden de materias por curso.
- `pages/Boletin.jsx`, `pages/IngresoBoletinProfesor.jsx` y
  `pages/OrdenBoletin.jsx`: raíces de composición que conectan hooks y vistas.
- `hooks/boletines/`: consultas cancelables, edición, acciones masivas y
  comandos de guardado u orden.
- `services/boletinesApi.js`: frontera HTTP única del módulo.
- `utils/boletines/`: cálculos, normalización, filtros, movimientos y payloads
  puros.
- Año lectivo, paso 4.5 (2026-10-05): `pages/Boletin.jsx` lee
  `useAnioLectivo()`; cursos, estudiantes y el boletín son los del año que
  mira el admin. Solo consulta e imprime: no hay botones que esconder. El
  ingreso de boletines del profesor no sigue el año.

### Certificados e impresión

- `components/certificadosImpresion/SeleccionCertificados.jsx`: encabezado,
  menú "Tipo de documento" (antes pestañas, cambiado el 2026-11-05; ver
  `funcionalidades/CERTIFICADOS_NUEVOS.md`), filtros, estados y tabla
  controlada de estudiantes.
- `CertificadoNotasPreview.jsx`, `CertificadoMatriculaPreview.jsx` y
  `ReporteParcialPreview.jsx`: vistas A4 de los tres documentos, conectadas al
  wrapper compartido de impresión. Su botón "Atrás" va en
  `BarraCertificado.jsx`, arriba de la hoja y no fijo en la esquina
  (2026-11-05).
- `CertificadoFormal.jsx` (2026-11-05): hoja con el formato de los modelos del
  colegio (frase de quien firma, «CERTIFICA:», párrafo, expedición y firma) y
  la opción "En el texto decir". La usan `CertificadoMatriculaPreview.jsx`,
  `CertificadoConductaPreview.jsx` (con "Desempeño"),
  `CertificadoAprobadoPreview.jsx`, `CertificadoPazSalvoPreview.jsx` y
  `CertificadoCostosPreview.jsx` (costos editables sobre la hoja, con
  `useCostosCertificado`). Los textos salen de
  `utils/certificadosImpresion/certificadosFormales.js`.
- `AvisoDeudaPazSalvo.jsx` (2026-11-05): en la selección, en vez del paz y
  salvo, lo que debe el estudiante (concepto y valor) y el total.
- `components/certificadosImpresion/admin/IdentidadInstitucionalView.jsx` y
  `PlantillasAdminView.jsx`: formularios administrativos controlados por props.
  Identidad tiene, desde el 2026-11-05, el grupo "Certificados: firma y lugar"
  (claves de `configuracion_extra` en `CAMPOS_IDENTIDAD_EXTRA`).
- `pages/CertificadosAdmin.jsx` y `pages/BrandingAdmin.jsx`: raíces de
  composición para generación y diseño de impresos. Branding conserva el
  montaje condicional de cada pestaña.
- `hooks/certificadosImpresion/`: carga y generación cancelables, comandos de
  branding y plantillas, y caché compartida de configuración de impresión.
- `services/certificadosImpresionApi.js`: fachada HTTP propia que reutiliza los
  contratos compatibles de boletines y asistencia.
- `services/printingService.js`: transporte compartido de branding, logos y
  plantillas.
- `utils/certificadosImpresion/`: filtros, cálculos, consolidación académica y
  contratos puros de los documentos.
- Año lectivo, paso 4.5 (2026-10-05): `pages/CertificadosAdmin.jsx` lee
  `useAnioLectivo()`; cursos, estudiantes, certificado de notas y reporte
  parcial son los del año que mira el admin.
- Año lectivo, paso 5.10 (2026-10-08): el certificado de matrícula propone el
  año seleccionado por el admin. `useConsultasCertificadosAdmin` conserva ese
  valor como estado controlado y editable antes de generar el documento.

### Estudiantes y observador

- `components/estudiantesObservador/admin/EncabezadoEstudiantesAdmin.jsx`:
  búsqueda, filtro operativo y apertura del formulario.
- `components/estudiantesObservador/admin/FormularioEstudianteAdmin.jsx`:
  formulario controlado de creación y edición. Desde el 2026-10-12 recibe
  `guardando` (opcional, `false` por defecto): el botón dice "Guardando..." y
  se bloquea, para que no se envíe dos veces. Lo da
  `useFormularioEstudianteAdmin` (`guardando`) y lo pasan Estudiantes y la
  sección de matricular de Años lectivos. También desde el 2026-10-12 ya no
  muestra "Descuento Matrícula" ni "Descuento Mensualidad": ningún cobro los
  usa (verificado en el backend). El cuerpo no cambia: al crear van en `0` y
  al editar se devuelve el valor guardado. Desde el 2026-10-13 (entrevista de
  admisión, paso E6) tampoco muestra "Estudios Anteriores" ni la ocupación
  del padre y de la madre, que pasaron a la entrevista; igual que los
  descuentos, siguen en el cuerpo (vacíos al crear, lo guardado al editar).
  Desde el 2026-10-21 el botón muestra el círculo mientras guarda, con el texto
  de `textoGuardando` (por defecto "Guardando..."; Estudiantes pasa "Creando
  estudiante..." al crear), `Cancelar` espera mientras guarda (también en
  Admisiones y Años lectivos), y `tituloRef` deja que la página le pase el foco
  al título.
- `components/estudiantesObservador/admin/ListaEstudiantesAdmin.jsx`: tabla,
  estado vacío y acciones por estudiante. Desde el 2026-10-21 cada fila lleva
  `data-estudiante-id`, `resaltadoId` pinta en verde la del estudiante recién
  creado o editado, y con `actualizando` la lista se queda y dice
  «Actualizando...».
- `pages/EstudiantesAdmin.jsx` (2026-10-21): «Nuevo Estudiante» y «Editar»
  llevan la pantalla a la ficha y le pasan el foco a su título; después de
  guardar, la lista se vuelve a pedir sin esconder la página
  (`useListadoEstudiantesAdmin`, `recargar({ silencioso: true })`, antes todo
  se cambiaba por el círculo) y la pantalla baja al estudiante creado o editado,
  resaltado. `useFormularioEstudianteAdmin` devuelve su `id` al guardar.
- `components/estudiantesObservador/admin/DetalleEstudianteAdmin.jsx`: modal
  responsive con resumen, rendimiento, deudas e inventario. Desde el 2026-09-10
  la sección «Observador» monta `ObservadorEnFichaAdmin`, no la tabla vieja.
  Desde el 2026-10-13 (paso E6) tiene "Datos de admisión", de solo lectura:
  los ocho datos que pasaron a la entrevista, pedidos con un botón solo si
  se usan (`useDetalleEstudianteAdmin.verDatosAdmision`). Sin
  `onVerDatosAdmision`, la sección no aparece. Desde el 2026-11-07, mientras
  carga no se pinta (antes, un círculo adentro): `useDetalleEstudianteAdmin`
  abre la tarjeta de espera «Cargando el resumen…» con el nombre y la
  barrita, y la quita al llegar los datos. Como solo lee, se puede cerrar
  con Esc o con un clic afuera; entonces la ficha no se abre.
- `components/estudiantesObservador/admin/RendimientoEstudianteAdmin.jsx`
  (2026-10-31, `docs/funcionalidades/NOTAS_RESUMEN_ESTUDIANTE.md`): la
  tarjeta "Rendimiento" de la ficha.
  - Tiene botones "Periodo 1" a "Periodo 4" y "Todo el año".
  - Debajo, el promedio general (no aparece en preescolar), las
    inasistencias y cada materia con su nota a un decimal (verde desde 3,0)
    o con su carita.
  - El periodo vive en `useDetalleEstudianteAdmin` (`periodoResumen`): cada
    ficha abre en su último periodo con notas, y cambiarlo no pide nada.
  - Sin `notas_por_periodo` muestra la tarjeta de antes.
- `components/estudiantesObservador/FormularioObservacionEstudiante.jsx` y
  `VistaPlanillaObservador.jsx`: formulario individual y planilla visual del
  observador del profesor.
- `pages/EstudiantesAdmin.jsx` y `pages/Formulario.jsx`: raíces de composición;
  `components/estudiantesObservador/Observaciones.jsx` conecta cada tarjeta con
  alertas e impresión.
- `hooks/estudiantesObservador/`: consultas aisladas, formularios y comandos.
  Incluye activación progresiva por visibilidad para evitar consultas masivas
  del observador.
- `services/estudiantesObservadorApi.js`: frontera HTTP única del módulo.
- `utils/estudiantesObservador/`: contratos y transformaciones puras.
- Año lectivo, paso 4.4 (2026-10-05): la lista y la ficha cargan los datos del
  año que mira el admin (la página lee `useAnioLectivo()` y pasa
  `parametrosAnio` a sus hooks). Mirando otro año no se puede editar ni
  cambiar estados: `ListaEstudiantesAdmin` (prop `puedeEditar`) no muestra la
  columna de acciones; la ficha se sigue abriendo.
- Año lectivo, paso 5.8 (2026-10-07): si ese otro año está en `preparacion`,
  `EncabezadoEstudiantesAdmin` permite abrir el alta y
  `useFormularioEstudianteAdmin` recibe el comando específico que publica en
  `/anios-lectivos/{id}/estudiantes`. Solo ofrece los cursos de ese año. En
  un año cerrado vuelve a ser únicamente consulta; mirando el activo conserva
  el comando anterior. Las props siguen valiendo `true` si no llegan, como
  antes.
- Año lectivo, paso 5.9 (2026-10-07): la ficha conserva
  `deuda_anios_anteriores` de la respuesta financiera y la presenta por año en
  un bloque separado. Si el año consultado está al día pero existe deuda
  anterior, el texto lo aclara sin decir que no hay ninguna deuda.

### Observador del estudiante unificado

Módulo aparte del anterior **a propósito**: cuando el usuario ordene retirar la
pantalla vieja (`/Formulario`), esta no se va con ella. Ver
`docs/funcionalidades/OBSERVADOR_ESTUDIANTE.md`.

- `pages/Observador.jsx`: raíz de composición. Lista los alumnos de la
  asignación con **una** petición y pide la bitácora de uno **al abrirlo**. Ahí
  muere el fallo de las doce peticiones simultáneas de la pantalla vieja.
- `components/observador/ListaAlumnosObservador.jsx`: solo nombres, agrupados
  por curso, con filtro local que no vuelve a consultar al servidor. **No
  depende de ninguna clase elegida** desde el 2026-09-09.
- `hooks/observador/useMisEstudiantes.js`: los alumnos del profesor, de todos
  sus cursos, en una sola petición. Sustituye a `usePlanillaObservador` en esta
  pantalla; la vieja lo sigue usando.
- `utils/observador/alumnos.js`: agrupación por curso, nombre completo y filtro,
  como contratos puros.
- `utils/observador/coloresProfesor.js`: un color por profesor, repartido por
  `profesor_id`. Las clases van literales porque Tailwind lee el código fuente.
- `components/observador/VistaObservadorEstudiante.jsx`: la bitácora agrupada
  por dimensión, con el nivel del curso en el título y el selector de periodo en
  «Todos». Cambiar la agrupación **no** dispara otra petición.
- `components/observador/AnotacionObservador.jsx`: una anotación bajo la
  dimensión en la que se muestra. **No pinta ningún botón de borrar**, en
  ninguna vista y para nadie.
- `components/observador/AnotacionCronologica.jsx`: la misma anotación en la
  vista por fecha, como una sola tarjeta que enumera sus dimensiones.
- `components/observador/EncabezadoAnotacion.jsx`: quién escribió y cuándo,
  compartido por las dos vistas para que no puedan decir cosas distintas.
- `components/observador/ObservadorImprimible.jsx`: el impreso, que reutiliza
  `DocumentoImprimible` con `tipo="observaciones"`. Sale lo que se está viendo;
  en papel no se pinta el color del profesor.
- `components/observador/ObservadorEnFichaAdmin.jsx`: conector que monta la
  vista del profesor dentro de la ficha del admin, en solo lectura y con la
  impresión limitada al documento general. Desde el paso 4.4 del año lectivo
  (2026-10-05) muestra la bitácora del año que mira el admin
  (`useAnioLectivo`); la pantalla del profesor ve siempre la del año activo.
- `utils/observador/impresion.js`: qué anotaciones entran, las firmas de cada
  reporte y los títulos, como contratos puros. Incluye la lista recortada que ve
  un admin.
- `hooks/observador/useObservadorEstudiante.js`: la consulta, con descarte de
  respuestas obsoletas. Distingue el `404` («el estudiante no existe») de una
  lista vacía («todavía nadie le ha escrito nada»): son mensajes distintos.
- `services/observadorApi.js`: frontera HTTP. No expone contrato de borrado.
- `components/observador/FormularioAnotacionObservador.jsx`: los tres campos de
  siempre. Pide la corrección de mayúsculas **al salir del campo**, nunca al
  teclear. La marca de positiva o negativa se quitó el 2026-09-09. Se pinta una sola vez,
  arriba, tanto para una anotación nueva como para corregir una propia.
- `hooks/observador/useFormularioAnotacion.js`: estado editable, con la cuenta
  de qué campos tocó la profesora —la corrección solo se aplica a esos—.
- `hooks/observador/useComandosObservador.js`: crear y corregir. **No hay
  comando de borrado, y no debe añadirse.** Desde el 2026-11-07 abre la
  tarjeta de espera al guardar y la pasa a «Anotación guardada» (o
  «corregida»); si falla, la quita y el error sale en el formulario, que
  conserva lo escrito. Por eso el botón del formulario ya no dice
  "Guardando...", solo se bloquea.
- `utils/observador/anotaciones.js`: agrupación por dimensión, periodo, fecha
  corta y título con nivel, como contratos puros.
- `utils/observador/formulario.js`: estado inicial, validación y cuerpos de las
  peticiones. El del `POST` **no** lleva `profesor_id`; el del `PUT` **no** lleva
  estudiante ni periodo.
- `utils/observador/texto.js`: la corrección de mayúsculas. Espejo comprobado de
  `app/core/texto_observador.py`.

Firma del acudiente (2026-10-27, `docs/funcionalidades/FIRMA_OBSERVADOR.md`):

- `components/observador/VentanaFirmaAnotacion.jsx`: la ventana donde el
  acudiente lee la anotación y la firma. Muestra el texto completo de lo que se
  firma, quién firma (el papá o la mamá de la ficha, u otro acudiente), el
  recuadro de firma y la casilla de lectura; «Guardar firma» solo se activa con
  todo completo y dice qué falta. Va en un portal sobre `document.body`
  (`z-[60]`, por encima de la ficha del admin) y ocupa toda la pantalla en el
  celular. **No se cierra al tocar fuera**: solo con la X, «Cancelar» o Esc.
- `components/observador/RecuadroFirma.jsx`: el recuadro de firma, propio, con
  `<canvas>` y eventos de puntero (dedo, lápiz o mouse), **sin librerías
  nuevas**. Tamaño interno fijo (900×300) estirado al ancho; entrega un PNG en
  `data:` al terminar cada trazo y `null` al borrar.
- `components/observador/SelloFirma.jsx`: el sello de una anotación firmada.
  Si el servidor dice `integra: false`, lo advierte en rojo.
- `hooks/observador/useFirmaAnotacion.js`: el estado de la ventana y guardar.
  «Firmar la siguiente» conserva los datos de quien firma pero no el trazo;
  nada se guarda en el navegador. Entrega `propsVentana` para que la página y
  la ficha del admin monten la ventana igual.
- `hooks/observador/useFirmantesSugeridos.js`: el padre y la madre de la ficha,
  una vez por estudiante y solo con la ventana abierta. Si falla, la ventana se
  llena a mano.
- `utils/observador/firma.js`: qué falta para guardar, el cuerpo del envío (sin
  quién toma la firma ni la hora), el texto del sello, la siguiente pendiente y
  los mensajes de error, como contratos puros.
- `utils/observador/formulario.js`: `puedeEditarAnotacion`, porque lo firmado
  no se edita, ni siquiera por su autora.
- `EncabezadoAnotacion.jsx` pinta «Firmar con el acudiente» donde el servidor
  dice `puede_firmar`; las dos tarjetas de anotación llevan el sello.
- `VistaObservadorEstudiante.jsx` pinta «Firmar un periodo» si hay algo
  pendiente que se pueda firmar. La ventana, en modo periodo, muestra todas
  las anotaciones que se firman con una sola firma y deja cambiar de periodo;
  el hook congela esa lista al abrir.

### Constantes

- `constants/valoracionesDesarrollo.js`: opciones compartidas de desarrollo
  infantil (`Destacado`, `Logrado`, `En proceso`, `Requiere apoyo`) usadas por
  planilla y vistas relacionadas.
- `constants/documentosEstudiante.js` (2026-10-13): tipos de documento del
  estudiante y opciones de paz y salvo. Los usan el formulario del estudiante
  y los de admisiones, para que lo del aspirante quepa en la ficha al
  matricular. Desde el E6, también `DATOS_DE_ADMISION_EN_LA_FICHA`: los ocho
  datos que pasaron a la entrevista, con su etiqueta, que usan admisiones
  (llenar la ficha) y la ficha del estudiante ("Datos de admisión"). Paz y
  salvo ya solo se usa en la entrevista. Desde el 2026-10-27, también
  `TIPOS_DOCUMENTO_ACUDIENTE` («Cédula» y «Cédula Extranjera»): el tipo de
  documento del padre y de la madre en la ficha, que la firma del acudiente del
  observador usa para que el papá y la mamá sugeridos encajen. Antes estaban
  escritos a mano en `FormularioEstudianteAdmin.jsx`.

### Cartera

- `components/carteraTiposPago/VistaCarteraVencida.jsx`: carga, KPIs,
  distribución por curso, filtros, totales, tabla expandible y estados de
  cuenta A4 por estudiante o curso. Recibe datos y callbacks por props.
- `components/carteraTiposPago/VistaAdministrarTiposPago.jsx`: formulario,
  listado activo/inactivo, indicadores publicado/borrador, configuración
  financiera —incluidos mes inicial y mes final de los conceptos mensuales— y
  asignación responsive de cursos. Recibe estado y acciones por props.
- `Mes final` solo aparece al elegir cobro mensual. Sus opciones anteriores al
  mes inicial quedan deshabilitadas y la ayuda visible aclara: `Último mes que
  genera mensualidades y permite adelantos.`.
- `pages/CarteraVencidaAdmin.jsx` y `pages/TiposPagosAdmin.jsx`: raíces de
  composición del módulo.
- Año lectivo, paso 4.3 (2026-10-03): las dos pantallas cargan los datos del
  año que mira el admin (sus páginas leen `useAnioLectivo()` y pasan
  `parametrosAnio` a sus hooks). `VistaAdministrarTiposPago` recibe
  `puedeCrear` y `puedeEditar`: desde el paso 5.7, en un año en preparación
  se puede crear enviando su id y editar lo que existe; en uno cerrado no hay
  alta ni ✏️, y la configuración se abre para mirar, con sus campos
  bloqueados y sin botones de guardar.
  `VistaCarteraVencida` conserva la prop `puedeCobrar`, que vale `true` si no
  llega, como antes.
- Año lectivo, paso 5.9 (2026-10-07): Cartera muestra
  `total_anios_anteriores` y el detalle por estudiante en columnas y bloques
  separados, sin sumarlos al total del año consultado. `Cobrar` está disponible
  también mirando otro año y navega a Pagos con ese año en `location.state`.
- Año lectivo, paso 5.10 (2026-10-08): los estados de cuenta por estudiante o
  curso muestran el año seleccionado, y el nombre del CSV lo incluye antes de
  la fecha. Es información de presentación; consultas y totales no cambian.
- `hooks/carteraTiposPago/`: consulta de cartera, consultas de conceptos,
  formulario básico, configuración y asignación de cursos.
- Saber qué pasa (2026-10-21, paso 3 de
  `docs/funcionalidades/EXPERIENCIA_CARTERA_NOMINA.md`):
  `VistaCarteraVencida` recibe `actualizando`, `error`, `hayDatos` y
  `actualizadoA`: dice «Cargando cartera vencida...», muestra el error con
  «Reintentar» en vez de cifras en $0 o «no hay estudiantes en mora», y la hora
  de la última actualización. `Actualizar` ya no recarga la página.
  `VistaAdministrarTiposPago` recibe la carga y el error de conceptos y cursos
  (con sus «Reintentar»), `guardandoConcepto`, `conceptoResaltadoId`,
  `configSinGuardar` y las referencias del formulario y del panel; el
  formulario tiene título («Nuevo concepto» / «Editar concepto»).
  `hooks/carteraTiposPago/usePanelConfiguracion.js` abre y cierra el panel
  preguntando antes de perder cambios sin guardar, y lo cierra si no se pudo
  cargar el detalle.
- Paso 4 (2026-10-21): en `VistaCarteraVencida`, el ▶ de cada estudiante es un
  botón («Ver detalle de…» / «Ocultar detalle de…», con `aria-expanded`), así
  que el detalle también se abre con el teclado; la fila sigue abriéndose con
  el mouse.
- `services/carteraTiposPagoApi.js`: frontera HTTP única del módulo.
- `utils/carteraTiposPago/`: formatos, filtros, totales, CSV, contratos y
  payloads puros.

### Inventario y ventas

- `components/inventarioVentas/VistaInventario.jsx`: encabezado, alternancia y
  formulario de producto, filtro activo/inactivo/todos, tabla con insignias de
  stock y estado, estado vacío y spinner de carga inicial. Recibe datos y
  callbacks por props.
- `components/inventarioVentas/VistaVentas.jsx`: catálogo vendible, carrito con
  cantidades y subtotales, total, buscador de estudiantes con desplegable,
  historial de cargos con sus dos estados vacíos y acción de anular.
- `components/inventarioVentas/VolanteVenta.jsx`: vista imprimible del último
  cargo dentro de `components/impresion/DocumentoImprimible.jsx` con
  `tipo="volante_venta"`.
- `pages/InventarioAdmin.jsx` y `pages/VentasAdmin.jsx`: raíces de composición
  del módulo. `VentasAdmin` conserva además cuál de las dos pantallas muestra.
- `hooks/inventarioVentas/`: consulta del catálogo, consultas paralelas de la
  caja, formulario de producto, carrito y anulación.
- `services/inventarioVentasApi.js`: frontera HTTP única del módulo.
- `utils/inventarioVentas/`: contratos, payloads, filtros, totales y reglas de
  clase puras.
- El carrito nunca supera el `stock_actual` del producto y todo cargo se
  registra como `tipo_venta: "Credito"` sobre un estudiante; `Público General`
  sigue prohibido.
- Anular exige un motivo de al menos cinco caracteres y conserva la fila con su
  motivo visible.

### Nómina, egresos y préstamos

- `components/nominaEgresosPrestamos/EstadoCuentaPersonal.jsx`: tabla de todo el
  personal con documento, nombre, saldo de préstamos coloreado y el botón que
  abre el pago. Incluye su indicador de carga (con círculo) y su estado vacío.
  Con `actualizando` conserva la tabla, muestra «Actualizando...» y bloquea
  `Realizar Pago` hasta tener los saldos nuevos. Con `pagosRegistrados` marca
  «✓ Pago #N-… registrado» a quien se le pagó con la página abierta y resalta
  en verde la fila de `ultimoPagadoId`.
- `components/nominaEgresosPrestamos/HistorialNomina.jsx`: buscador por empleado
  y tabla de pagos con sus dos estados vacíos: el que pide escribir un nombre y
  el que avisa que ese empleado no tiene pagos.
- `components/nominaEgresosPrestamos/ModalPagoNomina.jsx`: resumen del empleado
  con su deuda, los cinco campos del pago, el total neto y los tres botones. El
  campo de abono se deshabilita cuando no hay deuda. Con `registrando`, el botón
  dice «Registrando pago...» con su círculo y quedan bloqueados los campos,
  `Cancelar` y la `✕` (que se llama «Cerrar» para los lectores de pantalla).
- `components/nominaEgresosPrestamos/FormularioEgreso.jsx`: concepto, monto,
  categoría, fecha opcional y notas, con el encabezado y los botones que cambian
  entre registrar y actualizar. En edición lleva borde ámbar y una frase que lo
  explica. Con `guardando`, campos y botones bloqueados y «Registrando
  egreso...» o «Guardando cambios...». `tituloRef` deja que la página le pase
  el foco al título al subir a editar.
- `components/nominaEgresosPrestamos/HistorialEgresos.jsx`: rango de fechas,
  botones `Buscar` y `Hoy`, total del rango, tabla y la distinción entre fila
  manual editable y fila `Automático`. Cada fila lleva `data-egreso-id`; la
  que se edita queda en ámbar con «Editando», la recién guardada en verde, y
  `Editar` espera mientras se guarda. Con `actualizando` conserva la tabla.
- `components/nominaEgresosPrestamos/FormularioPrestamo.jsx`: selector de
  profesor con documento, monto, fecha opcional y notas. Con `registrando`,
  formulario bloqueado y «Registrando préstamo...»; con `bloqueado`, el botón
  espera a otra operación. Mientras cargan los profesores, el selector lo dice.
- `components/nominaEgresosPrestamos/HistorialPrestamos.jsx`: filtro por
  profesor, botones `Buscar` y `Limpiar`, total por cobrar, recuadro punteado
  inicial, tabla con insignia de estado y la acción `Saldar`, que entrega el
  préstamo completo. Cada fila lleva `data-prestamo-id`; la recién registrada o
  saldada queda en verde; la que se salda dice «Saldando...» y las demás
  esperan. Con `actualizando` conserva la tabla.
- `pages\NominaAdmin.jsx`, `pages\EgresosAdmin.jsx` y `pages\PrestamosAdmin.jsx`:
  raíces de composición del módulo.
- `hooks/nominaEgresosPrestamos/`: consultas paralelas de nómina, egresos por
  rango, profesores con historial bajo demanda, y los comandos de pago, egreso y
  préstamo.
- `services/nominaEgresosPrestamosApi.js`: frontera HTTP única del módulo.
- `utils/nominaEgresosPrestamos/`: contratos, payloads, validaciones, fechas,
  totales y reglas de clase puras de los tres subflujos.
- El pago de nómina usa el sueldo del profesor como salario base, bloquea un
  neto negativo y un abono mayor que la deuda pendiente, y ante un error conserva
  el modal abierto con lo escrito.
- Desde el 2026-10-20 el pago avisa qué pasa (ventanas de SweetAlert): pide
  confirmar con el resumen y los montos, no se puede enviar dos veces, al
  terminar dice el número `#N-…` y lo abonado, y si falla separa «no se guardó
  nada» de «no sabemos si quedó» (sin respuesta del servidor). En ese caso
  recarga y ofrece «Revisar el historial», que busca a la persona y baja hasta
  el historial cuando la ventana termina de cerrarse. Si falla la carga, el
  aviso trae «Reintentar». Detalle en
  `docs/funcionalidades/EXPERIENCIA_CARTERA_NOMINA.md`.
- Los egresos automáticos que crea la nómina no se pueden editar desde esta
  pantalla; los préstamos no se eliminan y solo se pueden saldar.
- Desde el 2026-10-21 (paso 4), los montos de nómina, préstamos y egresos —
  tablas, totales, modal y ventanas— se escriben con `formatearPesos`
  (`src/utils/formatoPesos.js`), sin centavos: «$ 1.500.000».
  `ModalPagoNomina` recibe `problemas` ({ abono, total }) y los muestra
  mientras se escribe, con `Confirmar Pago` esperando; es un diálogo con
  nombre (`role="dialog"`), recibe el foco al abrir y se cierra con `Esc`
  salvo mientras registra. Sin deuda, el abono dice «Sin préstamos
  pendientes». `HistorialEgresos` explica `Automático` debajo de la tabla y en
  el `title` de la etiqueta.
- Desde el 2026-10-20 (paso 2), préstamos y egresos avisan igual que el pago
  de nómina: confirmación con los datos, botón que dice qué hace y no se
  envía dos veces, aviso al terminar, fila resaltada y la página que baja a
  ella al cerrar el aviso; errores que separan «no se guardó nada» de «no
  sabemos si quedó». `Editar` en egresos sube al formulario. Las ventanas
  comunes viven en `hooks/nominaEgresosPrestamos/ventanasAviso.js` y las
  reglas de los mensajes en `utils/nominaEgresosPrestamos/avisos.js`.

### Pagos administrativos

- `pages/PagosAdmin.jsx` es la raíz de composición protegida para administración
  de pagos. Conecta hooks con componentes y conserva ruta, sesión, búsqueda,
  selección e impresión activa.
- `components/pagos/ListaEstudiantesPagos.jsx` presenta búsqueda controlada,
  carga, estado vacío y selección con documento y curso.
- `components/pagos/SelectorAnioPago.jsx` presenta el selector propio de la
  pantalla. Inicia en el activo y no usa el selector general del admin.
  Desde el 2026-11-04 es una fila sutil de pestañas pequeñas, una por año,
  en vez de un recuadro azul.
- `components/anioLectivo/DeudasAniosAnterioresView.jsx` presenta por año el
  contrato ya calculado por el backend y se comparte con Pagos, Cartera y la
  ficha de Estudiantes.
- `components/pagos/ValoresPersonalizadosPago.jsx` empieza cerrado: una barra
  dice cuántos conceptos tienen valor personalizado y se abre con un clic
  (estado de la vista, no del pago). Desde el 2026-11-03 (paso 3), abierto
  muestra `components/anioLectivo/ValoresPagoMatriculaView.jsx` sin cambios:
  una fila por concepto que se le cobra, con el precio del curso, y sus
  botones `Guardar` y `Volver al precio del curso`. Ya no trae la lista de
  todos los conceptos del colegio. La página lo reinicia por estudiante y por
  año con `key`.
- `components/pagos/ResumenDeudaPago.jsx` presenta "Lo que debe" del año del
  pago. Desde el 2026-11-04 es la única forma de elegir qué cobrar (ya no hay
  `Cobrar` general ni lista `Concepto de Pago`): cada concepto con deuda y
  cada cargo de inventario tiene un `💰 Cobrar` verde lleno, y cada concepto
  mensual al día un `Adelantar`. Los dos llaman `cobrarConcepto`, que abre el
  formulario con ese concepto, y la página baja hasta el formulario en
  cualquier pantalla. Compacto. Las filas salen de
  `utils/pagos/resumenDeuda.js`; las de al día no suman al total. No dice
  "Al día" mientras consulta ni si la consulta falló. Su borde es rojo si
  debe, verde si está al día y gris mientras consulta (2026-11-04). En
  computador cada deuda va en una línea, como una tabla, con los valores
  alineados; en celular, en dos.
- `components/pagos/FormularioPago.jsx` presenta pago pendiente, cuotas,
  adelantos, distribución por monto y métodos combinados. Desde el
  2026-11-04 muestra el concepto elegido en "Lo que debe" como texto, sin
  lista para cambiarlo. Desde el 2026-11-07, mientras registra, el botón
  solo queda bloqueado: ya no dice «Registrando...» ni lleva círculo, porque
  la espera va en la tarjeta que sale al oprimirlo (una sola espera).
- `components/pagos/HistorialPagos.jsx` presenta pagos vigentes o anulados y
  delega impresión y anulación. Desde el 2026-11-04 empieza cerrado, con el
  botón `🧾 Ver historial de pagos` y el conteo; después de registrar muestra
  solo ese pago (`idsRecientes`, todas sus filas). La página lo reinicia por
  estudiante y por pago con `key`.
- `components/pagos/ComprobantePago.jsx` compone `FacturaModerna.jsx` dentro de
  `components/impresion/DocumentoImprimible.jsx`.
- `hooks/pagos/` separa catálogos, consultas por estudiante, opciones de
  adelanto, estado del formulario y comandos.
- `services/pagosApi.js` encapsula el transporte HTTP; `utils/pagos/` conserva
  contratos, formatos, cálculos y payloads puros.
- El módulo conserva el registro normal de deudas y cargos de inventario
  mediante `POST /pagos`.
- En conceptos mensuales con deuda, `Pagar lo que debe` muestra tarjetas
  seleccionables por mes, saldo y estado vencido/parcial; el mes mas antiguo
  inicia seleccionado.
- Se puede elegir todos los meses, volver al mas antiguo o usar `Abono libre`
  para mantener el registro anterior sin periodo.
- El total y el primer metodo se sincronizan con los meses seleccionados y una
  confirmacion resume periodos y valor antes de guardar.
- Desde el 2026-11-03 no hay botones `Pago pendiente` ni `Meses adelantados`.
  Un concepto mensual al día abre directo el adelanto; uno mensual con deuda
  ofrece `Pagar lo que debe` o `Adelantar meses`, y cambiar entre los dos
  conserva el concepto y la fecha. Desde el 2026-11-04 las opciones de
  adelanto se piden al elegir el estudiante y después de cada cambio.
- El modo adelantado muestra los meses futuros libres, cantidad, valor por
  cuota y total antes de registrar; no permite editar manualmente ese total.
- Dentro de adelantos se puede alternar entre `Meses completos` y `Distribuir
  un monto`; la segunda opcion esta pensada para subsidios y remanentes.
- La vista previa detalla monto aplicado y saldo restante por mes, advierte si
  existe deuda vencida y bloquea valores que no caben antes del mes final del
  concepto. Diciembre es el valor compatible cuando el backend no entrega la
  nueva configuracion.
- `Subsidio` se ofrece como metodo identificable y deja la referencia como
  texto libre escrito por el usuario, sin entidades predefinidas.
- Los metodos de pago deben sumar el total calculado y el backend vuelve a
  validar meses, asignacion y valor vigente.
- Un error al consultar adelantos no impide usar el pago normal.
- Puntos de miles (2026-10-31): el monto, el monto a distribuir, el monto de
  cada método y el valor personalizado usan `components/CampoPesos.jsx`.
- Año lectivo, paso 5.9 (2026-10-07): al elegir otro año se recargan conceptos,
  deudas, cuotas, adelantos y valores personalizados y el pago lleva su id.
  Historial y ventas conservan sus contratos; las ventas se excluyen del
  formulario fuera del activo. Las respuestas tardías de un año anterior se
  descartan.
- `pages/ReportesAdmin.jsx` permite filtrar el detalle de ingresos por
  `Subsidio` y muestra su referencia, incluso dentro de pagos mixtos.

### Reportes financieros

- `pages/ReportesAdmin.jsx` es la raíz de composición protegida (`AdminRoute`
  más control de rol propio) del panel de reportes. Conecta
  `useReporteGeneral` y `useDetalleReportes` con los cuatro componentes del
  módulo y conserva solo el encabezado y las funciones que traducen una
  interacción en una llamada a los hooks.
- `components/reportesFinancieros/ResumenFinanciero.jsx` presenta las ocho
  tarjetas de estadísticas (ingresos, egresos y balance de hoy, balance
  general, estudiantes, profesores e ingresos/egresos acumulados).
- `components/reportesFinancieros/MovimientoMensual.jsx` presenta los
  últimos meses con ingreso, egreso, balance y barras de progreso
  proporcionales.
- `components/reportesFinancieros/RangoFechasPanel.jsx` presenta los campos
  de fecha, los botones `Ingresos`/`Egresos` y el panel de estudiantes por
  curso.
- `components/reportesFinancieros/DetalleReportes.jsx` presenta el panel de
  detalle: selector de medio de pago (solo ingresos), total según el filtro
  activo, y las tablas de ingresos o egresos con sus estados vacíos.
  Implementado con `React.forwardRef` para recibir el mismo `ref` que la
  página usa para el scroll automático al abrir un detalle.
- `hooks/reportesFinancieros/useReporteGeneral.js` separa la carga del
  reporte general (con recarga al volver a la pestaña) de sus derivados
  (`stats`, `estudiantesPorCurso`, `mesesFinancieros`).
- `hooks/reportesFinancieros/useDetalleReportes.js` separa la consulta de
  detalle por rango o por mes —con su validación de fechas y su scroll
  automático— de sus derivados de filtro y totales por medio de pago.
- `services/reportesFinancierosApi.js` encapsula el transporte HTTP;
  `utils/reportesFinancieros/` conserva la interpretación de medios de pago,
  los formateadores y la combinación de movimiento mensual.
- El módulo es solo de lectura: no existe capa de comandos ni formularios de
  escritura.
- Un pago con métodos combinados (`tipo_pago` unido con `" + "`) sin monto
  por método muestra, al filtrar por uno de esos medios, el monto **total**
  del pago; es comportamiento heredado del backend actual, caracterizado y
  conservado a propósito.

### Dashboards y rankings

- `components/dashboards/CumpleanosSemana.jsx`
- `components/dashboards/admin/AccesosAdmin.jsx`
- `components/dashboards/admin/TarjetaCarteraVencida.jsx`
- `components/dashboards/profesor/FiltroRendimiento.jsx`
- `components/dashboards/profesor/EncabezadoPanelProfesor.jsx`
- `components/dashboards/profesor/HorarioDelDia.jsx`
- `components/dashboards/profesor/TarjetaClaseHorario.jsx`
- `components/dashboards/profesor/TarjetaResultadoProfesor.jsx`
- `components/dashboards/profesor/TablaRankingBajo.jsx`
- `components/dashboards/profesor/TablaRankingMejor.jsx`
- `components/dashboards/profesor/TarjetaBajoRendimiento.jsx`
- `components/dashboards/profesor/TarjetaInasistencias.jsx`
- `components/dashboards/profesor/TarjetaMejorRendimiento.jsx`
- `components/dashboards/superAdmin/ResumenTenants.jsx`
- `components/dashboards/superAdmin/TablaTenants.jsx`

Notas:

- `CumpleanosSemana` vive en la raíz porque lo comparten el panel de admin y el
  del profesor; cada uno le pasa su propio texto de estado vacío.
- Los componentes solo importan React y utilidades puras del módulo. No conocen
  hooks, servicios, Axios ni endpoints.
- `TablaRankingBajo` y `TablaRankingMejor` son hermanos, no variantes de un mismo
  componente: difieren en la columna de puesto, los colores, la insignia y el
  estado vacío. Lo mismo ocurre con `TarjetaBajoRendimiento`, cuyo color de
  promedio lo decide el backend, y `TarjetaMejorRendimiento`, donde es fijo.
- Panel del profesor (2026-11-10): `EncabezadoPanelProfesor` reúne saludo,
  fecha de hoy, período de trabajo y cumpleaños de la semana (en una línea de
  chips; el de hoy resaltado). `HorarioDelDia` muestra un día a la vez con
  pestañas Lun–Vie («Hoy» marcado y elegido al entrar; en fin de semana, el
  lunes con aviso); cada clase es una `TarjetaClaseHorario` con color fijo por
  materia, la tarjeta pintada por estado solo hoy (rojo «Ya se dio», verde
  «Ahora», morado «Siguiente»; la jornada en curso de primera), y botones para
  entrar: «Tomar asistencia» (lleno) y «Planilla» (claro). En preescolar,
  «Asistencia diaria» solo toma asistencia y sus materias solo abren la
  planilla. Rejilla de 1 columna en celular, 2 desde 600 px y 3 en `xl`; en
  tarjetas angostas los botones pasan a una fila cada uno, sin partir el
  texto. Las tres tarjetas de resultados usan `TarjetaResultadoProfesor`:
  título en palabras simples, qué mide, hasta 5 filas con «Ver todos».
  Reemplazan a `HorarioSemanal` y `PanelJornada`, que se borraron.
- `AccesosAdmin` incluye la hoja de estilos de la animación de sus tarjetas, que
  respeta `prefers-reduced-motion`.

### Impresion

- `components/impresion/DocumentoImprimible.jsx`

Notas:

- El toolbar de documentos imprimibles muestra `Descargar PDF` e `Imprimir`.
  Ambos botones usan el dialogo nativo del navegador mediante `window.print()`.
- En celular, el resultado de descarga depende del navegador. Android/Chrome
  suele mostrar `Guardar como PDF`; iOS/Safari puede mostrar opciones de
  compartir o imprimir.

### Admisiones

Entrevista de admisión, paso E4 (2026-10-13). Ver
`docs/funcionalidades/ENTREVISTA_ADMISION.md`. Todos solo presentan.

- `components/admisiones/TarjetaAdmisionesView.jsx`: la tarjeta "Admisiones
  {año}" de Años lectivos, con los conteos y "Ir a admisiones".
- `EncabezadoAdmisionesView.jsx`: título, avisos y regreso a Años lectivos;
  exporta también `SinAnioEnPreparacionView` y, desde el 2026-10-30,
  `SinEntrevistaView` ("Este colegio no usa la entrevista de admisión", con
  "Ir a Años lectivos").
- `ListaAdmisionesView.jsx`: aspirantes del año con documento, curso y
  resultado (o "Matriculado"), filtros con su conteo y "Nuevo aspirante" si el
  backend dice `editable`.
- `NuevoAspiranteView.jsx` y `FichaAdmisionView.jsx`: registrar, y la ficha
  con aspirante, entrevista, resultado y borrar. La ficha queda de solo
  consulta si la admisión no es `editable` (matriculada, o año que ya no está
  en preparación) y muestra el `aviso_documento` del backend.
- `FormularioAspiranteView.jsx` (con la autorización de datos y su texto),
  `FormularioEntrevistaView.jsx`, `ResultadoAdmisionView.jsx` (pide motivo
  para "No aprobado" y recuerda la regla de no discriminación) y
  `CamposAdmision.jsx` (etiqueta, campo y error enlazados).
- Desde el 2026-12-14, la ficha tiene **un solo botón** al final, "Guardar
  entrevista y resultado", y a su lado "Tienes cambios sin guardar" si
  `hayCambiosSinGuardar`. `ResultadoAdmisionView` ya no tiene botón propio y
  va dentro del mismo formulario. `EncabezadoAdmisionesView` recibe `onSalir`
  para el regreso a Años lectivos (la página pregunta si hay cambios) y
  `avisosRef`, que marca dónde están los avisos: después de guardar, la
  página lleva la pantalla hasta ellos (o al primer campo con
  `aria-invalid`, si falta algo).
- En móvil todo va en una columna, con lo abierto primero y botones a ancho
  completo; en pantalla ancha, la lista a la izquierda y lo abierto a la
  derecha.
- Paso E5 (2026-10-13): la ficha de un aprobado sin matricular muestra
  "Matricular en {año}"; `MatricularAdmisionView.jsx` pone el título y la
  explicación (y, para un exalumno, que se usa su mismo registro) alrededor
  del `FormularioEstudianteAdmin` de Estudiantes, que la página le pasa ya
  armado con `titulo="Ficha del estudiante"` y `textoBoton="Matricular en
  {año}"`.

## Paginas existentes

- `Admin.jsx`
- `AdminDashboard.jsx`
- `AdmisionesAdmin.jsx`
- `Asistencia.jsx`
- `Boletin.jsx`
- `BrandingAdmin.jsx`
- `CarteraVencidaAdmin.jsx`
- `CambiarPassword.jsx`
- `CertificadosAdmin.jsx`
- `DashboardProfesor.jsx`
- `EgresosAdmin.jsx`
- `EstudiantesAdmin.jsx`
- `Formulario.jsx`
- `HorariosAdmin.jsx`
- `InventarioAdmin.jsx`
- `IngresoBoletinProfesor.jsx`
- `Login.jsx`
- `NominaAdmin.jsx`
- `OrdenBoletin.jsx`
- `PagosAdmin.jsx`
- `PlanDeClases.jsx`
- `PlaneadorAnual.jsx`
- `PlaneadoresClasesAdmin.jsx`
- `Planilla.jsx`
- `PrestamosAdmin.jsx`
- `RankingMejorRendimiento.jsx`
- `RankingRendimiento.jsx`
- `ReportesAdmin.jsx`
- `SuperAdminDashboard.jsx`
- `TiposPagosAdmin.jsx`
- `VentasAdmin.jsx`

## Hooks y servicios

- `hooks/admisiones/` (2026-10-13): `useConsultasAdmisiones` (lista del año,
  conteos, filtro en el navegador, cursos solo si se piden, descarta
  respuestas viejas) y `useComandosAdmision` (nuevo aspirante, ficha,
  entrevista, resultado y borrar; cada comando devuelve `{ estado }`; desde
  el E5, `matricularConFicha` y `avisarError`). Para matricular, la página
  usa además `useFormularioEstudianteAdmin`, que desde el E5 tiene
  `abrirConDatos(datos, { desdeEstudianteId })`: abre la ficha en modo alta
  con datos ya puestos, partiendo si se pide de la de un estudiante.
  `FormularioEstudianteAdmin` acepta desde entonces `titulo` y `textoBoton`
  opcionales.
  `services/admisionesApi.js` es su único punto HTTP y `utils/admisiones/`
  su contrato puro (`admisiones.js` y `formularios.js`).
- `hooks/autenticacion/`: lecturas y guards de sesión, consulta tenant y
  comandos de login, cambio de password y logout.
- `services/autenticacionApi.js`: frontera HTTP de `/login`, `/logout`,
  `/auth/cambiar-password` y `/tenant/status`.
- `utils/autenticacion/`: claves, contratos, validaciones, payloads,
  redirecciones y navegación puros.
- `hooks/anioLectivo/`: `AnioLectivoProvider` (carga los años una vez y
  guarda en memoria el que mira el admin; desde 5.7 puede recargar y
  seleccionar el recién creado), `useAnioLectivo` (fuera del proveedor, el
  comportamiento de antes), `useAnioLectivoEnPantalla` (une el año con la
  pantalla abierta para el selector y el aviso) y, desde 5.8,
  `usePreparacionMatriculas` (candidatos, selección, promoción y resumen;
  desde el 2026-10-12, `recargarCandidatos` vuelve a pedir la lista sin
  perder la selección del admin, y `recargarResumen` solo el resumen) y
  `useValoresPagoMatricula` (2026-10-12: carga, guarda y quita los valores de
  pago de un estudiante en el año en preparación; descarta respuestas de otro
  estudiante y se cierra si el año deja de estar en preparación).
- `pages/AniosLectivosAdmin.jsx`: pantalla admin de los pasos 5.7 y 5.8. Crea
  el siguiente año, copia su configuración, enlaza a las altas manuales,
  matricula por curso y presenta el resumen sin activar. Usa todo el
  ancho del `main` global, con tarjetas de menor padding y acciones apiladas a
  ancho completo en móvil; las opciones y conteos se reparten en columnas
  según aumenta la pantalla. Desde el 2026-10-13, con un año en preparación,
  muestra después de "Continuar la preparación" la tarjeta "Admisiones {año}"
  (`TarjetaAdmisionesView`), que pide solo los conteos.
- `components/anioLectivo/MatriculasPreparacionView.jsx`: cursos origen y
  destino, candidatos seleccionables y resultado con valores especiales por
  revisar. Desde el 2026-10-12, cada candidato tiene "Editar datos"; la vista
  recibe ya armado el formulario de Estudiantes (`formularioEdicion`), lo
  muestra encima de la lista y bloquea los demás botones de editar mientras
  está abierto. Los ya matriculados tienen además "Valores de pago", que abre
  en el mismo lugar `ValoresPagoMatriculaView.jsx` (`panelValoresPago`): una
  fila por concepto con precio del curso, lo que paga, motivo, campo de valor,
  Guardar y "Volver al precio del curso"; en móvil, campos y botones a ancho
  completo. `ResumenPreparacionView.jsx` presenta solo los totales del
  backend.
- `components/anioLectivo/ActivacionAnioView.jsx` ("3. Activar {año}"):
  conteos de la vista previa, y desde el 2026-10-30 las tarjetas
  "Matriculados en {año} por curso" (nombres por curso del año en
  preparación, o "Todavía nadie.") y, de los pendientes, solo cuántos faltan
  por curso del año activo. Campo para escribir el año y botón de activar.
- `components/anioLectivo/SpinnerView.jsx` y `AvisoTrabajandoView.jsx`
  (2026-10-12): el círculo que gira junto a "Creando...", "Copiando...",
  "Cargando..." y demás (decorativo, `aria-hidden`; las pruebas lo encuentran
  por `data-testid="spinner"`), y el aviso con spinner para lo que puede
  tardar: copiar la configuración y activar el año dicen qué hacen, que puede
  tardar unos segundos, que no se cierre la página y que si algo falla no
  cambia nada (las dos son una sola transacción en el backend). Toda la
  página de años lectivos los usa; "Cargando vista previa...",
  "Cargando años lectivos..." y el "Guardando..." de la marca de salida son de
  la misma fecha.
- `services/aniosLectivosApi.js`: frontera HTTP de listar, crear, copiar,
  consultar/promover matrículas, crear un estudiante directo en preparación y
  consultar el resumen de `/anios-lectivos`.
- `utils/anioLectivo.js`: contrato puro del año lectivo, con
  `parametrosAnio` (`{}` mirando el año activo).

- `hooks/asistencia/useConsultasAsistenciaProfesor.js`: carga cancelable de
  estudiantes, clases e historial.
- `hooks/asistencia/useComandosAsistenciaProfesor.js`: estado editable y ciclo
  de guardado de asistencia.
- `services/asistenciaApi.js`: frontera HTTP del módulo de asistencia.
- `hooks/planilla/useConsultasPlanillaProfesor.js`: carga cancelable de
  clases y planilla (estudiantes y columnas visibles).
- `hooks/planilla/useComandosPlanillaProfesor.js`: guardado de notas,
  valoraciones de desarrollo y alta/baja de tipos de evaluación.
- `services/planillaApi.js`: frontera HTTP del módulo de planilla.
- `utils/planilla/notas.js`: contratos y transformaciones puras de la
  planilla del profesor.
- `hooks/boletines/`: consultas y comandos de los tres flujos de boletines.
- `services/boletinesApi.js`: frontera HTTP del módulo de boletines.
- `utils/boletines/`: contratos y transformaciones puras del módulo.
- `hooks/administracionAcademica/`: consultas, disponibilidad, formularios y
  comandos de profesores, cursos, materias, asignaciones y horarios.
- `services/asignacionesApi.js`, `profesoresApi.js`, `cursosApi.js`,
  `materiasApi.js` y `horariosApi.js`: fronteras HTTP del módulo académico.
- `utils/administracionAcademica/`: contratos y transformaciones puras del
  módulo, con pruebas junto a cada entidad.
- `hooks/estudiantesObservador/`: consultas, formularios y comandos del listado,
  detalle, planilla y observaciones.
- `services/estudiantesObservadorApi.js`: frontera HTTP única de estudiantes y
  observador.
- `utils/estudiantesObservador/`: contratos, filtros, normalización y payloads
  puros del módulo.
- `hooks/certificadosImpresion/usePrintConfig.js`: implementación única de la
  caché de branding y plantilla activa por tipo, importada directamente por sus
  consumidores.
- `hooks/certificadosImpresion/`: consultas y comandos de certificados,
  identidad institucional y plantillas.
- `services/certificadosImpresionApi.js`: frontera HTTP propia de certificados.
- `services/printingService.js`: servicio para branding, plantillas e impresion.
- `utils/certificadosImpresion/`: contratos y transformaciones puras del
  módulo.
- `hooks/carteraTiposPago/`: consultas, fallback, detalle, formularios y
  comandos de cartera y conceptos.
- `services/carteraTiposPagoApi.js`: frontera HTTP de cartera vencida, tipos de
  pago, configuración y cursos.
- `utils/carteraTiposPago/`: transformaciones y payloads puros del módulo.
- `hooks/pagos/`: consultas, formularios y comandos del módulo de pagos.
- `services/pagosApi.js`: frontera HTTP única de pagos.
- `utils/pagos/`: formatos, cálculos, normalización y payloads puros de pagos.
- `hooks/reportesFinancieros/`: consulta del reporte general (con sus
  derivados) y consulta del detalle por rango o mes (con sus derivados de
  filtro y totales). Sin comandos: el módulo es de solo lectura.
- `services/reportesFinancierosApi.js`: frontera HTTP única de reportes
  financieros.
- `utils/reportesFinancieros/`: interpretación de medios de pago, formatos y
  combinación de movimiento mensual puros del módulo.
- `hooks/inventarioVentas/`: catálogo con filtro por estado, consultas paralelas
  de la caja, formulario de producto, carrito y anulación de cargos.
- `services/inventarioVentasApi.js`: frontera HTTP única de inventario y ventas.
- `utils/inventarioVentas/`: contratos, payloads, filtros, totales y reglas de
  clase puras del módulo.
- `hooks/nominaEgresosPrestamos/`: consultas de nómina, egresos y préstamos, y
  comandos de pago de nómina, formulario de egreso y alta y saldado de préstamos.
- `services/nominaEgresosPrestamosApi.js`: frontera HTTP única de nómina,
  egresos y préstamos.
- `utils/nominaEgresosPrestamos/`: contratos, payloads, validaciones, fechas,
  totales y reglas de clase puras del módulo.
- `hooks/dashboards/`: once hooks, uno por sección independiente. Del admin,
  `useDashboardAdmin`. Del profesor, `useContextoProfesor`, `useClasesProfesor`,
  `useInasistenciasProfesor`, `useCumpleanosProfesor`, `useRendimientoProfesor`,
  `usePlaneacionesRecientes` y `useRankingProfesor` con sus dos envoltorios. Del
  super admin, `useTenants`, `useAltaTenant` y `useEstadoTenant`.
- `services/dashboardsApi.js`: frontera HTTP única de los dashboards por rol y
  de los dos rankings del profesor.
- `utils/dashboards/`: un archivo por subdominio —`admin.js`, `profesor.js`,
  `superAdmin.js` y `cumpleanos.js`, este último compartido por dos roles— con
  contratos, transformaciones, validaciones y reglas de clase puras.
- `utils/api.js`: cliente Axios compartido e interceptor global de `401`;
  reutiliza decisiones puras de sesión y permanece como dependencia
  transversal.

## Estilos

- `src/index.css`: estilos globales cargados desde `main.jsx`.
- `styles/print.css`: estilos para impresion.

En computador, `styles/print.css` dibuja la hoja en pantalla con las mismas
medidas del papel impreso: ancho carta/oficio, orilla blanca de 8 mm, marco y
el margen de la plantilla medido desde la orilla del papel. Al imprimir no
fija tamaño de papel (se elige en la ventana de imprimir), salvo que la
plantilla elija uno en "Tamaño del papel" (`config_json.tamano_papel`).

`styles/print.css` contiene tambien las reglas moviles de documentos imprimibles:

- documentos comunes: se adaptan al ancho disponible;
- boletin/certificados/cartera: mantienen `210mm` de ancho y se desplazan
  horizontalmente en pantallas pequenas.
