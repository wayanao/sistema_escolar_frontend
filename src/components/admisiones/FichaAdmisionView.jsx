import { RESULTADO_APROBADO, etiquetaResultado } from "../../utils/admisiones/admisiones";
import {
  CAMPOS_ESTUDIOS_ANTERIORES,
  CAMPOS_FAMILIA_ENTREVISTA,
  contarLlenos,
} from "../../utils/admisiones/formularios";
import SpinnerView from "../anioLectivo/SpinnerView";
import CuestionarioAdmisionView from "./CuestionarioAdmisionView";
import FormularioAspiranteView from "./FormularioAspiranteView";
import FormularioEntrevistaView, {
  CamposEstudiosAnteriores,
  CamposFamiliaEntrevista,
} from "./FormularioEntrevistaView";
import ResultadoAdmisionView from "./ResultadoAdmisionView";

const nombreCompleto = ({ nombre, apellido }) => [nombre, apellido].filter(Boolean).join(" ");

function avisoSoloConsulta(admision) {
  if (admision.matriculada) return "Matriculado. Esta admisión es de solo consulta.";
  return "El año ya no está en preparación. Esta admisión es de solo consulta.";
}

const SIN_PREGUNTAS = [];
const SIN_RESPUESTAS = {};

// La ficha de un aspirante (paso E4): sus datos, la entrevista, las preguntas
// del anexo (paso E11) y el resultado. Qué se puede cambiar lo dice el
// backend (`editable`); sin eso, todo queda de solo consulta. Solo presenta.
//
// Desde el 2026-12-14, un solo botón al final guarda todo ("Guardar
// entrevista y resultado"), y a su lado se avisa si hay cambios sin guardar.
// Antes el resultado tenía su propio botón y se perdían entrevistas.
export default function FichaAdmisionView({
  admision,
  formulario,
  errores,
  cursos,
  resultado,
  erroresResultado,
  guardando,
  hayCambiosSinGuardar = false,
  borrando,
  onCambiar,
  onGuardar,
  onCambiarResultado,
  onBorrar,
  onCerrar,
  onMatricular,
  abriendoMatricula = false,
  // Paso E11. Sin `cuestionario`, solo se ven las secciones de Estudios
  // anteriores y Familia de la entrevista.
  cuestionario = SIN_PREGUNTAS,
  respuestas = SIN_RESPUESTAS,
  erroresCuestionario = SIN_RESPUESTAS,
  errorCuestionario = "",
  onCambiarRespuesta,
  // Paso E12. Sin `onImprimir`, no hay botón.
  onImprimir,
}) {
  const editable = admision.editable === true;
  // Estudios anteriores y lo de la familia de la entrevista, en las
  // secciones que se abren y se cierran (2026-10-20, a pedido del usuario).
  const entrevista = { formulario, deshabilitado: !editable, onCambiar };
  const apartados = [
    {
      clave: "estudios_anteriores",
      titulo: "Estudios anteriores",
      ...contarLlenos(formulario, CAMPOS_ESTUDIOS_ANTERIORES),
      contenido: <CamposEstudiosAnteriores {...entrevista} />,
    },
    {
      clave: "familia_entrevista",
      dentroDe: "familia",
      titulo: "Familia",
      ...contarLlenos(formulario, CAMPOS_FAMILIA_ENTREVISTA),
      contenido: <CamposFamiliaEntrevista {...entrevista} />,
    },
  ];
  // El resultado guardado, no el que se está eligiendo: el backend solo
  // matricula lo que ya está aprobado.
  const puedeMatricular = editable && admision.resultado === RESULTADO_APROBADO;

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">{nombreCompleto(admision)}</h2>
          <p className="mt-1 text-sm text-gray-600">
            Resultado: {admision.matriculada ? "Matriculado" : etiquetaResultado(admision.resultado)}
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          {onImprimir && (
            <button
              type="button"
              onClick={onImprimir}
              className="w-full rounded-lg border border-purple-300 px-3 py-1.5 text-sm font-semibold text-purple-800 hover:bg-purple-50 sm:w-auto"
            >
              Imprimir entrevista
            </button>
          )}
          <button
            type="button"
            onClick={onCerrar}
            className="w-full rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 sm:w-auto"
          >
            Cerrar
          </button>
        </div>
      </div>

      {admision.aviso_documento && (
        <p role="note" className="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
          {admision.aviso_documento.mensaje}
        </p>
      )}
      {!editable && (
        <p className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-blue-900">
          {avisoSoloConsulta(admision)}
        </p>
      )}

      {puedeMatricular && (
        <div className="mt-4 rounded-lg border border-emerald-300 bg-emerald-50 p-4">
          <h3 className="text-lg font-semibold text-emerald-950">Matricular en {admision.anio}</h3>
          <p className="mt-1 text-sm text-emerald-900">
            Abre la ficha del estudiante con los datos del aspirante ya puestos. Completa
            dirección, salud y padres, y guarda.
          </p>
          {admision.aviso_documento && (
            <p className="mt-1 text-sm text-emerald-900">
              Como ya fue estudiante del colegio: se usa su mismo registro y la ficha trae lo
              que ya tenía.
            </p>
          )}
          <button
            type="button"
            onClick={onMatricular}
            disabled={abriendoMatricula}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            {abriendoMatricula && <SpinnerView />}
            {abriendoMatricula ? "Abriendo la ficha..." : "Matricular"}
          </button>
        </div>
      )}

      <form onSubmit={onGuardar} noValidate className="mt-4 space-y-6">
        <FormularioAspiranteView
          formulario={formulario}
          errores={errores}
          cursos={cursos}
          deshabilitado={!editable}
          onCambiar={onCambiar}
        />
        <FormularioEntrevistaView {...entrevista} />
        <CuestionarioAdmisionView
          apartados={apartados}
          secciones={cuestionario}
          respuestas={respuestas}
          errores={erroresCuestionario}
          error={errorCuestionario}
          deshabilitado={!editable}
          onCambiarRespuesta={onCambiarRespuesta}
        />
        <ResultadoAdmisionView
          resultado={resultado}
          errores={erroresResultado}
          deshabilitado={!editable}
          onCambiar={onCambiarResultado}
        />
        {editable && (
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
            <button
              type="submit"
              disabled={guardando}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-purple-700 px-5 py-3 text-base font-bold text-white hover:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              {guardando && <SpinnerView />}
              {guardando ? "Guardando..." : "Guardar entrevista y resultado"}
            </button>
            {hayCambiosSinGuardar && !guardando && (
              <p className="text-sm font-semibold text-amber-700">Tienes cambios sin guardar</p>
            )}
          </div>
        )}
      </form>

      {editable && (
        <div className="mt-6 border-t pt-4">
          <p className="text-sm text-gray-600">
            Borrar quita sus datos y su entrevista: por un error, o porque la familia pide
            retirar sus datos.
          </p>
          <button
            type="button"
            onClick={onBorrar}
            disabled={borrando}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-red-300 px-4 py-2 font-semibold text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            {borrando && <SpinnerView />}
            {borrando ? "Borrando..." : "Borrar aspirante"}
          </button>
        </div>
      )}
    </section>
  );
}
