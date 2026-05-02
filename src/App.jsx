import { useState } from "react";
import "./App.css";

const casos = [
  {
    id: "compresa",
    nombre: "Compresa caliente",
    enunciado: "Se aplica una compresa caliente sobre la rodilla. La compresa pasa de 60 °C a 45 °C.",
    sistemaKeywords: ["compresa"],
    correctaQuePasa: "pierde calor",
    correctaFlujo: "sale energía",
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
      { key: "dT", label: "ΔT (°C)", default: -15 }
    ],
    calcular: (d) => d.m * d.c * d.dT,
    unidad: "J",
    interp: ["pierde", "calor", "energía", "rodilla"],
    decision: ["temperatura", "tiempo", "dolor", "seguridad", "retirar", "vigilar"]
  },
  {
    id: "crioterapia",
    nombre: "Crioterapia",
    enunciado: "Un paquete frío sobre un tobillo inflamado pasa de 5 °C a 18 °C.",
    sistemaKeywords: ["paquete", "frío"],
    correctaQuePasa: "gana calor",
    correctaFlujo: "entra energía",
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
      { key: "dT", label: "ΔT (°C)", default: 13 }
    ],
    calcular: (d) => d.m * d.c * d.dT,
    unidad: "J",
    interp: ["gana", "calor", "tobillo", "temperatura"],
    decision: ["tiempo", "piel", "dolor", "inflamación", "retirar", "vigilar"]
  },
  {
    id: "bicicleta",
    nombre: "Bicicleta estática",
    enunciado: "El cuerpo dispone de 120 kJ de energía metabólica y 30 kJ se convierten en trabajo útil.",
    sistemaKeywords: ["cuerpo", "paciente"],
    correctaQuePasa: "transforma energía",
    correctaFlujo: "trabajo y calor",
    tipoEnergia: "eficiencia",
    ecuacion: "η = W/E",
    opcionesQuePasa: ["Se transforma energía", "No hay energía", "Solo hay calor"],
    opcionesFlujo: ["Solo trabajo", "Trabajo y calor", "Solo calor"],
    opcionesEnergia: ["Calor", "Eficiencia", "Trabajo vertical"],
    opcionesEcuacion: ["Q = m·c·ΔT", "η = W/E", "W = m·g·h"],
    correctas: [0, 1, 1, 1],
    datos: [
      { key: "W", label: "Trabajo útil (kJ)", default: 30 },
      { key: "E", label: "Energía total (kJ)", default: 120 }
    ],
    calcular: (d) => (d.W / d.E) * 100,
    unidad: "%",
    interp: ["eficiencia", "trabajo", "energía", "calor"],
    decision: ["fatiga", "intensidad", "descanso", "tiempo", "progresión", "carga"]
  },
  {
    id: "bano",
    nombre: "Baño terapéutico",
    enunciado: "El agua de un baño terapéutico baja de 38 °C a 35 °C.",
    sistemaKeywords: ["agua", "baño"],
    correctaQuePasa: "pierde calor",
    correctaFlujo: "sale energía",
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
      { key: "dT", label: "ΔT (°C)", default: -3 }
    ],
    calcular: (d) => d.m * d.c * d.dT,
    unidad: "J",
    interp: ["agua", "pierde", "calor", "cuerpo"],
    decision: ["temperatura", "tiempo", "seguridad", "vigilar", "retirar", "comodidad"]
  },
  {
    id: "escalon",
    nombre: "Subida de escalón",
    enunciado: "Un paciente de 70 kg sube un escalón de 0.20 m.",
    sistemaKeywords: ["cuerpo", "paciente"],
    correctaQuePasa: "aumenta altura",
    correctaFlujo: "energía mecánica",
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
      { key: "h", label: "Altura (m)", default: 0.2 }
    ],
    calcular: (d) => d.m * d.g * d.h,
    unidad: "J",
    interp: ["trabajo", "altura", "energía", "cuerpo"],
    decision: ["altura", "apoyo", "equilibrio", "fatiga", "dolor", "progresión"]
  },
  {
    id: "isometrico",
    nombre: "Contracción isométrica",
    enunciado: "Un paciente sostiene una pesa sin movimiento visible. Consume 15 kJ.",
    sistemaKeywords: ["músculo", "paciente"],
    correctaQuePasa: "gasto sin movimiento",
    correctaFlujo: "calor interno",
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
    decision: ["tiempo", "descanso", "fatiga", "dolor", "intensidad", "seguridad"]
  },
  {
    id: "pared",
    nombre: "Empujar una pared",
    enunciado: "El paciente empuja una pared con fuerza, pero la pared no se mueve.",
    sistemaKeywords: ["pared", "paciente"],
    correctaQuePasa: "no hay desplazamiento",
    correctaFlujo: "gasto interno",
    tipoEnergia: "trabajo nulo",
    ecuacion: "W = F·d",
    opcionesQuePasa: ["No hay desplazamiento", "La pared se eleva", "Cambia temperatura del agua"],
    opcionesFlujo: ["Gasto interno", "Trabajo externo alto", "Solo eficiencia"],
    opcionesEnergia: ["Trabajo nulo", "Calor por temperatura", "Trabajo vertical"],
    opcionesEcuacion: ["W = F·d", "Q = m·c·ΔT", "η = W/E"],
    correctas: [0, 0, 0, 0],
    datos: [
      { key: "F", label: "Fuerza (N)", default: 100 },
      { key: "d", label: "Desplazamiento (m)", default: 0 }
    ],
    calcular: (d) => d.F * d.d,
    unidad: "J",
    interp: ["trabajo", "fuerza", "desplazamiento", "cero"],
    decision: ["activación", "fatiga", "dolor", "tiempo", "intensidad", "seguridad"]
  },
  {
    id: "respiracion",
    nombre: "Respiración profunda",
    enunciado: "El paciente realiza respiración profunda controlada.",
    sistemaKeywords: ["respiratorio", "tórax", "pulmones"],
    correctaQuePasa: "trabajo interno",
    correctaFlujo: "movimiento interno",
    tipoEnergia: "trabajo interno",
    ecuacion: "W = P·ΔV",
    opcionesQuePasa: ["Trabajo interno", "No ocurre trabajo", "Sube el centro de masa"],
    opcionesFlujo: ["Movimiento interno", "Calor de compresa", "Energía potencial"],
    opcionesEnergia: ["Trabajo interno", "Calor", "Eficiencia"],
    opcionesEcuacion: ["W = P·ΔV", "W = m·g·h", "Q = m·c·ΔT"],
    correctas: [0, 0, 0, 0],
    datos: [
      { key: "P", label: "Presión relativa (Pa)", default: 150 },
      { key: "dV", label: "Cambio de volumen (m³)", default: 0.001 }
    ],
    calcular: (d) => d.P * d.dV,
    unidad: "J",
    interp: ["trabajo", "respiración", "presión", "volumen"],
    decision: ["respiración", "fatiga", "pausa", "síntomas", "control", "intensidad"]
  }
];

