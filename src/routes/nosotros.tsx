import { createFileRoute } from "@tanstack/react-router";
import { meta } from "@/components/site-chrome";
import vasoFondo from "@/assets/VasoFrioDepredador.png";
import chilesFondo from "@/assets/chiles.jpg";
import mexicoStrategyMap from "@/assets/PresenciaEnMexico.jpeg";
import tierraDeMonteLogo from "@/assets/brand-logos/TierraDeMonte-logo.png";
import novedadesDasaLogo from "@/assets/brand-logos/NovedadesDasa-logo.png";
import vegetalPrimsLogo from "@/assets/brand-logos/VegetalPrims-logo.png";
import veganicLogo from "@/assets/brand-logos/Veganic-logo.png";
import grupoAlgamarLogo from "@/assets/brand-logos/AlgaMar-logo.png";
import bioproductosLogo from "@/assets/bioproducts.png"

const lineas = [
  { name: "TIERRA DE MONTE", subtitle: "Nutrición vegetal", logo: tierraDeMonteLogo },
  { name: "NOVEDADES DASA", subtitle: "Novedades Agrícolas", logo: novedadesDasaLogo },
  { name: "VEGETAL PRIMS", subtitle: "Crop protection", logo: vegetalPrimsLogo },
  { name: "VEGANIC", subtitle: "Grow Different", logo: veganicLogo },
  { name: "GRUPO ALGAMAR", subtitle: "Especialidades", logo: grupoAlgamarLogo },
  {name: "BIOPRODUCTOS AGRICOLAS", subtitle: "SMART AGROECOLOGY", logo: bioproductosLogo},
];

const valores = [
  "Innovación",
  "Compromiso",
  "Integridad",
  "Sostenibilidad",
];

const propuestas = [
  "Soluciones integrales en nutrición, protección y bioestimulación.",
  "Productos de alta calidad y respaldo científico.",
  "Asesoría técnica especializada y acompañamiento en campo.",
  "Enfoque en la productividad y rentabilidad del productor.",
  "Compromiso con una agricultura sostenible en Chihuahua.",
];

const lineasDetalle = [
  { nombre: "TIERRA DE MONTE", texto: "Nutrición de precisión para cultivos más productivos y sanos.", logo: tierraDeMonteLogo },
  { nombre: "NOVEDADES DASA", texto: "Soluciones biológicas efectivas para un campo en equilibrio.", logo: novedadesDasaLogo },
  { nombre: "VEGETAL PRIMS", texto: "Protección química de alto desempeño para cada desafío.", logo: vegetalPrimsLogo },
  { nombre: "VEGANIC", texto: "Bioestimulantes que activan el potencial natural de los cultivos.", logo: veganicLogo },
  { nombre: "GRUPO ALGAMAR", texto: "Soluciones especializadas para necesidades específicas.", logo: grupoAlgamarLogo },
  {name: "BIOPRODUCTOS AGRICOLAS", texto: "Fórmulas de alta eficiencia que garantizan una nutrición precisa y una protección superior para tu inversión.", logo: bioproductosLogo},
];

const estrategias = [
  { title: "FUERZA COMERCIAL ", text: "Equipo de ventas con presencia constante en gran parte de nuestra nación." },
  { title: "ENSAYOS Y DEMOSTRACIONES", text: "Parcelas demostrativas y resultados medibles en cultivos clave para generar confianza." },
  { title: "CAPACITACIÓN CONTINUA", text: "Programas de capacitación técnica para productores, asesores y distribuidores." },
  { title: "LOGÍSTICA EFICIENTE", text: "Inventario estratégico y disponibilidad para apoyar la operación del campo." },
  { title: "SERVICIO TÉCNICO", text: "Acompañamiento técnico durante y después del ciclo de producción." },
];

