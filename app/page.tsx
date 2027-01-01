"use client";

import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import "./page.css";

const WHATSAPP_NUMBER = "525531413552";
const whatsappBase = `https://wa.me/${WHATSAPP_NUMBER}`;

const caseTypes = [
  "Transferí a un falso asesor o empresa",
  "Compra o anticipo",
  "Cargo en mi tarjeta",
  "Entraron a mi cuenta",
  "Terreno o casa",
  "Inversión, cripto o broker",
  "Otra cosa",
];

const reviews = [
  {
    name: "Mariana G.",
    role: "Orientación inicial",
    rating: "★★★★★",
    tag: "Atención rápida",
    comment:
      "Me respondieron muy rápido y con muchísimo respeto. Desde el primer mensaje sentí calma y claridad para ordenar lo que me había pasado.",
  },
  {
    name: "Carlos R.",
    role: "Consulta por WhatsApp",
    rating: "★★★★★",
    tag: "Disponibilidad de horarios",
    comment:
      "Se adaptaron a mi horario laboral sin ningún problema. La amabilidad del asesor hizo toda la diferencia cuando más necesitaba orientación.",
  },
  {
    name: "Fernanda L.",
    role: "Revisión de antecedentes",
    rating: "★★★★★",
    tag: "Trato humano",
    comment:
      "Explican cada paso con paciencia, sin tecnicismos difíciles. Se nota el compromiso por escuchar y acompañar de forma cercana.",
  },
  {
    name: "Jorge M.",
    role: "Acompañamiento informativo",
    rating: "★★★★★",
    tag: "Seguimiento constante",
    comment:
      "Excelente disposición para resolver dudas y revisar documentos con orden. Siempre estuvieron accesibles cuando tuve preguntas.",
  },
];

