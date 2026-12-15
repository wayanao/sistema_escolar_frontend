import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  actualizarAdmision,
  borrarAdmision,
  cambiarResultadoAdmision,
  matricularAdmision,
  obtenerAdmision,
  registrarAdmision,
} from "../../services/admisionesApi";
import { etiquetaResultado, mensajeDeErrorAdmision } from "../../utils/admisiones/admisiones";
import {
  aplicarCambio,
  construirCuestionario,
  respuestasDesdeAdmision,
  validarCuestionario,
} from "../../utils/admisiones/cuestionario";
import {
  aspiranteNuevoTieneDatos,
  cambiosDeLaFicha,
  construirCuerpoAdmision,
  construirCuerpoAspirante,
  construirCuerpoResultado,
  crearFormularioAdmision,
  formularioDesdeAdmision,
  resultadoDesdeAdmision,
  validarAspirante,
  validarResultado,
} from "../../utils/admisiones/formularios";

const nombreDe = ({ nombre, apellido }) =>
  [nombre, apellido].filter(Boolean).join(" ").trim();

const SIN_CAMBIOS = Object.freeze({ ficha: false, resultado: false });

const conPunto = (texto) => (/[.!?]$/.test(texto) ? texto : `${texto}.`);

// Lo que dice la página al guardar la ficha, según lo que viajó.
function mensajeDeGuardado(detalle, { datos, resultado }) {
  const nombre = nombreDe(detalle);
  const etiqueta = etiquetaResultado(detalle.resultado);
  if (datos && resultado) {
    return `Se guardaron los datos y la entrevista de ${nombre}. Resultado: ${etiqueta}.`;
  }
  if (datos) return `Se guardaron los datos y la entrevista de ${nombre}.`;
  return `Resultado de ${nombre}: ${etiqueta}.`;
}

const sinError = (errores, campo) => {
  if (!(campo in errores)) return errores;
  const siguientes = { ...errores };
  delete siguientes[campo];
  return siguientes;
};

// Hook de comando de admisiones: lo que se edita y cada escritura. Ver
// docs/funcionalidades/ENTREVISTA_ADMISION.md.
//
// `modo` es lo que está abierto: `null` (nada), "nuevo" (registrar un
// aspirante) o "ficha" (un aspirante: datos, entrevista y resultado). Al
// registrar se pasa directo a su ficha, para seguir con la entrevista.
//
// Cada comando devuelve `{ estado }`: "exito", "validacion" (no se llamó al
// backend) o "error" (el backend lo rechazó; su mensaje queda en `error`).
// Las reglas las decide el backend; aquí solo se evita mandar lo que él
// rechazaría seguro.
//
// Preguntas del anexo (paso E11): `cuestionario` es la lista que manda el
// backend. Las respuestas solo viajan en el `PUT` si se tocaron: si no, el
// cuerpo es el de siempre y el backend las deja como estaban.
//
// 2026-12-14: `guardarFicha` guarda todo lo de la ficha con un solo botón (los
// datos, la entrevista y el resultado). Antes el resultado tenía su propio
// botón, y cada uno borraba sin aviso lo que el otro no había guardado. Ver
// "Un solo botón para guardar" en docs/funcionalidades/ENTREVISTA_ADMISION.md.
const SIN_PREGUNTAS = Object.freeze([]);

