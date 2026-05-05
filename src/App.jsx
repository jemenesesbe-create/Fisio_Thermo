import { useState } from "react";
import "./App.css";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxZPtniA1KY93mfau_ZUYthk_FFtP5xxfmf4g7YNfd6V2ILYDySuCpHOF2_RI3z0j7n/exec";

function generarCodigoEstudiante() {
  const letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numeros = "0123456789";
  let codigo = "FT-";

  for (let i = 0; i < 3; i++) {
    codigo += letras[Math.floor(Math.random() * letras.length)];
  }

  codigo += "-";

  for (let i = 0; i < 4; i++) {
    codigo += numeros[Math.floor(Math.random() * numeros.length)];
  }

  return codigo;
}

async function enviarRegistroGoogleSheets(registro) {
  await fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(registro),
  });
}

const casos = [
  {
    id: "caminar_bus",
    nombre: "Caminar rápido para alcanzar un bus",
    enunciado:
      "Una persona camina rápidamente para alcanzar un bus. Después de unos minutos aumenta su temperatura corporal, empieza a sudar y siente fatiga.",
    sistemaKeywords: ["cuerpo", "persona", "paciente"],
    tipoEnergia: "eficiencia",
    ecuacion: "η = W/E",
    opcionesQuePasa: [
      "La energía se transforma en trabajo y calor",
      "No hay gasto energético",
      "Solo hay calor sin movimiento",
    ],
    opcionesFlujo: [
      "Energía metabólica → movimiento + calor",
      "Calor externo → cuerpo",
      "Energía potencial → reposo",
    ],
    opcionesEnergia: ["Eficiencia", "Calor por compresa", "Trabajo respiratorio"],
    opcionesEcuacion: ["η = W/E", "Q = m·c·ΔT", "W = P·ΔV"],
    correctas: [0, 0, 0, 0],
    datos: [
      { key: "W", label: "Trabajo útil estimado (kJ)", default: 90 },
      { key: "E", label: "Energía metabólica total (kJ)", default: 250 },
    ],
    calcular: (d) => (d.W / d.E) * 100,
    unidad: "%",
    interp: ["eficiencia", "energía", "trabajo", "calor"],
    decision: [
      "fatiga",
      "descanso",
      "hidratación",
      "intensidad",
      "temperatura",
      "seguridad",
    ],
  },
  {
    id: "mochila",
    nombre: "Caminar con mochila pesada",
    enunciado:
      "Una persona camina con una mochila pesada. Siente mayor esfuerzo, fatiga y aumento de temperatura corporal.",
    sistemaKeywords: ["cuerpo", "persona", "paciente"],
    tipoEnergia: "trabajo adicional",
    ecuacion: "W = F·d",
    opcionesQuePasa: [
      "Aumenta la demanda mecánica",
      "No cambia el gasto energético",
      "Solo cambia la temperatura externa",
    ],
    opcionesFlujo: [
      "Energía química → trabajo adicional + calor",
      "Calor externo → mochila",
      "No hay flujo de energía",
    ],
    opcionesEnergia: ["Trabajo mecánico", "Calor por crioterapia", "Reposo"],
    opcionesEcuacion: ["W = F·d", "Q = m·c·ΔT", "W ≈ 0"],
    correctas: [0, 0, 0, 0],
    datos: [
      { key: "F", label: "Fuerza adicional estimada (N)", default: 80 },
      { key: "d", label: "Distancia recorrida (m)", default: 20 },
    ],
    calcular: (d) => d.F * d.d,
    unidad: "J",
    interp: ["trabajo", "fuerza", "desplazamiento", "fatiga"],
    decision: ["carga", "pausas", "postura", "fatiga", "dolor", "seguridad"],
  },
  {
    id: "digestion_reposo",
    nombre: "Reposo después de comida abundante",
    enunciado:
      "Una persona acaba de comer una comida abundante y permanece sentada. Aunque no se mueve, su cuerpo usa energía en digestión, regulación y mantenimiento de funciones vitales.",
    sistemaKeywords: ["cuerpo", "persona", "paciente"],
    tipoEnergia: "metabolismo en reposo",
    ecuacion: "ΔU ≈ E",
    opcionesQuePasa: [
      "Hay gasto energético sin movimiento visible",
      "No hay gasto energético",
      "Hay trabajo vertical",
    ],
    opcionesFlujo: [
      "Energía química → funciones internas + calor",
      "Energía potencial → movimiento",
      "Calor externo → hielo",
    ],
    opcionesEnergia: [
      "Energía química/metabólica",
      "Trabajo vertical",
      "Crioterapia",
    ],
    opcionesEcuacion: ["ΔU ≈ E", "W = m·g·h", "Q = m·c·ΔT"],
    correctas: [0, 0, 0, 0],
    datos: [{ key: "E", label: "Energía metabólica estimada (kJ)", default: 60 }],
    calcular: (d) => d.E,
    unidad: "kJ",
    interp: ["energía", "metabolismo", "calor", "reposo"],
    decision: [
      "reposo",
      "síntomas",
      "tolerancia",
      "hidratación",
      "seguridad",
      "observación",
    ],
  },
  {
    id: "compresa",
    nombre: "Termoterapia: compresa caliente",
    enunciado:
      "Se aplica una compresa caliente sobre la rodilla. La compresa pasa de 60 °C a 45 °C.",
    sistemaKeywords: ["compresa"],
    tipoEnergia: "calor",
    ecuacion: "Q = m·c·ΔT",
    opcionesQuePasa: ["Gana energía", "Pierde calor", "No cambia"],
    opcionesFlujo: ["Entra energía", "Sale energía", "No hay energía"],
    opcionesEnergia: ["Calor", "Trabajo", "Eficiencia"],
    opcionesEcuacion: ["Q = m·c·ΔT", "W = m·g·h", "η = W/E"],
    correctas: [1, 1, 0, 0],
    datos: [
      { key: "m", label: "Masa (kg)", default: 0.5 },
      { key: "c", label: "Calor específico (J/kg°C)", default: 4186 },
      { key: "dT", label: "ΔT (°C)", default: -15 },
    ],
    calcular: (d) => d.m * d.c * d.dT,
    unidad: "J",
    interp: ["pierde", "calor", "energía", "rodilla"],
    decision: ["temperatura", "tiempo", "dolor", "seguridad", "retirar", "vigilar"],
  },
  {
    id: "crioterapia",
    nombre: "Crioterapia",
    enunciado: "Un paquete frío sobre un tobillo inflamado pasa de 5 °C a 18 °C.",
    sistemaKeywords: ["paquete", "frío"],
    tipoEnergia: "calor",
    ecuacion: "Q = m·c·ΔT",
    opcionesQuePasa: ["Gana calor", "Pierde calor", "Hace trabajo"],
    opcionesFlujo: ["Entra energía", "Sale energía", "No hay energía"],
    opcionesEnergia: ["Trabajo", "Calor", "Eficiencia"],
    opcionesEcuacion: ["W = m·g·h", "Q = m·c·ΔT", "η = W/E"],
    correctas: [0, 0, 1, 1],
    datos: [
      { key: "m", label: "Masa (kg)", default: 0.4 },
      { key: "c", label: "Calor específico (J/kg°C)", default: 3600 },
      { key: "dT", label: "ΔT (°C)", default: 13 },
    ],
    calcular: (d) => d.m * d.c * d.dT,
    unidad: "J",
    interp: ["gana", "calor", "tobillo", "temperatura"],
    decision: ["tiempo", "piel", "dolor", "inflamación", "retirar", "vigilar"],
  },
  {
    id: "fiebre",
    nombre: "Fiebre",
    enunciado:
      "Una persona presenta fiebre: alta temperatura sin ejercicio y alto gasto energético.",
    sistemaKeywords: ["cuerpo", "persona", "paciente"],
    tipoEnergia: "energía térmica/metabólica",
    ecuacion: "Q = m·c·ΔT",
    opcionesQuePasa: [
      "Aumenta la temperatura corporal",
      "No hay gasto energético",
      "Hay trabajo vertical",
    ],
    opcionesFlujo: [
      "Energía metabólica → calor",
      "Energía potencial → movimiento",
      "Hielo → cuerpo",
    ],
    opcionesEnergia: ["Calor", "Trabajo vertical", "Eficiencia"],
    opcionesEcuacion: ["Q = m·c·ΔT", "W = m·g·h", "η = W/E"],
    correctas: [0, 0, 0, 0],
    datos: [
      { key: "m", label: "Masa corporal aproximada (kg)", default: 70 },
      { key: "c", label: "Calor específico corporal aproximado (J/kg°C)", default: 3500 },
      { key: "dT", label: "Aumento de temperatura (°C)", default: 1.5 },
    ],
    calcular: (d) => d.m * d.c * d.dT,
    unidad: "J",
    interp: ["temperatura", "calor", "energía", "cuerpo"],
    decision: ["temperatura", "hidratación", "reposo", "síntomas", "riesgo", "vigilar"],
  },
  {
    id: "hipotermia",
    nombre: "Hipotermia",
    enunciado:
      "Una persona pierde calor al ambiente, baja su temperatura y presenta disminución funcional.",
    sistemaKeywords: ["cuerpo", "persona", "paciente"],
    tipoEnergia: "pérdida de calor",
    ecuacion: "Q = m·c·ΔT",
    opcionesQuePasa: ["Pierde calor", "Gana energía térmica", "Hace trabajo mecánico"],
    opcionesFlujo: [
      "Energía sale del cuerpo al ambiente",
      "Energía entra desde el ambiente",
      "No hay flujo",
    ],
    opcionesEnergia: ["Calor", "Trabajo vertical", "Eficiencia"],
    opcionesEcuacion: ["Q = m·c·ΔT", "W = m·g·h", "η = W/E"],
    correctas: [0, 0, 0, 0],
    datos: [
      { key: "m", label: "Masa corporal aproximada (kg)", default: 70 },
      { key: "c", label: "Calor específico corporal aproximado (J/kg°C)", default: 3500 },
      { key: "dT", label: "Cambio de temperatura (°C)", default: -2 },
    ],
    calcular: (d) => d.m * d.c * d.dT,
    unidad: "J",
    interp: ["pierde", "calor", "temperatura", "función"],
    decision: ["abrigo", "calentar", "vigilar", "seguridad", "temperatura", "urgencia"],
  },
  {
    id: "calor_extremo",
    nombre: "Calor extremo",
    enunciado:
      "Una persona está en un ambiente de calor extremo. Aumenta su temperatura, suda y siente fatiga sin hacer ejercicio.",
    sistemaKeywords: ["cuerpo", "persona", "paciente"],
    tipoEnergia: "intercambio térmico",
    ecuacion: "Q = m·c·ΔT",
    opcionesQuePasa: [
      "Aumenta temperatura y necesita disipar calor",
      "No hay intercambio energético",
      "Solo hay trabajo vertical",
    ],
    opcionesFlujo: [
      "Ambiente y metabolismo aumentan carga térmica",
      "Cuerpo sube energía potencial",
      "No hay transformación",
    ],
    opcionesEnergia: ["Calor", "Trabajo mecánico", "Eficiencia de marcha"],
    opcionesEcuacion: ["Q = m·c·ΔT", "W = F·d", "η = W/E"],
    correctas: [0, 0, 0, 0],
    datos: [
      { key: "m", label: "Masa corporal (kg)", default: 70 },
      { key: "c", label: "Calor específico corporal (J/kg°C)", default: 3500 },
      { key: "dT", label: "Aumento de temperatura (°C)", default: 1 },
    ],
    calcular: (d) => d.m * d.c * d.dT,
    unidad: "J",
    interp: ["calor", "temperatura", "sudor", "fatiga"],
    decision: ["hidratación", "sombra", "descanso", "temperatura", "seguridad", "retirar"],
  },
  {
    id: "frio_temblor",
    nombre: "Frío y temblor",
    enunciado:
      "Una persona expuesta al frío empieza a temblar. El temblor genera calor para mantener la temperatura corporal.",
    sistemaKeywords: ["cuerpo", "persona", "músculo"],
    tipoEnergia: "energía química a calor",
    ecuacion: "ΔU ≈ E",
    opcionesQuePasa: [
      "El músculo transforma energía química en calor",
      "No hay gasto energético",
      "Solo hay trabajo útil externo",
    ],
    opcionesFlujo: [
      "Energía química → movimiento pequeño + calor",
      "Calor externo → cuerpo",
      "Energía potencial → altura",
    ],
    opcionesEnergia: ["Disipación/calor", "Trabajo vertical", "Crioterapia"],
    opcionesEcuacion: ["ΔU ≈ E", "W = m·g·h", "Q = m·c·ΔT"],
    correctas: [0, 0, 0, 0],
    datos: [{ key: "E", label: "Energía metabólica estimada (kJ)", default: 25 }],
    calcular: (d) => d.E,
    unidad: "kJ transformados",
    interp: ["temblor", "calor", "energía", "temperatura"],
    decision: ["abrigo", "calentar", "vigilar", "temperatura", "seguridad", "hipotermia"],
  },
  {
    id: "bano",
    nombre: "Baño terapéutico",
    enunciado: "El agua de un baño terapéutico baja de 38 °C a 35 °C.",
    sistemaKeywords: ["agua", "baño"],
    tipoEnergia: "calor",
    ecuacion: "Q = m·c·ΔT",
    opcionesQuePasa: ["Pierde calor", "Gana altura", "Hace trabajo"],
    opcionesFlujo: ["Sale energía", "Entra energía", "No hay flujo"],
    opcionesEnergia: ["Calor", "Trabajo", "Eficiencia"],
    opcionesEcuacion: ["Q = m·c·ΔT", "W = F·d", "η = W/E"],
    correctas: [0, 0, 0, 0],
    datos: [
      { key: "m", label: "Masa de agua (kg)", default: 10 },
      { key: "c", label: "Calor específico (J/kg°C)", default: 4186 },
      { key: "dT", label: "ΔT (°C)", default: -3 },
    ],
    calcular: (d) => d.m * d.c * d.dT,
    unidad: "J",
    interp: ["agua", "pierde", "calor", "cuerpo"],
    decision: ["temperatura", "tiempo", "seguridad", "vigilar", "retirar", "comodidad"],
  },
  {
    id: "escalon",
    nombre: "Subida de escalón",
    enunciado: "Un paciente de 70 kg sube un escalón de 0.20 m.",
    sistemaKeywords: ["cuerpo", "paciente"],
    tipoEnergia: "trabajo",
    ecuacion: "W = m·g·h",
    opcionesQuePasa: ["Aumenta altura", "Aumenta temperatura", "No hay cambio"],
    opcionesFlujo: ["Energía mecánica", "Solo calor", "No fluye energía"],
    opcionesEnergia: ["Calor", "Trabajo", "Eficiencia"],
    opcionesEcuacion: ["Q = m·c·ΔT", "W = m·g·h", "η = W/E"],
    correctas: [0, 0, 1, 1],
    datos: [
      { key: "m", label: "Masa (kg)", default: 70 },
      { key: "g", label: "Gravedad (m/s²)", default: 9.8 },
      { key: "h", label: "Altura (m)", default: 0.2 },
    ],
    calcular: (d) => d.m * d.g * d.h,
    unidad: "J",
    interp: ["trabajo", "altura", "energía", "cuerpo"],
    decision: ["altura", "apoyo", "equilibrio", "fatiga", "dolor", "progresión"],
  },
  {
    id: "descenso_escalon",
    nombre: "Descenso controlado de escalón",
    enunciado:
      "El paciente baja lentamente de un escalón durante un ejercicio de control motor.",
    sistemaKeywords: ["cuerpo", "paciente"],
    tipoEnergia: "energía potencial que disminuye",
    ecuacion: "ΔEp = m·g·h",
    opcionesQuePasa: [
      "Disminuye energía potencial y se controla el movimiento",
      "Aumenta la temperatura del agua",
      "No hay gasto energético",
    ],
    opcionesFlujo: [
      "Energía potencial → control muscular + calor",
      "Calor externo → cuerpo",
      "No hay transformación",
    ],
    opcionesEnergia: ["Trabajo de control", "Calor por compresa", "Reposo"],
    opcionesEcuacion: ["ΔEp = m·g·h", "Q = m·c·ΔT", "η = W/E"],
    correctas: [0, 0, 0, 0],
    datos: [
      { key: "m", label: "Masa corporal (kg)", default: 70 },
      { key: "g", label: "Gravedad (m/s²)", default: 9.8 },
      { key: "h", label: "Altura descendida (m)", default: 0.2 },
    ],
    calcular: (d) => d.m * d.g * d.h,
    unidad: "J controlados/disipados",
    interp: ["energía", "potencial", "control", "calor"],
    decision: ["apoyo", "velocidad", "rodilla", "equilibrio", "dolor", "seguridad"],
  },
  {
    id: "isometrico",
    nombre: "Contracción isométrica",
    enunciado: "Un paciente sostiene una pesa sin movimiento visible. Consume 15 kJ.",
    sistemaKeywords: ["músculo", "paciente"],
    tipoEnergia: "disipación",
    ecuacion: "W ≈ 0",
    opcionesQuePasa: ["No pasa nada", "Hay gasto sin movimiento", "Solo sube altura"],
    opcionesFlujo: ["Calor interno", "Energía potencial", "No hay energía"],
    opcionesEnergia: ["Disipación", "Trabajo vertical", "Eficiencia"],
    opcionesEcuacion: ["W ≈ 0", "W = m·g·h", "Q = m·c·ΔT"],
    correctas: [1, 0, 0, 0],
    datos: [{ key: "E", label: "Energía usada (kJ)", default: 15 }],
    calcular: (d) => d.E,
    unidad: "kJ disipados",
    interp: ["energía", "calor", "fatiga", "músculo"],
    decision: ["tiempo", "descanso", "fatiga", "dolor", "intensidad", "seguridad"],
  },
  {
    id: "pared",
    nombre: "Empujar una pared",
    enunciado: "El paciente empuja una pared con fuerza, pero la pared no se mueve.",
    sistemaKeywords: ["pared", "paciente"],
    tipoEnergia: "trabajo nulo",
    ecuacion: "W = F·d",
    opcionesQuePasa: [
      "No hay desplazamiento",
      "La pared se eleva",
      "Cambia temperatura del agua",
    ],
    opcionesFlujo: ["Gasto interno", "Trabajo externo alto", "Solo eficiencia"],
    opcionesEnergia: ["Trabajo nulo", "Calor por temperatura", "Trabajo vertical"],
    opcionesEcuacion: ["W = F·d", "Q = m·c·ΔT", "η = W/E"],
    correctas: [0, 0, 0, 0],
    datos: [
      { key: "F", label: "Fuerza (N)", default: 100 },
      { key: "d", label: "Desplazamiento (m)", default: 0 },
    ],
    calcular: (d) => d.F * d.d,
    unidad: "J",
    interp: ["trabajo", "fuerza", "desplazamiento", "cero"],
    decision: ["activación", "fatiga", "dolor", "tiempo", "intensidad", "seguridad"],
  },
  {
    id: "respiracion",
    nombre: "Respiración profunda",
    enunciado: "El paciente realiza respiración profunda controlada.",
    sistemaKeywords: ["respiratorio", "tórax", "pulmones"],
    tipoEnergia: "trabajo interno",
    ecuacion: "W = P·ΔV",
    opcionesQuePasa: ["Trabajo interno", "No ocurre trabajo", "Sube el centro de masa"],
    opcionesFlujo: ["Movimiento interno", "Calor de compresa", "Energía potencial"],
    opcionesEnergia: ["Trabajo interno", "Calor", "Eficiencia"],
    opcionesEcuacion: ["W = P·ΔV", "W = m·g·h", "Q = m·c·ΔT"],
    correctas: [0, 0, 0, 0],
    datos: [
      { key: "P", label: "Presión relativa (Pa)", default: 150 },
      { key: "dV", label: "Cambio de volumen (m³)", default: 0.001 },
    ],
    calcular: (d) => d.P * d.dV,
    unidad: "J",
    interp: ["trabajo", "respiración", "presión", "volumen"],
    decision: ["respiración", "fatiga", "pausa", "síntomas", "control", "intensidad"],
  },
  {
    id: "pistola",
    nombre: "Pistola de percusión muscular",
    enunciado:
      "Un paciente recibe terapia con una pistola de masaje que aplica impactos repetitivos sobre el músculo.",
    sistemaKeywords: ["músculo", "paciente"],
    tipoEnergia: "energía mecánica a calor",
    ecuacion: "E = P·t",
    opcionesQuePasa: [
      "La energía mecánica se transforma parcialmente en calor",
      "No hay transferencia de energía",
      "Solo hay reposo",
    ],
    opcionesFlujo: ["Dispositivo → músculo", "Músculo → hielo", "No fluye energía"],
    opcionesEnergia: ["Energía mecánica", "Trabajo vertical", "Eficiencia de marcha"],
    opcionesEcuacion: ["E = P·t", "W = m·g·h", "η = W/E"],
    correctas: [0, 0, 0, 0],
    datos: [
      { key: "P", label: "Potencia aproximada (W)", default: 20 },
      { key: "t", label: "Tiempo de aplicación (s)", default: 60 },
    ],
    calcular: (d) => d.P * d.t,
    unidad: "J",
    interp: ["energía", "mecánica", "calor", "músculo"],
    decision: ["intensidad", "tiempo", "dolor", "zona", "seguridad", "tolerancia"],
  },
  {
    id: "estiramiento_pasivo",
    nombre: "Estiramiento pasivo asistido",
    enunciado:
      "El fisioterapeuta moviliza la pierna del paciente sin que este haga esfuerzo activo.",
    sistemaKeywords: ["pierna", "tejido", "paciente"],
    tipoEnergia: "trabajo externo",
    ecuacion: "W = F·d",
    opcionesQuePasa: [
      "El terapeuta realiza trabajo sobre el segmento",
      "El paciente no recibe energía",
      "Solo hay calor externo",
    ],
    opcionesFlujo: [
      "Terapeuta → segmento corporal",
      "Tejido → ambiente frío",
      "No hay transformación",
    ],
    opcionesEnergia: ["Trabajo externo", "Crioterapia", "Eficiencia"],
    opcionesEcuacion: ["W = F·d", "Q = m·c·ΔT", "η = W/E"],
    correctas: [0, 0, 0, 0],
    datos: [
      { key: "F", label: "Fuerza aplicada (N)", default: 40 },
      { key: "d", label: "Desplazamiento (m)", default: 0.25 },
    ],
    calcular: (d) => d.F * d.d,
    unidad: "J",
    interp: ["trabajo", "fuerza", "desplazamiento", "tejido"],
    decision: ["dolor", "rango", "progresión", "seguridad", "control", "tolerancia"],
  },
  {
    id: "bicicleta_resistencia",
    nombre: "Bicicleta con resistencia alta",
    enunciado:
      "El paciente pedalea en bicicleta estática con alta resistencia y genera fatiga rápidamente.",
    sistemaKeywords: ["cuerpo", "paciente"],
    tipoEnergia: "eficiencia",
    ecuacion: "η = W/E",
    opcionesQuePasa: [
      "Aumenta el trabajo mecánico y el calor",
      "No hay gasto energético",
      "Solo hay reposo",
    ],
    opcionesFlujo: [
      "Energía metabólica → trabajo + calor",
      "Calor externo → bicicleta",
      "No hay flujo",
    ],
    opcionesEnergia: ["Eficiencia", "Crioterapia", "Trabajo respiratorio"],
    opcionesEcuacion: ["η = W/E", "Q = m·c·ΔT", "W = P·ΔV"],
    correctas: [0, 0, 0, 0],
    datos: [
      { key: "W", label: "Trabajo útil (kJ)", default: 50 },
      { key: "E", label: "Energía total (kJ)", default: 180 },
    ],
    calcular: (d) => (d.W / d.E) * 100,
    unidad: "%",
    interp: ["eficiencia", "trabajo", "energía", "fatiga"],
    decision: ["resistencia", "fatiga", "descanso", "intensidad", "tiempo", "progresión"],
  },
  {
    id: "electroestimulacion",
    nombre: "Electroestimulación muscular",
    enunciado:
      "Un equipo envía impulsos eléctricos que generan contracción muscular involuntaria.",
    sistemaKeywords: ["músculo", "paciente"],
    tipoEnergia: "energía eléctrica a contracción",
    ecuacion: "E = P·t",
    opcionesQuePasa: [
      "Energía eléctrica entra al músculo y genera contracción",
      "No hay energía externa",
      "Solo hay altura",
    ],
    opcionesFlujo: ["Equipo → músculo", "Músculo → hielo", "No fluye energía"],
    opcionesEnergia: ["Energía eléctrica", "Trabajo vertical", "Baño terapéutico"],
    opcionesEcuacion: ["E = P·t", "W = m·g·h", "Q = m·c·ΔT"],
    correctas: [0, 0, 0, 0],
    datos: [
      { key: "P", label: "Potencia estimada (W)", default: 5 },
      { key: "t", label: "Tiempo (s)", default: 120 },
    ],
    calcular: (d) => d.P * d.t,
    unidad: "J",
    interp: ["energía", "eléctrica", "contracción", "calor"],
    decision: ["intensidad", "piel", "dolor", "contraindicación", "seguridad", "respuesta"],
  },
{
  id: "escalador",
  nombre: "Escalada en muro vertical",
  enunciado: "Un escalador asciende por un muro vertical durante varios minutos. A medida que sube, utiliza principalmente brazos y piernas para elevar su cuerpo contra la gravedad. Con el tiempo, presenta fatiga muscular en antebrazos y aumento de la respiración.",
  sistemaKeywords: ["cuerpo", "escalador", "persona"],
  tipoEnergia: "trabajo",
  ecuacion: "W = m·g·h",
  opcionesQuePasa: [
    "El cuerpo realiza trabajo contra la gravedad y se fatiga",
    "No hay gasto energético",
    "Solo hay aumento de temperatura externa"
  ],
  opcionesFlujo: [
    "Energía química → trabajo mecánico + calor",
    "Calor externo → cuerpo",
    "No hay flujo de energía"
  ],
  opcionesEnergia: [
    "Trabajo mecánico",
    "Crioterapia",
    "Reposo"
  ],
  opcionesEcuacion: [
    "W = m·g·h",
    "Q = m·c·ΔT",
    "η = W/E"
  ],
  correctas: [0, 0, 0, 0],
  datos: [
    { key: "m", label: "Masa del escalador (kg)", default: 70 },
    { key: "g", label: "Gravedad (m/s²)", default: 9.8 },
    { key: "h", label: "Altura alcanzada (m)", default: 5 }
  ],
  calcular: (d) => d.m * d.g * d.h,
  unidad: "J",
  interp: ["trabajo", "altura", "energía", "fatiga"],
  decision: ["fatiga", "pausa", "técnica", "brazos", "piernas", "seguridad"]
},

{
  id: "escalador_vertical",
  nombre: "Escalada en muro vertical",
  enunciado: "Un escalador asciende por un muro vertical durante varios minutos. A medida que sube, utiliza principalmente brazos y piernas para elevar su cuerpo contra la gravedad. Con el tiempo, presenta fatiga muscular en antebrazos y aumento de la respiración.",
  sistemaKeywords: ["cuerpo", "escalador", "persona"],
  tipoEnergia: "trabajo mecánico",
  ecuacion: "W = m·g·h",
  opcionesQuePasa: [
    "El cuerpo realiza trabajo contra la gravedad y se genera fatiga",
    "No hay gasto energético significativo",
    "Solo hay aumento de temperatura externa sin trabajo mecánico"
  ],
  opcionesFlujo: [
    "Energía química → trabajo mecánico + calor",
    "Calor externo → cuerpo",
    "No hay flujo de energía"
  ],
  opcionesEnergia: [
    "Trabajo mecánico contra la gravedad",
    "Crioterapia",
    "Reposo"
  ],
  opcionesEcuacion: [
    "W = m·g·h",
    "Q = m·c·ΔT",
    "η = W/E"
  ],
  correctas: [0, 0, 0, 0],
  datos: [
    { key: "m", label: "Masa del escalador (kg)", default: 70 },
    { key: "g", label: "Gravedad (m/s²)", default: 9.8 },
    { key: "h", label: "Altura alcanzada (m)", default: 5 }
  ],
  calcular: (d) => d.m * d.g * d.h,
  unidad: "J",
  interp: ["trabajo", "energía", "altura", "fatiga"],
  decision: ["fatiga", "pausas", "técnica", "brazos", "piernas", "seguridad"]
}



];

