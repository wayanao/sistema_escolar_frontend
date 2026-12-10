import { useState } from "react";

import { parrafoCertificado } from "../../utils/certificadosImpresion/certificadosFormales";
import CertificadoFormal, { CampoTextoCertificado } from "./CertificadoFormal";

// "cursó y aprobó": lo decide el admin al imprimir; el sistema no revisa las
// notas finales. Tampoco sabe a qué grado pasa: «Promovido(a) al grado» se
// escribe al imprimir y, vacío, esa frase no sale (2026-12-10).
export default function CertificadoAprobadoPreview({ certificado, firmaRector, onBack }) {
  const [promovidoA, setPromovidoA] = useState("");

  return (
    <CertificadoFormal
      firmaRector={firmaRector}
      onBack={onBack}
      opciones={(
        <CampoTextoCertificado
          etiqueta="Promovido(a) al grado"
          valor={promovidoA}
          placeholder="Ej.: Cuarto"
          onCambiar={setPromovidoA}
        />
      )}
      construirParrafo={(tratamiento) =>
        parrafoCertificado({ tipo: "aprobado", certificado, tratamiento, promovidoA })}
    />
  );
}
