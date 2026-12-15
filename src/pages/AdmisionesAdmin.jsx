import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import EncabezadoAdmisionesView, {
  SinAnioEnPreparacionView,
  SinEntrevistaView,
} from "../components/admisiones/EncabezadoAdmisionesView";
import EntrevistaImprimible from "../components/admisiones/EntrevistaImprimible";
import FichaAdmisionView from "../components/admisiones/FichaAdmisionView";
import ListaAdmisionesView from "../components/admisiones/ListaAdmisionesView";
import MatricularAdmisionView from "../components/admisiones/MatricularAdmisionView";
import NuevoAspiranteView from "../components/admisiones/NuevoAspiranteView";
import SpinnerView from "../components/anioLectivo/SpinnerView";
import FormularioEstudianteAdmin from "../components/estudiantesObservador/admin/FormularioEstudianteAdmin";
import { MORADO_BOTON } from "../constants/colores";
import useComandosAdmision from "../hooks/admisiones/useComandosAdmision";
import useConsultasAdmisiones from "../hooks/admisiones/useConsultasAdmisiones";
import useUsoEntrevistaAdmision from "../hooks/admisiones/useUsoEntrevistaAdmision";
import useAnioLectivo from "../hooks/anioLectivo/useAnioLectivo";
import useFormularioEstudianteAdmin from "../hooks/estudiantesObservador/useFormularioEstudianteAdmin";
import { datosParaMatricular } from "../utils/admisiones/formularios";
import { ESTADO_PREPARACION } from "../utils/anioLectivo";

// Lleva la pantalla hasta un elemento: suave, salvo que el sistema pida menos
// movimiento (igual que Estudiantes, Pagos, Nómina, Préstamos y Egresos).
function llevarALaVista(elemento, bloque) {
  if (!elemento) return;
  const reducirMovimiento = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  elemento.scrollIntoView?.({
    behavior: reducirMovimiento ? "auto" : "smooth",
    block: bloque,
  });
}