export default function Home() {
  const [currentYear, setCurrentYear] = useState("2026");

  const [selectedCase, setSelectedCase] = useState("");
  const [name, setName] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [when, setWhen] = useState("");
  const [details, setDetails] = useState("");

  useEffect(() => {
    setCurrentYear(String(new Date().getFullYear()));
  }, []);

  const sendCase = () => {
    const message = [
      "Hola, quiero que revisen mi caso.",
      "",
      `Nombre: ${name || "No especificado"}`,
      `¿Qué pasó?: ${selectedCase || "No especificado"}`,
      `Medio de pago: ${paymentMethod || "No especificado"}`,
      `¿Cuándo ocurrió?: ${when || "No especificado"}`,
      `Detalles: ${details || "No especificados"}`,
    ].join("\n");

    window.open(
      `${whatsappBase}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <main className="home-page" id="inicio">
      <Navbar />

      {/* HERO */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <span className="eyebrow">
              ORIENTACIÓN Y ANÁLISIS FINANCIERO
            </span>

            <h1>
              Tu capital merece
              <span> una segunda oportunidad.</span>
            </h1>

            <p className="hero-description">
              Si perdiste dinero en una inversión o sospechas que fuiste
              víctima de un fraude financiero, podemos analizar tu situación
              y orientarte sobre las alternativas disponibles.
            </p>

            <div className="hero-actions">
              <a href="#evaluacion" className="primary-button">
                Evaluar mi caso
                <span>→</span>
              </a>

              <a href="#recuperacion" className="secondary-button">
                Conocer nuestros servicios
              </a>
            </div>

            <div className="hero-note">
              <span className="note-check">✓</span>
              Cada situación se analiza de manera individual.
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow" />

            <div className="floating-label label-top">
              <span className="label-dot" />
              Análisis especializado
            </div>

            <div className="coin coin-back">
              <span>₿</span>
            </div>

            <div className="coin coin-middle">
              <span>$</span>
            </div>

            <div className="coin coin-front">
              <span>$</span>
            </div>

            <div className="financial-bars">
              <div className="bar bar-one" />
              <div className="bar bar-two" />
              <div className="bar bar-three" />
              <div className="bar bar-four" />
              <div className="bar bar-five" />
            </div>

            <svg
              className="growth-line"
              viewBox="0 0 400 230"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M12 190 C75 180 90 130 145 145 S220 105 260 92 S330 50 380 16"
                stroke="#7CAED4"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M345 17 L380 16 L375 51"
                stroke="#7CAED4"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="protection-card">
              <div className="shield-icon">
                <svg viewBox="0 0 64 64" fill="none">
                  <path
                    d="M32 5L53 13V29C53 43 44 54 32 59C20 54 11 43 11 29V13L32 5Z"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M22 31L29 38L43 23"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span>Protección y análisis</span>
            </div>

            <div className="people-card">
              <div className="people-illustration">
                <span className="person person-one" />
                <span className="person person-two" />
                <span className="person person-three" />
              </div>

              <div className="people-text">
                <strong>Acompañamiento</strong>
                <span>Orientación durante tu proceso</span>
              </div>
            </div>

            <div className="floating-label label-bottom">
              <span className="gold-dot" />
              Evaluación individual
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <span>ANÁLISIS DE CASOS</span>
          <span className="bottom-separator" />
          <span>ORIENTACIÓN FINANCIERA</span>
          <span className="bottom-separator" />
          <span>ACOMPAÑAMIENTO</span>
        </div>
      </section>

      {/* FORMULARIO */}
      <section className="evaluation-section" id="evaluacion">
        <div className="evaluation-container">
          <div className="evaluation-intro">
            <span className="section-kicker">PRIMER CONTACTO</span>
            <h2>
              Cuéntanos qué pasó.
              <em> Empecemos por entender tu caso.</em>
            </h2>
            <p>
              Selecciona lo que ocurrió y comparte algunos datos. La
              información se preparará en un mensaje para que puedas
              enviárnosla directamente por WhatsApp.
            </p>
          </div>

          <div className="evaluation-layout">
            <div className="evaluation-form">
              <div className="form-topline">
                <span>TU SITUACIÓN</span>
                <span>Evaluación inicial</span>
              </div>

              <div className="form-question">
                <div>
                  <h3>¿Qué fue lo que pasó?</h3>
                  <p>
                    Selecciona la opción que más se acerque a tu situación.
                  </p>
                </div>
              </div>

              <div className="case-options">
                {caseTypes.map((type) => (
                  <button
                    className={`case-option ${
                      selectedCase === type ? "selected" : ""
                    }`}
                    type="button"
                    key={type}
                    onClick={() => setSelectedCase(type)}
                  >
                    <span className="option-indicator">
                      {selectedCase === type ? "✓" : "+"}
                    </span>
                    {type}
                  </button>
                ))}
              </div>

              <div className="form-separator" />

              <div className="form-question">
                <div>
                  <h3>Cuéntanos un poco más</h3>
                  <p>Estos datos nos ayudan a entender el contexto.</p>
                </div>
              </div>

              <div className="form-fields">
                <label className="form-field">
                  <span>¿Cómo te llamas?</span>
                  <input
                    type="text"
                    placeholder="Tu nombre"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </label>

                <label className="form-field">
                  <span>¿Cómo realizaste el pago?</span>
                  <select
                    value={paymentMethod}
                    onChange={(event) => setPaymentMethod(event.target.value)}
                  >
                    <option value="">Selecciona una opción</option>
                    <option>Transferencia bancaria</option>
                    <option>Tarjeta de crédito o débito</option>
                    <option>Criptomonedas</option>
                    <option>Depósito en efectivo</option>
                    <option>Otro medio</option>
                    <option>No estoy seguro</option>
                  </select>
                </label>

                <label className="form-field">
                  <span>¿Hace cuánto ocurrió?</span>
                  <select
                    value={when}
                    onChange={(event) => setWhen(event.target.value)}
                  >
                    <option value="">Selecciona un periodo</option>
                    <option>Hace unos días</option>
                    <option>Hace algunas semanas</option>
                    <option>Hace algunos meses</option>
                    <option>Hace más de un año</option>
                    <option>No recuerdo con exactitud</option>
                  </select>
                </label>

                <label className="form-field form-field-full">
                  <span>¿Quieres explicarnos algo más?</span>
                  <textarea
                    placeholder="Describe brevemente lo que ocurrió..."
                    value={details}
                    onChange={(event) => setDetails(event.target.value)}
                    rows={4}
                  />
                </label>
              </div>

              <div className="message-preview">
                <div className="preview-heading">
                  <span className="preview-whatsapp">◉</span>
                  <div>
                    <strong>Tu mensaje</strong>
                    <small>Se abrirá en WhatsApp para que lo envíes.</small>
                  </div>
                </div>

                <p>
                  Hola, quiero que revisen mi caso.
                  <br />
                  <strong>Nombre:</strong> {name || "Pendiente"}
                  <br />
                  <strong>¿Qué pasó?:</strong> {selectedCase || "Pendiente"}
                  <br />
                  <strong>Medio de pago:</strong>{" "}
                  {paymentMethod || "Pendiente"}
                  <br />
                  <strong>¿Cuándo ocurrió?:</strong> {when || "Pendiente"}
                </p>

                <button
                  className="whatsapp-submit"
                  type="button"
                  onClick={sendCase}
                >
                  <span>◉</span>
                  Enviar mi caso por WhatsApp
                  <b>→</b>
                </button>

                <small className="privacy-note">
                  Al continuar, WhatsApp se abrirá con el mensaje preparado.
                  Tú decides si deseas enviarlo. No almacenamos la información
                  en este sitio.
                </small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RECUPERACIÓN */}
      <section className="recovery-section" id="recuperacion">
        <div className="recovery-heading">
          <span className="section-kicker">
            ANÁLISIS Y RECUPERACIÓN DE CAPITAL
          </span>
          <h2>
            Cada pérdida tiene una historia.
            <em> Cada caso necesita una revisión distinta.</em>
          </h2>
          <p>
            El origen del dinero, el medio de pago y las circunstancias
            determinan qué alternativas pueden explorarse. No existe una
            solución universal.
          </p>
        </div>

        <div className="recovery-composition">
          <div className="recovery-main-visual">
            <div className="visual-grid-lines" />
            <div className="recovery-circle circle-back" />
            <div className="recovery-circle circle-front" />

            <div className="recovery-document">
              <div className="document-top">
                <span>EXPEDIENTE</span>
                <span className="document-dot" />
              </div>
              <div className="document-emblem">R</div>
              <div className="document-line line-long" />
              <div className="document-line line-medium" />
              <div className="document-line line-short" />
              <div className="document-bottom">
                <span>REVISIÓN DEL CASO</span>
              </div>
            </div>

            <div className="floating-data data-one">
              <span className="data-icon">↗</span>
              <div>
                <strong>Movimientos</strong>
                <small>Medios de pago</small>
              </div>
            </div>

            <div className="floating-data data-two">
              <span className="data-icon">⌕</span>
              <div>
                <strong>Documentación</strong>
                <small>Información disponible</small>
              </div>
            </div>
          </div>

          <div className="recovery-content">
            <div className="recovery-item">
              <span className="recovery-index">↗</span>
              <div>
                <h3>Transferencias bancarias</h3>
                <p>
                  Revisión de comprobantes, cuentas involucradas y posibles
                  vías de aclaración o reclamación.
                </p>
              </div>
            </div>

            <div className="recovery-item">
              <span className="recovery-index">⌁</span>
              <div>
                <h3>Criptomonedas y activos digitales</h3>
                <p>
                  Organización de datos de transacciones, direcciones y
                  plataformas relacionadas con el movimiento de fondos.
                </p>
              </div>
            </div>

            <div className="recovery-item">
              <span className="recovery-index">◇</span>
              <div>
                <h3>Brokers e inversiones</h3>
                <p>
                  Revisión de contratos, estados de cuenta, comunicaciones y
                  condiciones de la plataforma o intermediario.
                </p>
              </div>
            </div>

            <div className="recovery-item">
              <span className="recovery-index">◎</span>
              <div>
                <h3>Pagos con tarjeta y otros casos</h3>
                <p>
                  Identificación del tipo de cargo y de las opciones de
                  aclaración que correspondan según el caso.
                </p>
              </div>
            </div>

            <a href="#evaluacion" className="text-link">
              Cuéntanos qué ocurrió <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* INVESTIGACIONES */}
      <section className="investigation-section" id="investigaciones">
        <div className="investigation-heading">
          <span className="section-kicker">
            INVESTIGACIONES FINANCIERAS
          </span>
          <h2>
            Investigar también es
            <em> aprender a distinguir.</em>
          </h2>
          <p>
            La información debe revisarse con criterio. Por eso distinguimos
            entre datos verificables, advertencias oficiales y reportes que
            todavía requieren comprobación.
          </p>
        </div>

        <div className="investigation-layout">
          <div className="investigation-visual">
            <div className="investigation-radar">
              <div className="radar-ring ring-a" />
              <div className="radar-ring ring-b" />
              <div className="radar-ring ring-c" />
              <div className="radar-cross cross-horizontal" />
              <div className="radar-cross cross-vertical" />
              <div className="radar-sweep" />
              <span className="radar-point point-a" />
              <span className="radar-point point-b" />
              <span className="radar-point point-c" />
              <div className="radar-center">R</div>
            </div>
            <div className="radar-caption">
              <span className="radar-status" />
              REVISIÓN DE INFORMACIÓN
            </div>
          </div>

          <div className="investigation-categories">
            <article className="investigation-card">
              <div className="investigation-card-icon">⌁</div>
              <h3>Brokers y plataformas</h3>
              <p>
                Información corporativa, condiciones de operación y datos
                disponibles sobre intermediarios financieros.
              </p>
            </article>

            <article className="investigation-card">
              <div className="investigation-card-icon">◇</div>
              <h3>Empresas y fondos</h3>
              <p>
                Revisión de antecedentes, estructura de negocio y
                documentación pública disponible.
              </p>
            </article>

            <article className="investigation-card">
              <div className="investigation-card-icon">⌂</div>
              <h3>Proyectos inmobiliarios</h3>
              <p>
                Consulta de información relacionada con proyectos,
                desarrolladores y propuestas de inversión.
              </p>
            </article>

            <article className="investigation-card">
              <div className="investigation-card-icon">◎</div>
              <h3>Criptoactivos y trading</h3>
              <p>
                Análisis de plataformas, esquemas de operación y señales
                que ameriten una revisión más profunda.
              </p>
            </article>
          </div>
        </div>

        <div className="evidence-legend">
          <span>
            <i className="legend-verified" /> Datos verificables
          </span>
          <span>
            <i className="legend-official" /> Advertencias oficiales
          </span>
          <span>
            <i className="legend-pending" /> Reportes pendientes de verificar
          </span>
        </div>
      </section>

      {/* PREVENCIÓN */}
      <section className="prevention-section" id="prevencion">
        <div className="prevention-inner">
          <div className="prevention-heading">
            <span className="section-kicker">
              PREVENCIÓN FINANCIERA
            </span>
            <h2>
              Antes de confiar tu dinero,
              <em> revisa las señales.</em>
            </h2>
            <p>
              Una decisión informada comienza con preguntas. Estas son algunas
              de las señales que conviene revisar antes de invertir o entregar
              dinero a un tercero.
            </p>
          </div>

          <div className="prevention-board">
            <div className="prevention-board-main">
              <div className="warning-symbol">!</div>
              <span className="board-label">SEÑALES DE ALERTA</span>
              <h3>No te quedes únicamente con lo que te prometen.</h3>
              <p>
                Verifica quién está detrás de la propuesta, cómo se genera el
                rendimiento y qué riesgos estás asumiendo.
              </p>
              <div className="board-decoration">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>

            <div className="prevention-checks">
              <article>
                <span>!</span>
                <div>
                  <h3>Rendimientos garantizados</h3>
                  <p>
                    Desconfía de ganancias extraordinarias presentadas como
                    seguras o sin riesgo.
                  </p>
                </div>
              </article>

              <article>
                <span>!</span>
                <div>
                  <h3>Presión para depositar</h3>
                  <p>
                    Tómate el tiempo de investigar. No decidas por urgencia,
                    miedo o insistencia.
                  </p>
                </div>
              </article>

              <article>
                <span>!</span>
                <div>
                  <h3>Identidad poco clara</h3>
                  <p>
                    Comprueba razón social, domicilio, responsables y
                    documentación de la empresa.
                  </p>
                </div>
              </article>

              <article>
                <span>!</span>
                <div>
                  <h3>Pagos para liberar dinero</h3>
                  <p>
                    Revisa cuidadosamente cualquier solicitud adicional de
                    impuestos, comisiones o anticipos.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* QUIÉNES SOMOS */}
      <section className="about-section" id="quienes-somos">
        <div className="about-container">
          <div className="about-copy">
            <span className="section-kicker">QUIÉN RESPONDE</span>
            <h2>
              Quiénes <em>somos</em>
            </h2>

            <p>
              Somos un proyecto enfocado en el análisis de situaciones
              relacionadas con inversiones, brokers, plataformas financieras
              y posibles fraudes. Revisamos la información disponible,
              organizamos los antecedentes y explicamos con claridad qué
              alternativas podrían explorarse en cada caso. El alcance de
              cualquier gestión depende de los documentos y circunstancias
              particulares; no prometemos recuperar el dinero ni garantizamos
              resultados.
            </p>

            <strong className="about-emphasis">
              No somos autoridad, gobierno ni banco.
            </strong>

            <h3>Cómo verificar a quien te ayuda, nosotros incluidos</h3>

            <ol className="verification-list">
              <li>
                <span>1</span>
                <p>
                  Pide razón social y domicilio, y comprueba que existan. Si
                  no los da, no sigas.
                </p>
              </li>

              <li>
                <span>2</span>
                <p>
                  Exige propuesta y precio por escrito antes de pagar.
                </p>
              </li>

              <li>
                <span>3</span>
                <p>
                  Desconfía de quien te asegure que sí te devolverán el dinero
                  o te apure. Nadie lo sabe sin revisar.
                </p>
              </li>

              <li>
                <span>4</span>
                <p>
                  Nunca entregues NIP, contraseñas ni códigos, ni pagues para
                  «liberar» dinero.
                </p>
              </li>
            </ol>
          </div>

          <aside className="company-card">
            <div className="company-card-top">
              <span className="company-card-mark">AC</span>
              <div>
                <small>INFORMACIÓN DEL PROYECTO</small>
                <h3>Datos de contacto</h3>
              </div>
              <span className="company-card-number">PROYECTO / MX</span>
            </div>

            <div className="company-data">
              <span className="company-data-icon">▤</span>
              <div>
                <strong>Nombre comercial</strong>
                <p>Identidad y razón social por definir.</p>
              </div>
            </div>

            <div className="company-data">
              <span className="company-data-icon">⌖</span>
              <div>
                <strong>Domicilio</strong>
                <p>Información pendiente de confirmar.</p>
              </div>
            </div>

            <div className="company-data">
              <span className="company-data-icon">⌕</span>
              <div>
                <strong>WhatsApp y teléfono</strong>
                <p>
                  <a
                    href={whatsappBase}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Contactar por WhatsApp
                  </a>
                </p>
              </div>
            </div>

            <div className="company-data">
              <span className="company-data-icon">✉</span>
              <div>
                <strong>Correo electrónico</strong>
                <p>Dato de contacto por definir.</p>
              </div>
            </div>

            <div className="company-data">
              <span className="company-data-icon">◷</span>
              <div>
                <strong>Horario de atención</strong>
                <p>Horario por confirmar.</p>
              </div>
            </div>

            <div className="company-card-disclaimer">
              Este proyecto no es una autoridad, banco ni institución pública.
              La información se comparte con fines de orientación y análisis.
            </div>
          </aside>
        </div>
      </section>

      {/* CONTACTO FINAL */}
      <section className="contact-section" id="contacto">
        <div className="contact-decoration">
          <span className="contact-ring ring-one" />
          <span className="contact-ring ring-two" />
          <span className="contact-ring ring-three" />
          <span className="contact-star">✳</span>
        </div>

        <div className="contact-content">
          <span className="section-kicker">¿NECESITAS ORIENTACIÓN?</span>
          <h2>El primer paso es revisar lo que ocurrió.</h2>
          <p>
            Comparte tu situación. Revisaremos la información inicial y te
            explicaremos si identificamos alternativas que puedan explorarse.
          </p>
        </div>

        <a href="#evaluacion" className="contact-cta">
          Evaluar mi caso <span>↗</span>
        </a>
      </section>

      {/* RESEÑAS */}
      <section className="reviews-section" id="resenas">
        <div className="reviews-container">
          <div className="reviews-heading">
            <span className="section-kicker">EXPERIENCIAS DE CONTACTO</span>
            <h2>
              Lo que destacan quienes
              <em> hablan con nuestro equipo.</em>
            </h2>
            <p>
              Comentarios sobre la amabilidad de nuestros asesores, la
              disponibilidad de horarios y la rapidez en la atención inicial.
            </p>
          </div>

          <div className="reviews-grid">
            {reviews.map((review) => (
              <article className="review-card" key={review.name}>
                <div className="review-card-top">
                  <span className="review-stars" aria-label="5 de 5 estrellas">
                    {review.rating}
                  </span>
                  <span className="review-tag">{review.tag}</span>
                </div>

                <p className="review-comment">“{review.comment}”</p>

                <div className="review-author">
                  <span className="review-avatar" aria-hidden="true">
                    {review.name.slice(0, 1)}
                  </span>
                  <div>
                    <strong>{review.name}</strong>
                    <small>{review.role}</small>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <a
          href="#inicio"
          className="footer-logo"
          aria-label="Análisis de Capital, inicio"
        >
          <span className="footer-logo-word">AC</span>
          <svg viewBox="0 0 40 40" aria-hidden="true">
            <path d="M5 30L18 17L25 24L37 7" />
            <path d="M26 7H37V18" />
          </svg>
          <small>ANÁLISIS · INVESTIGACIÓN · ORIENTACIÓN FINANCIERA</small>
        </a>

        <p className="footer-company">
          Proyecto de análisis y orientación sobre situaciones relacionadas
          con inversiones y posibles fraudes financieros.
        </p>

        <div className="footer-contact-links">
          <a href={whatsappBase} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <span>·</span>
          <span>Correo por definir</span>
          <span>·</span>
          <span>Horario por confirmar</span>
        </div>

        <div className="footer-guides">
          <span>Guías:</span>
          <a href="#prevencion">Señales de alerta</a>
          <span>·</span>
          <a href="#recuperacion">Revisión de transferencias</a>
          <span>·</span>
          <a href="#quienes-somos">Cómo verificar una asesoría</a>
          <span>·</span>
          <a href="#evaluacion">Revisar mi situación</a>
          <span>·</span>
          <a href="#investigaciones">Brokers y plataformas</a>
          <span>·</span>
          <a href="#investigaciones">Inversiones y criptoactivos</a>
        </div>

        <div className="footer-disclaimer">
          Este proyecto no es autoridad, gobierno ni banco.
          <br />
          La revisión de información no garantiza la recuperación del capital
          ni un resultado determinado.
        </div>

        <div className="footer-legal">
          <span>© {currentYear} Proyecto provisional</span>
          <span>·</span>
          <a href="#aviso-privacidad">Aviso de privacidad</a>
          <span>·</span>
          <a href="#terminos">Términos y condiciones</a>
          <span>·</span>
          <a href="#derechos-arco">Derechos ARCO</a>
        </div>
      </footer>
    </main>
  );
}