function evaluarTexto(texto, palabras, minimo = 45) {
  const t = texto.toLowerCase();
  const encontradas = palabras.filter((p) => t.includes(p));
  return {
    aprobada: encontradas.length >= 2 && texto.length >= minimo,
    encontradas,
  };
}

function Progress({ pantalla }) {
  const pasos = ["Caso", "Comprender", "Modelar", "Calcular", "Interpretar", "Decidir", "Reflexión"];
  return (
    <div className="progress">
      {pasos.map((p, i) => (
        <div key={p} className={`step ${i <= pantalla ? "active" : ""}`}>
          <span>{i + 1}</span>
          <small>{p}</small>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [nombreEstudiante, setNombreEstudiante] = useState("");
  const [codigoEstudiante] = useState(generarCodigoEstudiante());
  const [sesionIniciada, setSesionIniciada] = useState(false);
  const [enviando, setEnviando] = useState(false);

  const [pantalla, setPantalla] = useState(0);
  const [caso, setCaso] = useState(null);
  const [sistema, setSistema] = useState("");
  const [quePasa, setQuePasa] = useState(null);
  const [flujo, setFlujo] = useState(null);
  const [tipoEnergia, setTipoEnergia] = useState(null);
  const [ecuacion, setEcuacion] = useState(null);
  const [datos, setDatos] = useState({});
  const [resultado, setResultado] = useState(null);
  const [interpretacion, setInterpretacion] = useState("");
  const [decision, setDecision] = useState("");
  const [reflexion, setReflexion] = useState("");
  const [feedback, setFeedback] = useState("");
  const [evalInterpretacion, setEvalInterpretacion] = useState(null);
  const [evalDecision, setEvalDecision] = useState(null);
  const [intentosComprender, setIntentosComprender] = useState(0);
  const [intentosModelar, setIntentosModelar] = useState(0);
  const [registroEnviado, setRegistroEnviado] = useState(false);

  const volverMenu = () => {
    setPantalla(0);
    setCaso(null);
    setFeedback("");
  };

  const iniciarCaso = (c) => {
    setCaso(c);
    setSistema("");
    setQuePasa(null);
    setFlujo(null);
    setTipoEnergia(null);
    setEcuacion(null);
    setResultado(null);
    setInterpretacion("");
    setDecision("");
    setReflexion("");
    setFeedback("");
    setEvalInterpretacion(null);
    setEvalDecision(null);
    setIntentosComprender(0);
    setIntentosModelar(0);
    setRegistroEnviado(false);

    const valores = {};
    c.datos.forEach((d) => {
      valores[d.key] = d.default;
    });

    setDatos(valores);
    setPantalla(1);
  };

  const revisarComprender = () => {
    setIntentosComprender((prev) => prev + 1);

    const sistemaOk = caso.sistemaKeywords.some((k) =>
      sistema.toLowerCase().includes(k)
    );
    const queOk = quePasa === caso.correctas[0];
    const flujoOk = flujo === caso.correctas[1];

    if (sistemaOk && queOk && flujoOk) {
      setFeedback("");
      setPantalla(2);
    } else {
      setFeedback(
        "Revisa: debes identificar el sistema, qué ocurre y cómo fluye la energía antes de modelar."
      );
    }
  };

  const revisarModelar = () => {
    setIntentosModelar((prev) => prev + 1);

    const energiaOk = tipoEnergia === caso.correctas[2];
    const ecuacionOk = ecuacion === caso.correctas[3];

    if (energiaOk && ecuacionOk) {
      setFeedback("");
      setPantalla(3);
    } else {
      setFeedback(
        `Revisa el modelo: para este caso el tipo de energía esperado es "${caso.tipoEnergia}" y la ecuación es ${caso.ecuacion}.`
      );
    }
  };

  const calcular = () => {
    setResultado(caso.calcular(datos));
    setPantalla(4);
  };

  const revisarInterpretacion = () => {
    const ev = evaluarTexto(interpretacion, caso.interp, 50);
    setEvalInterpretacion(ev);
    if (ev.aprobada) setPantalla(5);
  };

  const revisarDecision = () => {
    const ev = evaluarTexto(decision, caso.decision, 45);
    setEvalDecision(ev);
    if (ev.aprobada) setPantalla(6);
  };

  const enviarRegistro = async () => {
    if (!caso || resultado === null) return;

    setEnviando(true);

    const registro = {
      nombre: nombreEstudiante,
      codigo: codigoEstudiante,
      caso: caso.nombre,
      intentos_comprender: intentosComprender,
      intentos_modelar: intentosModelar,
      resultado: Number(resultado).toFixed(2),
      unidad: caso.unidad,
      interpretacion,
      decision,
      reflexion,
    };

    try {
      await enviarRegistroGoogleSheets(registro);
      setRegistroEnviado(true);
      alert("Registro enviado correctamente.");
    } catch (error) {
      alert("Hubo un problema enviando el registro.");
    }

    setEnviando(false);
  };

  return (
    <div className="app">
      <div className="hero">
        <h1>Simulador de Termodinámica en Fisioterapia</h1>
        <p>Comprender → Modelar → Calcular → Interpretar → Decidir</p>
      </div>

      {!sesionIniciada && (
        <div className="card">
          <h2>Inicio de sesión de estudio</h2>

          <p>
            Esta herramienta registrará tu nombre, código, casos revisados,
            intentos y respuestas para seguimiento académico del curso.
          </p>

          <label className="inputGroup">
            Nombre completo
            <input
              value={nombreEstudiante}
              onChange={(e) => setNombreEstudiante(e.target.value)}
              placeholder="Escribe tu nombre completo"
            />
          </label>

          <div className="result">Código: {codigoEstudiante}</div>

          <button
            className="primary"
            disabled={nombreEstudiante.trim().length < 3}
            onClick={() => setSesionIniciada(true)}
          >
            Iniciar actividad
          </button>
        </div>
      )}

      {sesionIniciada && (
        <>
          <Progress pantalla={pantalla} />

          <div className="card">
            {pantalla > 0 && (
              <button className="secondary" onClick={volverMenu}>
                ← Volver al menú inicial
              </button>
            )}

            {pantalla === 0 && (
              <>
                <h2>Selecciona un caso</h2>
                <div className="grid">
                  {casos.map((c) => (
                    <button
                      className="caseCard"
                      key={c.id}
                      onClick={() => iniciarCaso(c)}
                    >
                      <strong>{c.nombre}</strong>
                      <span>{c.enunciado}</span>
                    </button>
                  ))}
                </div>
              </>
            )}

            {pantalla === 1 && caso && (
              <>
                <h2>Comprender</h2>
                <div className="caseBox">{caso.enunciado}</div>

                <label className="inputGroup">
                  ¿Cuál es el sistema?
                  <input
                    value={sistema}
                    onChange={(e) => setSistema(e.target.value)}
                    placeholder="Ejemplo: cuerpo, músculo, compresa..."
                  />
                </label>

                <h3>¿Qué está pasando?</h3>
                <div className="options">
                  {caso.opcionesQuePasa.map((op, i) => (
                    <button
                      key={i}
                      onClick={() => setQuePasa(i)}
                      className={quePasa === i ? "selected" : ""}
                    >
                      {op}
                    </button>
                  ))}
                </div>

                <h3>¿Cómo fluye la energía?</h3>
                <div className="options">
                  {caso.opcionesFlujo.map((op, i) => (
                    <button
                      key={i}
                      onClick={() => setFlujo(i)}
                      className={flujo === i ? "selected" : ""}
                    >
                      {op}
                    </button>
                  ))}
                </div>

                {feedback && <div className="feedback warning">{feedback}</div>}

                <button className="primary" onClick={revisarComprender}>
                  Revisar comprensión
                </button>
              </>
            )}

            {pantalla === 2 && caso && (
              <>
                <h2>Modelar</h2>

                <h3>Tipo de energía</h3>
                <div className="options">
                  {caso.opcionesEnergia.map((op, i) => (
                    <button
                      key={i}
                      onClick={() => setTipoEnergia(i)}
                      className={tipoEnergia === i ? "selected" : ""}
                    >
                      {op}
                    </button>
                  ))}
                </div>

                <h3>Ecuación a utilizar</h3>
                <div className="options">
                  {caso.opcionesEcuacion.map((op, i) => (
                    <button
                      key={i}
                      onClick={() => setEcuacion(i)}
                      className={ecuacion === i ? "selected" : ""}
                    >
                      {op}
                    </button>
                  ))}
                </div>

                {feedback && <div className="feedback warning">{feedback}</div>}

                <button className="primary" onClick={revisarModelar}>
                  Revisar modelo
                </button>
              </>
            )}

            {pantalla === 3 && caso && (
              <>
                <h2>Calcular</h2>
                <div className="equation">{caso.ecuacion}</div>

                {caso.datos.map((d) => (
                  <label className="inputGroup" key={d.key}>
                    {d.label}
                    <input
                      type="number"
                      value={datos[d.key]}
                      onChange={(e) =>
                        setDatos({ ...datos, [d.key]: Number(e.target.value) })
                      }
                    />
                  </label>
                ))}

                <button className="primary" onClick={calcular}>
                  Reemplazar y calcular
                </button>
              </>
            )}

            {pantalla === 4 && caso && (
              <>
                <h2>Interpretar</h2>
                <div className="result">
                  {Number(resultado).toFixed(2)} {caso.unidad}
                </div>

                <textarea
                  value={interpretacion}
                  onChange={(e) => setInterpretacion(e.target.value)}
                  placeholder="Explica el significado físico y clínico del resultado."
                />

                {evalInterpretacion && !evalInterpretacion.aprobada && (
                  <div className="feedback error">
                    Interpretación incompleta. Incluye ideas como:{" "}
                    {caso.interp.join(", ")}.
                  </div>
                )}

                <button className="primary" onClick={revisarInterpretacion}>
                  Revisar interpretación
                </button>
              </>
            )}

            {pantalla === 5 && caso && (
              <>
                <h2>Decisión profesional</h2>
                <textarea
                  value={decision}
                  onChange={(e) => setDecision(e.target.value)}
                  placeholder="¿Qué acción tomarías como fisioterapeuta y por qué?"
                />

                {evalDecision && !evalDecision.aprobada && (
                  <div className="feedback error">
                    La decisión necesita una acción concreta y una justificación
                    clínica. Ideas útiles: {caso.decision.join(", ")}.
                  </div>
                )}

                <button className="primary" onClick={revisarDecision}>
                  Revisar decisión clínica
                </button>
              </>
            )}

            {pantalla === 6 && caso && (
              <>
                <h2>Reflexión final</h2>
                <textarea
                  value={reflexion}
                  onChange={(e) => setReflexion(e.target.value)}
                  placeholder="¿Qué cambió en tu forma de analizar el caso?"
                />

                <button
                  className="primary"
                  disabled={enviando || reflexion.trim().length < 10 || registroEnviado}
                  onClick={enviarRegistro}
                >
                  {registroEnviado
                    ? "Registro enviado"
                    : enviando
                    ? "Enviando..."
                    : "Enviar registro al docente"}
                </button>

                <button className="secondary" onClick={volverMenu}>
                  Volver al menú inicial
                </button>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}