// Raíz de composición de Admisiones (entrevista de admisión, pasos E4, E5,
// E11 —las preguntas del anexo, cuya lista se pide una vez al abrir— y E12
// —imprimir la entrevista, solo si no hay cambios sin guardar—).
// Ver docs/funcionalidades/ENTREVISTA_ADMISION.md.
//
// Trabaja siempre con el año en preparación, no con el que esté elegido en el
// selector: las admisiones viven en la preparación del año (decisión 1).
// Cablea los hooks con las vistas. Matricular (E5) usa la ficha y el hook de
// Estudiantes, como "Editar datos" en Años lectivos: al guardar, en vez de
// crear un estudiante, matricula desde la admisión. Confirmar antes de borrar
// y los avisos de la ficha son trabajo de la pantalla.
//
// 2026-12-14: un solo botón guarda la ficha, y antes de perder lo escrito la
// pantalla pregunta (Cerrar, Abrir otro, Nuevo aspirante, "← Años lectivos")
// o lo impide (Matricular, Imprimir). Después de guardar, registrar o
// matricular, la pantalla va sola al aviso, o al primer campo que falta. Ver
// "Un solo botón para guardar" en docs/funcionalidades/ENTREVISTA_ADMISION.md.
function AdmisionesAdmin() {
  const navigate = useNavigate();
  const { anios, cargando: cargandoAnios } = useAnioLectivo();
  const anioPreparacion = useMemo(
    () => anios.find((anio) => anio.estado === ESTADO_PREPARACION) ?? null,
    [anios],
  );
  // 2026-10-30: en un colegio que no usa la entrevista, solo el aviso. Mientras
  // no se sabe, la página carga como siempre: así el colegio que la usa no
  // espera una petición más.
  const usaEntrevista = useUsoEntrevistaAdmision({ habilitado: Boolean(anioPreparacion) });
  const anioLectivoId = usaEntrevista === false ? null : anioPreparacion?.id ?? null;
  const consultas = useConsultasAdmisiones(anioLectivoId, {
    cargarCursos: true,
    cargarCuestionario: true,
  });
  const comandos = useComandosAdmision({
    anioLectivoId,
    recargar: consultas.recargar,
    cuestionario: consultas.cuestionario,
  });
  const fichaEstudiante = useFormularioEstudianteAdmin({
    crearEstudianteFn: comandos.matricularConFicha,
  });
  const [abriendoMatricula, setAbriendoMatricula] = useState(false);
  const [imprimiendo, setImprimiendo] = useState(false);

  // 2026-12-14, pedido del usuario: el botón de guardar queda abajo y los
  // avisos arriba. Después de guardar, la pantalla va sola al aviso; si falta
  // algo, al primer campo marcado y deja el cursor ahí (como hace el
  // navegador con los campos obligatorios). Se cumple cuando ya está pintado.
  const avisosRef = useRef(null);
  const panelRef = useRef(null);
  const [porMostrar, setPorMostrar] = useState(null);
  useEffect(() => {
    if (!porMostrar) return;
    // En el centro: arriba queda la barra fija del menú y en el celular,
    // abajo, la de los botones.
    const campo = porMostrar.alCampo
      ? panelRef.current?.querySelector('[aria-invalid="true"]')
      : null;
    if (campo) {
      llevarALaVista(campo, "center");
      campo.focus({ preventScroll: true });
      return;
    }
    llevarALaVista(avisosRef.current, "center");
  }, [porMostrar]);
  // Sin campos marcados (la ficha del estudiante usa los del navegador), va
  // al aviso.
  const mostrarComoQuedo = ({ estado }) =>
    setPorMostrar({ alCampo: estado === "validacion" });

  if (!anioPreparacion) return <SinAnioEnPreparacionView cargando={cargandoAnios} />;
  if (usaEntrevista === false) return <SinEntrevistaView />;

  // 2026-12-14: con algo escrito sin guardar, pregunta antes de perderlo. El
  // botón lleno es quedarse, como en Planilla y Boletín. `siHace` dice qué
  // iba a pasar: "Si cierras", "Si abres otro aspirante"...
  const confirmarSalir = async (siHace) => {
    if (!comandos.hayCambiosSinGuardar) return true;
    const deQuien = comandos.admision
      ? `de ${comandos.admision.nombre} ${comandos.admision.apellido}`
      : "del aspirante nuevo";
    const respuesta = await Swal.fire({
      icon: "warning",
      title: "Tienes cambios sin guardar",
      text: `${siHace}, se pierde lo que escribiste ${deQuien}.`,
      showCancelButton: true,
      confirmButtonText: "Salir sin guardar",
      cancelButtonText: "Seguir aquí",
      confirmButtonColor: "#64748b",
      cancelButtonColor: MORADO_BOTON,
      reverseButtons: true,
      focusCancel: true,
    });
    return Boolean(respuesta?.isConfirmed);
  };

  // Cambiar de aspirante cierra la ficha del estudiante que estuviera abierta.
  const abrirFicha = async (admisionId) => {
    if (!(await confirmarSalir("Si abres otro aspirante"))) return;
    fichaEstudiante.cancelarFormulario();
    setImprimiendo(false);
    void comandos.abrirFicha(admisionId);
  };
  const abrirNuevo = async () => {
    if (!(await confirmarSalir("Si empiezas un aspirante nuevo"))) return;
    fichaEstudiante.cancelarFormulario();
    setImprimiendo(false);
    comandos.abrirNuevo();
  };
  const cerrar = async () => {
    if (!(await confirmarSalir("Si cierras"))) return;
    fichaEstudiante.cancelarFormulario();
    setImprimiendo(false);
    comandos.cerrar();
  };

  // "← Años lectivos": sin cambios, el enlace navega solo. Con cambios, se
  // frena el enlace y se navega solo si acepta salir sin guardar. (El menú
  // lateral no se puede frenar: la app usa BrowserRouter, sin useBlocker.)
  const salirDeAdmisiones = (evento) => {
    if (!comandos.hayCambiosSinGuardar) return;
    evento.preventDefault();
    void confirmarSalir("Si sales de Admisiones").then((salir) => {
      if (salir) navigate("/admin/anios-lectivos");
    });
  };

  // Lo que firma la familia debe ser igual a lo guardado.
  const imprimir = () => {
    if (comandos.hayCambiosSinGuardar) {
      comandos.avisarError(
        "Guarda los cambios antes de imprimir: lo que se firma debe ser igual a lo guardado.",
      );
      return;
    }
    setImprimiendo(true);
  };

  const abrirMatricula = async () => {
    // 2026-12-14: al matricular, la admisión queda solo para consultar: lo
    // escrito sin guardar ya no se podría guardar nunca.
    if (comandos.hayCambiosSinGuardar) {
      comandos.avisarError(
        "Guarda los cambios antes de matricular: después la admisión queda solo para consultar.",
      );
      return;
    }
    const { admision } = comandos;
    setAbriendoMatricula(true);
    const respuesta = await fichaEstudiante.abrirConDatos(datosParaMatricular(admision), {
      desdeEstudianteId: admision.aviso_documento?.estudiante_id ?? null,
    });
    setAbriendoMatricula(false);
    if (respuesta.estado === "error") {
      comandos.avisarError(
        "No se pudo leer la ficha del estudiante que ya existe. Intenta de nuevo.",
      );
    }
  };

  const guardarMatricula = async (evento) => {
    evento.preventDefault();
    const respuesta = await fichaEstudiante.guardarEstudiante();
    // Si el backend lo rechaza, `matricularConFicha` ya dejó su mensaje.
    if (respuesta.estado === "validacion") {
      comandos.avisarError(
        "Completa los campos obligatorios de la ficha: nombre, apellidos y curso.",
      );
    }
    mostrarComoQuedo(respuesta);
  };

  const registrar = async (evento) => {
    evento.preventDefault();
    mostrarComoQuedo(await comandos.registrar());
  };

  const guardarFicha = async (evento) => {
    evento.preventDefault();
    mostrarComoQuedo(await comandos.guardarFicha());
  };

  const borrar = async () => {
    const { nombre, apellido } = comandos.admision;
    const confirmacion = await Swal.fire({
      icon: "warning",
      title: `¿Borrar la admisión de ${nombre} ${apellido}?`,
      text: "Se borran sus datos y su entrevista. No se puede deshacer.",
      showCancelButton: true,
      confirmButtonText: "Borrar",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#dc2626",
    });
    if (confirmacion.isConfirmed) await comandos.borrar();
  };

  let panel = null;
  if (comandos.modo === "nuevo") {
    panel = (
      <NuevoAspiranteView
        anio={anioPreparacion.anio}
        formulario={comandos.formulario}
        errores={comandos.errores}
        cursos={consultas.cursos}
        guardando={comandos.guardando}
        onCambiar={comandos.cambiarCampo}
        onRegistrar={registrar}
        onCancelar={() => void cerrar()}
      />
    );
  } else if (comandos.modo === "ficha" && comandos.admision && fichaEstudiante.showForm) {
    const { admision } = comandos;
    panel = (
      <MatricularAdmisionView
        nombre={`${admision.nombre} ${admision.apellido}`}
        anio={anioPreparacion.anio}
        esExalumno={Boolean(admision.aviso_documento)}
      >
        <FormularioEstudianteAdmin
          visible
          editingId={null}
          estudianteData={fichaEstudiante.estudianteData}
          setEstudianteData={fichaEstudiante.setEstudianteData}
          cursos={consultas.cursos}
          onSubmit={guardarMatricula}
          onCancelar={fichaEstudiante.cancelarFormulario}
          guardando={fichaEstudiante.guardando}
          titulo="Ficha del estudiante"
          textoBoton={`Matricular en ${anioPreparacion.anio}`}
        />
      </MatricularAdmisionView>
    );
  } else if (comandos.modo === "ficha") {
    panel = comandos.admision ? (
      <FichaAdmisionView
        admision={comandos.admision}
        formulario={comandos.formulario}
        errores={comandos.errores}
        cursos={consultas.cursos}
        resultado={comandos.resultado}
        erroresResultado={comandos.erroresResultado}
        guardando={comandos.guardando}
        hayCambiosSinGuardar={comandos.hayCambiosSinGuardar}
        borrando={comandos.borrando}
        onCambiar={comandos.cambiarCampo}
        onGuardar={guardarFicha}
        onCambiarResultado={comandos.cambiarResultado}
        onBorrar={() => void borrar()}
        onCerrar={() => void cerrar()}
        onMatricular={() => void abrirMatricula()}
        abriendoMatricula={abriendoMatricula}
        cuestionario={consultas.cuestionario}
        respuestas={comandos.respuestas}
        erroresCuestionario={comandos.erroresCuestionario}
        errorCuestionario={consultas.errorCuestionario}
        onCambiarRespuesta={comandos.cambiarRespuesta}
        onImprimir={imprimir}
      />
    ) : (
      <p className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-600">
        <SpinnerView />
        Abriendo la admisión...
      </p>
    );
  }

  return (
    <div className="w-full space-y-4 py-2 sm:space-y-6">
      <EncabezadoAdmisionesView
        anio={anioPreparacion.anio}
        mensaje={comandos.mensaje}
        error={comandos.error || consultas.error}
        onSalir={salirDeAdmisiones}
        avisosRef={avisosRef}
      />
      {/* En móvil, lo abierto va primero; en pantalla ancha, a la derecha. */}
      <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
        {panel && (
          <div ref={panelRef} className="min-w-0 lg:order-last">
            {panel}
          </div>
        )}
        <ListaAdmisionesView
          anio={anioPreparacion.anio}
          editable={consultas.editable}
          conteos={consultas.conteos}
          filtro={consultas.filtro}
          onCambiarFiltro={consultas.setFiltro}
          admisiones={consultas.visibles}
          cargando={consultas.cargando}
          seleccionadaId={comandos.admision?.id ?? null}
          onNuevo={() => void abrirNuevo()}
          onAbrir={(admisionId) => void abrirFicha(admisionId)}
        />
      </div>
      {imprimiendo && comandos.admision && (
        <EntrevistaImprimible
          admision={comandos.admision}
          secciones={consultas.cuestionario}
          onVolver={() => setImprimiendo(false)}
        />
      )}
    </div>
  );
}

export default AdmisionesAdmin;