export default function useComandosAdmision({
  anioLectivoId,
  recargar,
  cuestionario = SIN_PREGUNTAS,
}) {
  const [modo, setModo] = useState(null);
  const [admision, setAdmision] = useState(null);
  const [formulario, setFormulario] = useState(crearFormularioAdmision);
  const [errores, setErrores] = useState({});
  const [respuestas, setRespuestas] = useState({});
  const [respuestasCambiadas, setRespuestasCambiadas] = useState(false);
  const [erroresCuestionario, setErroresCuestionario] = useState({});
  const [resultado, setResultado] = useState(() => resultadoDesdeAdmision(null));
  const [erroresResultado, setErroresResultado] = useState({});
  const [cargandoFicha, setCargandoFicha] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [borrando, setBorrando] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const fichaRef = useRef(null);

  // Pinta la admisión tal como está guardada. Con `conservarResultado`, el
  // resultado que se está eligiendo sigue en pantalla (cuando se guardó la
  // entrevista pero no el resultado).
  const mostrarAdmision = useCallback((detalle, { conservarResultado = false } = {}) => {
    setAdmision(detalle);
    setFormulario(formularioDesdeAdmision(detalle));
    if (!conservarResultado) {
      setResultado(resultadoDesdeAdmision(detalle));
      setErroresResultado({});
    }
    setRespuestas(respuestasDesdeAdmision(detalle));
    setRespuestasCambiadas(false);
    setErrores({});
    setErroresCuestionario({});
  }, []);

  const limpiarAvisos = () => {
    setMensaje("");
    setError("");
  };

  const cerrar = useCallback(() => {
    fichaRef.current?.abort();
    fichaRef.current = null;
    setModo(null);
    setAdmision(null);
    setFormulario(crearFormularioAdmision());
    setRespuestas({});
    setRespuestasCambiadas(false);
    setErrores({});
    setErroresResultado({});
    setErroresCuestionario({});
    setCargandoFicha(false);
  }, []);

  // Otro año: lo que estaba abierto era del anterior.
  useEffect(() => {
    cerrar();
  }, [anioLectivoId, cerrar]);

  const abrirNuevo = useCallback(() => {
    cerrar();
    limpiarAvisos();
    setModo("nuevo");
  }, [cerrar]);

  const abrirFicha = useCallback(
    async (admisionId) => {
      cerrar();
      limpiarAvisos();
      const controller = new AbortController();
      fichaRef.current = controller;
      setModo("ficha");
      setCargandoFicha(true);
      try {
        const detalle = await obtenerAdmision(admisionId, { signal: controller.signal });
        if (controller.signal.aborted || fichaRef.current !== controller) return;
        mostrarAdmision(detalle);
      } catch (fallo) {
        if (controller.signal.aborted || fichaRef.current !== controller) return;
        setModo(null);
        setError(mensajeDeErrorAdmision(fallo, "No se pudo abrir la admisión."));
      } finally {
        if (fichaRef.current === controller) {
          fichaRef.current = null;
          setCargandoFicha(false);
        }
      }
    },
    [cerrar, mostrarAdmision],
  );

  const cambiarCampo = useCallback((campo, valor) => {
    setFormulario((actual) => ({ ...actual, [campo]: valor }));
    setErrores((actuales) => sinError(actuales, campo));
  }, []);

  const cambiarResultado = useCallback((campo, valor) => {
    setResultado((actual) => ({ ...actual, [campo]: valor }));
    setErroresResultado((actuales) => sinError(actuales, campo));
  }, []);

  // Lo que está escrito y no se ha guardado. Lo usan el texto junto al botón
  // de guardar, los avisos de la pantalla antes de perderlo, Imprimir (paso
  // E12: lo impreso debe ser igual a lo guardado) y Matricular. Desde el
  // 2026-12-14 también cuenta el resultado, y un aspirante nuevo a medio
  // escribir.
  const cambios = useMemo(() => {
    if (modo === "nuevo") {
      return aspiranteNuevoTieneDatos(formulario) ? { ficha: true, resultado: false } : SIN_CAMBIOS;
    }
    if (!admision) return SIN_CAMBIOS;
    return cambiosDeLaFicha({ admision, formulario, resultado, respuestasCambiadas });
  }, [admision, formulario, modo, resultado, respuestasCambiadas]);
  const hayCambiosSinGuardar = cambios.ficha || cambios.resultado;

  // Recargar o cerrar la pestaña con cambios sin guardar hace que el navegador
  // pregunte (2026-12-14). Salir por el menú no se puede frenar: la app usa
  // BrowserRouter, sin useBlocker. Los demás avisos los pone la pantalla.
  useEffect(() => {
    if (!hayCambiosSinGuardar) return undefined;
    const alSalir = (evento) => {
      evento.preventDefault();
      evento.returnValue = "";
    };
    window.addEventListener("beforeunload", alSalir);
    return () => window.removeEventListener("beforeunload", alSalir);
  }, [hayCambiosSinGuardar]);

  // `accion`: "elegir", "marcar", "aparte" o "escribir" (ver `aplicarCambio`).
  const cambiarRespuesta = useCallback((pregunta, accion, valor) => {
    setRespuestas((actuales) => aplicarCambio(actuales, pregunta, accion, valor));
    setRespuestasCambiadas(true);
    setErroresCuestionario((actuales) => sinError(actuales, pregunta.clave));
  }, []);

  const registrar = async () => {
    limpiarAvisos();
    const encontrados = validarAspirante(formulario);
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) return { estado: "validacion" };

    setGuardando(true);
    try {
      const detalle = await registrarAdmision(anioLectivoId, construirCuerpoAspirante(formulario));
      setModo("ficha");
      mostrarAdmision(detalle);
      setMensaje(
        `Se registró a ${nombreDe(detalle)} como aspirante. Ahora puedes escribir la entrevista.`,
      );
      void recargar();
      return { estado: "exito" };
    } catch (fallo) {
      setError(mensajeDeErrorAdmision(fallo, "No se pudo registrar al aspirante."));
      return { estado: "error" };
    } finally {
      setGuardando(false);
    }
  };

  // Un solo botón guarda la ficha (2026-12-14): primero los datos y la
  // entrevista (`PUT /admisiones/{id}`) y después el resultado (`PUT
  // /admisiones/{id}/resultado`), solo lo que cambió. Se valida todo antes de
  // enviar nada. Si la entrevista falla, el resultado no se manda y todo queda
  // en pantalla; si se guarda la entrevista y falla el resultado, se dice así
  // y el resultado elegido sigue en pantalla para volver a intentarlo.
  // Devuelve `{ estado }`: también "sin_cambios" si no había nada que enviar.
  const guardarFicha = async () => {
    if (!admision) return { estado: "validacion" };
    limpiarAvisos();
    const encontrados = validarAspirante(formulario);
    setErrores(encontrados);
    const enResultado = validarResultado(resultado);
    setErroresResultado(enResultado);

    // Sin la lista no hay cómo armar el bloque: no se manda, para no borrar
    // las respuestas guardadas con uno vacío.
    const mandarRespuestas = respuestasCambiadas && cuestionario.length > 0;
    const enCuestionario = mandarRespuestas ? validarCuestionario(respuestas, cuestionario) : {};
    setErroresCuestionario(enCuestionario);
    const primerError = Object.values(enCuestionario)[0];
    // La pregunta puede estar en una sección cerrada: el aviso de arriba
    // dice cuál es.
    if (primerError) setError(primerError);
    if (
      Object.keys(encontrados).length > 0 ||
      Object.keys(enResultado).length > 0 ||
      primerError
    ) {
      return { estado: "validacion" };
    }

    const porGuardar = cambiosDeLaFicha({
      admision,
      formulario,
      resultado,
      respuestasCambiadas: mandarRespuestas,
    });
    if (!porGuardar.ficha && !porGuardar.resultado) {
      setMensaje("No hay cambios por guardar.");
      return { estado: "sin_cambios" };
    }

    setGuardando(true);
    try {
      let detalle = admision;
      if (porGuardar.ficha) {
        const cuerpo = construirCuerpoAdmision(formulario);
        if (mandarRespuestas) cuerpo.cuestionario = construirCuestionario(respuestas, cuestionario);
        try {
          detalle = await actualizarAdmision(admision.id, cuerpo);
        } catch (fallo) {
          setError(mensajeDeErrorAdmision(fallo, "No se pudieron guardar los datos."));
          return { estado: "error" };
        }
      }

      if (porGuardar.resultado) {
        try {
          detalle = await cambiarResultadoAdmision(admision.id, construirCuerpoResultado(resultado));
        } catch (fallo) {
          const motivo = mensajeDeErrorAdmision(fallo, "No se pudo guardar el resultado.");
          if (!porGuardar.ficha) {
            setError(motivo);
            return { estado: "error" };
          }
          // La entrevista sí quedó guardada: se pinta como guardada, y el
          // resultado elegido sigue en pantalla.
          mostrarAdmision(detalle, { conservarResultado: true });
          setError(
            `Se guardó la entrevista, pero no el resultado: ${conPunto(motivo)} ` +
              "Vuelve a oprimir «Guardar entrevista y resultado».",
          );
          void recargar();
          return { estado: "error" };
        }
      }

      mostrarAdmision(detalle);
      setMensaje(
        mensajeDeGuardado(detalle, { datos: porGuardar.ficha, resultado: porGuardar.resultado }),
      );
      // Una sola recarga de la lista, aunque hayan sido dos guardados.
      void recargar();
      return { estado: "exito" };
    } finally {
      setGuardando(false);
    }
  };

  // Confirmar antes de borrar es trabajo de la pantalla.
  const borrar = async () => {
    if (!admision) return { estado: "validacion" };
    limpiarAvisos();
    const nombre = nombreDe(admision);
    setBorrando(true);
    try {
      await borrarAdmision(admision.id);
      cerrar();
      setMensaje(`Se borró la admisión de ${nombre}.`);
      void recargar();
      return { estado: "exito" };
    } catch (fallo) {
      setError(mensajeDeErrorAdmision(fallo, "No se pudo borrar la admisión."));
      return { estado: "error" };
    } finally {
      setBorrando(false);
    }
  };

  // Paso E5. La ficha del estudiante la maneja `useFormularioEstudianteAdmin`
  // (el mismo formulario de Estudiantes); esto es lo que hace al guardar, en
  // lugar de crear un estudiante. Si el backend lo rechaza, deja su mensaje y
  // vuelve a lanzar el error, para que el formulario siga abierto.
  const matricularConFicha = useCallback(
    async (ficha) => {
      setMensaje("");
      setError("");
      try {
        const respuesta = await matricularAdmision(admision?.id, ficha);
        mostrarAdmision(respuesta.admision);
        setMensaje(respuesta.mensaje);
        void recargar();
        return respuesta;
      } catch (fallo) {
        setError(mensajeDeErrorAdmision(fallo, "No se pudo matricular al aspirante."));
        throw fallo;
      }
    },
    [admision?.id, mostrarAdmision, recargar],
  );

  // Un aviso que decide la pantalla (por ejemplo, la validación de la ficha).
  const avisarError = useCallback((texto) => {
    setMensaje("");
    setError(texto);
  }, []);

  return {
    modo,
    admision,
    formulario,
    errores,
    respuestas,
    erroresCuestionario,
    hayCambiosSinGuardar,
    resultado,
    erroresResultado,
    cargandoFicha,
    guardando,
    borrando,
    mensaje,
    error,
    abrirNuevo,
    abrirFicha,
    cerrar,
    cambiarCampo,
    cambiarResultado,
    cambiarRespuesta,
    registrar,
    guardarFicha,
    borrar,
    matricularConFicha,
    avisarError,
  };
}