export const Route = createFileRoute("/nosotros")({
  head: () => meta("Nosotros — Depredador", "Conoce nuestra misión, visión y valores: soluciones integrales para la agricultura en Chihuahua."),
  component: () => (
    <>
      <section
        className="relative overflow-hidden border-b border-border"
        style={{
          backgroundImage: `linear-gradient(rgba(246, 248, 243, 0.0), rgba(246, 248, 243, 0.1)), url(${chilesFondo})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(111,170,83,0.20),_transparent_32%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1.5fr_0.9fr] lg:items-end lg:gap-8 lg:py-16">
          <div className="pt-2">
            <div className="flex items-end gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/20 sm:h-12 sm:w-12 lg:h-16 lg:w-16" />
              <div
                className="text-[2.5rem] font-black leading-none tracking-[-0.08em] text-[#0f4b39] drop-shadow-[0_2px_0_rgba(255,255,255,0.45)] sm:text-[3.8rem] md:text-[5.5rem] lg:text-[7rem]"
                style={{ textShadow: "0 2px 0 rgba(255,255,255,0.22), 0 10px 24px rgba(7,31,22,0.20)" }}
              >
                DEPREDADOR
              </div>
            </div>
            <div className="mt-3 max-w-[18rem] border-t-2 border-[#0f4b39]/70 pt-3 text-sm font-bold uppercase tracking-[0.16em] text-[#0f4b39] drop-shadow-[0_1px_0_rgba(255,255,255,0.45)] sm:max-w-none sm:text-base md:text-xl lg:text-2xl">
              Manejo Biológico Integral en un ecosistema de producción de alimentos
            </div>
          </div>

          <div className="grid gap-4 lg:justify-self-end">
            <div className="rounded-2xl border border-border bg-white/75 p-4 shadow-sm backdrop-blur-sm sm:p-5">
              <h3 className="text-xl font-black uppercase text-primary sm:text-2xl">Misión</h3>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                Desarrollar y comercializar soluciones innovadoras para la nutrición y protección de cultivos, generando valor para
                nuestros clientes y contribuyendo a una agricultura productiva y sostenible en Chihuahua.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-white/75 p-4 shadow-sm backdrop-blur-sm sm:p-5">
              <h3 className="text-xl font-black uppercase text-primary sm:text-2xl">Visión</h3>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                Ser la empresa líder y referente en soluciones integrales en agricultura, reconocida por nuestra innovación, calidad,
                servicio y compromiso con el campo.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div
        className="relative"
        style={{
          backgroundImage: `linear-gradient(rgba(246, 248, 243, 0.0), rgba(246, 248, 243, 0.1)), url(${chilesFondo})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
        }}
      >
      <section
        className="relative overflow-hidden text-white"
        style={{
          backgroundImage: `linear-gradient(rgba(10, 36, 25, 0.1), rgba(10, 36, 25, 0.)), url(${chilesFondo})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.12),_transparent_55%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(16,185,129,0.18),transparent_40%,rgba(255,255,255,0.06))]" />

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
          <div className="mb-8 text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-emerald-100/85">Principios</p>
            <h3 className="mt-3 text-2xl font-black uppercase tracking-[0.12em] sm:text-3xl lg:text-4xl">Nuestros valores</h3>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {valores.map((valor, index) => (
              <div
                key={valor}
                className="group rounded-[1.75rem] border border-white/15 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] p-5 text-center shadow-[0_12px_35px_rgba(0,0,0,0.2)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200/40 hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.12),rgba(255,255,255,0.06))]"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-emerald-200/50 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.22),_rgba(16,185,129,0.1))] text-lg font-black text-emerald-50 shadow-[0_0_22px_rgba(52,211,153,0.2)] sm:h-16 sm:w-16 sm:text-xl">
                  {index + 1}
                </div>
                <p className="text-base font-black uppercase tracking-[0.14em] text-white sm:text-lg">{valor}</p>
                <div className="mx-auto mt-4 h-px w-12 bg-gradient-to-r from-transparent via-emerald-200/80 to-transparent" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-[1.55fr_1fr]">
          <div className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Arquitectura de marca</p>
            <h2 className="mt-3 max-w-xl text-2xl font-black text-foreground sm:text-3xl md:text-4xl">
              DEPREDADOR integra diferentes líneas especializadas para ofrecer soluciones completas al agricultor.
            </h2>

            <div className="mt-6 rounded-xl bg-primary px-4 py-4 text-primary-foreground shadow-sm sm:px-6">
              <p className="text-3xl font-black tracking-tight sm:text-4xl">DEPREDADOR</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-primary-foreground/90 sm:text-sm">
                Manejo Biológico Integral en un ecosistema de producción de alimentos
              </p>
            </div>

            <div className="mt-6 grid gap-4 grid-cols-2 sm:grid-cols-2 xl:grid-cols-3">
              {lineas.map((linea) => (
                <div
                  key={linea.name}
                  className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#e3e9e2] bg-[#fbfcf9] p-4 text-center shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#b9cbb9] hover:shadow-lg"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-[#315b45]" />
                  <div
                    className={`mb-3 flex h-20 items-center rounded-lg ${
                      linea.name === "GRUPO ALGAMAR"
                        ? "justify-start overflow-hidden bg-[#173d30]"
                        : "justify-center bg-white px-2"
                    }`}
                  >
                    <img
                      src={linea.logo}
                      alt={linea.name}
                      className={
                        linea.name === "GRUPO ALGAMAR"
                          ? "h-12 w-auto max-w-none shrink-0"
                          : "max-h-16 w-auto max-w-[90%] object-contain"
                      }
                    />
                  </div>
                  <p className="text-sm font-bold leading-tight text-[#203b2d] sm:text-base">{linea.name}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-[#718174] sm:text-[11px]">{linea.subtitle}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-8">
            <h3 className="text-2xl font-black uppercase tracking-wide text-foreground sm:text-3xl">Propuesta de valor</h3>
            <ul className="mt-6 space-y-4">
              {propuestas.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-muted-foreground">
                  <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-xs font-black text-primary">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <h3 className="text-3xl font-black uppercase tracking-wide text-foreground">Nuestras líneas</h3>
            <div className="mt-6 space-y-4">
              {lineasDetalle.map((item) => (
                <div key={item.nombre} className="grid gap-3 overflow-hidden rounded-xl border border-[#e3e9e2] bg-[#fbfcf9] p-3 shadow-sm sm:grid-cols-[180px_1fr] sm:items-center">
                  <div className="relative rounded-lg border-l-4 border-[#315b45] bg-[#f3f6f1] p-3 text-center">
                    <div
                      className={`mb-2 flex h-16 items-center rounded-md ${
                        item.nombre === "GRUPO ALGAMAR"
                          ? "justify-start overflow-hidden bg-[#173d30]"
                          : "justify-center bg-white px-2"
                      }`}
                    >
                      <img
                        src={item.logo}
                        alt={item.nombre}
                        className={
                          item.nombre === "GRUPO ALGAMAR"
                            ? "h-12 w-auto max-w-none shrink-0"
                            : "max-h-14 w-auto max-w-[90%] object-contain"
                        }
                      />
                    </div>
                    <p className="text-sm font-bold leading-tight text-[#203b2d]">{item.nombre}</p>
                  </div>
                  <p className="px-1 text-sm leading-6 text-muted-foreground sm:px-2">{item.texto}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <h3 className="text-2xl font-black uppercase tracking-wide text-foreground">Plan estratégico enfocado en México</h3>
              <div className="mt-5 overflow-hidden rounded-2xl border border-[#e3e9e2] bg-[#f5f8f3] p-3 shadow-inner sm:p-5">
                <img
                  src={mexicoStrategyMap}
                  alt="Mapa de México con Chihuahua destacado como región estratégica"
                  className="mx-auto h-auto w-full max-w-md"
                />
                <p className="mt-2 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[#58725c]">
                  Presencia y crecimiento en México
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {estrategias.map((item) => (
                <div key={item.title} className="rounded-2xl border border-border bg-card p-4 shadow-sm">
                  <h4 className="text-sm font-black uppercase tracking-[0.08em] text-foreground">{item.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <h3 className="text-3xl font-black uppercase tracking-wide text-foreground">Diferenciadores competitivos</h3>
          <ul className="mt-6 grid gap-3 text-sm leading-6 text-muted-foreground md:grid-cols-2">
            <li>• Soluciones integrales y personalizadas.</li>
            <li>• Combinación de biólogos, nutricionistas, bioestimulantes y protección química.</li>
            <li>• Acompañamiento técnico cercano y estratégico.</li>
            <li>• Enfoque en productividad, rentabilidad y sostenibilidad.</li>
          </ul>
        </div>
      </section>
      </div>
    </>
  ),
});