function evaluarTexto(texto, palabras, minimo = 45) {
  const t = texto.toLowerCase();
  const encontradas = palabras.filter((p) => t.includes(p));
  return {
    aprobada: encontradas.length >= 2 && texto.length >= minimo,
    encontradas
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
    const valores = {};
    c.datos.forEach((d) => (valores[d.key] = d.default));
    setDatos(valores);
    setPantalla(1);
  };

  const revisarComprender = () => {
    const sistemaOk = caso.sistemaKeywords.some((k) => sistema.toLowerCase().includes(k));
    const queOk = quePasa === caso.correctas[0];
    const flujoOk = flujo === caso.correctas[1];

    if (sistemaOk && queOk && flujoOk) {
      setFeedback("");
      setPantalla(2);
    } else {
      setFeedback("Revisa: debes identificar el sistema, qué ocurre y cómo fluye la energía antes de modelar.");
    }
  };

  const revisarModelar = () => {
    const energiaOk = tipoEnergia === caso.correctas[2];
    const ecuacionOk = ecuacion === caso.correctas[3];

    if (energiaOk && ecuacionOk) {
      setFeedback("");
      setPantalla(3);
    } else {
      setFeedback(`Revisa el modelo: para este caso el tipo de energía esperado es "${caso.tipoEnergia}" y la ecuación es ${caso.ecuacion}.`);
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

  return (
    <div className="app">
      <div className="hero">
        <h1>Simulador de Termodinámica en Fisioterapia</h1>
        <p>Comprender → Modelar → Calcular → Interpretar → Decidir</p>
      </div>

      <Progress pantalla={pantalla} />

      <div className="card">
        {pantalla === 0 && (
          <>
            <h2>Selecciona un caso</h2>
            <div className="grid">
              {casos.map((c) => (
                <button className="caseCard" key={c.id} onClick={() => iniciarCaso(c)}>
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
              <input value={sistema} onChange={(e) => setSistema(e.target.value)} />
            </label>

            <h3>¿Qué está pasando?</h3>
            <div className="options">
              {caso.opcionesQuePasa.map((op, i) => (
                <button key={i} onClick={() => setQuePasa(i)} className={quePasa === i ? "selected" : ""}>{op}</button>
              ))}
            </div>

            <h3>¿Cómo fluye la energía?</h3>
            <div className="options">
              {caso.opcionesFlujo.map((op, i) => (
                <button key={i} onClick={() => setFlujo(i)} className={flujo === i ? "selected" : ""}>{op}</button>
              ))}
            </div>

            {feedback && <div className="feedback warning">{feedback}</div>}

            <button className="primary" onClick={revisarComprender}>Revisar comprensión</button>
          </>
        )}

        {pantalla === 2 && caso && (
          <>
            <h2>Modelar</h2>

            <h3>Tipo de energía</h3>
            <div className="options">
              {caso.opcionesEnergia.map((op, i) => (
                <button key={i} onClick={() => setTipoEnergia(i)} className={tipoEnergia === i ? "selected" : ""}>{op}</button>
              ))}
            </div>

            <h3>Ecuación a utilizar</h3>
            <div className="options">
              {caso.opcionesEcuacion.map((op, i) => (
                <button key={i} onClick={() => setEcuacion(i)} className={ecuacion === i ? "selected" : ""}>{op}</button>
              ))}
            </div>

            {feedback && <div className="feedback warning">{feedback}</div>}

            <button className="primary" onClick={revisarModelar}>Revisar modelo</button>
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
                  onChange={(e) => setDatos({ ...datos, [d.key]: Number(e.target.value) })}
                />
              </label>
            ))}

            <button className="primary" onClick={calcular}>Reemplazar y calcular</button>
          </>
        )}

        {pantalla === 4 && caso && (
          <>
            <h2>Interpretar</h2>
            <div className="result">{Number(resultado).toFixed(2)} {caso.unidad}</div>

            <textarea
              value={interpretacion}
              onChange={(e) => setInterpretacion(e.target.value)}
              placeholder="Explica el significado físico y clínico del resultado."
            />

            {evalInterpretacion && !evalInterpretacion.aprobada && (
              <div className="feedback error">
                Interpretación incompleta. Incluye ideas como: {caso.interp.join(", ")}.
              </div>
            )}

            <button className="primary" onClick={revisarInterpretacion}>Revisar interpretación</button>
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
                La decisión necesita una acción concreta y una justificación clínica. Ideas útiles: {caso.decision.join(", ")}.
              </div>
            )}

            <button className="primary" onClick={revisarDecision}>Revisar decisión clínica</button>
          </>
        )}

        {pantalla === 6 && (
          <>
            <h2>Reflexión final</h2>
            <textarea
              value={reflexion}
              onChange={(e) => setReflexion(e.target.value)}
              placeholder="¿Qué cambió en tu forma de analizar el caso?"
            />

            <button className="primary" onClick={() => setPantalla(0)}>Volver al inicio</button>
          </>
        )}
      </div>
    </div>
  );
}