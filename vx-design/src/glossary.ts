export interface GlossaryEntry {
  /** English key used in code, never shown. */
  concept: string;
  /** Approved Spanish term. */
  term: string;
  /** Where the term comes from. */
  source: string;
  note: string;
}

// Mirrored in docs/design/glossary.md; change both together (a test checks it).
export const GLOSSARY: GlossaryEntry[] = [
  { concept: "line-rate", term: "velocidad de línea", source: "owner", note: "Hz; lines the camera scans per second" },
  { concept: "exposure", term: "exposición", source: "owner", note: "µs" },
  { concept: "frame", term: "cuadro", source: "owner", note: "open point: could be fotograma" },
  { concept: "lines-per-frame", term: "líneas por cuadro", source: "owner", note: "" },
  { concept: "bandwidth", term: "ancho de banda", source: "owner", note: "" },
  { concept: "link", term: "enlace", source: "owner", note: "network link between devices" },
  { concept: "bottleneck", term: "cuello de botella", source: "owner", note: "" },
  { concept: "tolerance", term: "tolerancia", source: "owner", note: "" },
  { concept: "suggested-adjustment", term: "ajuste sugerido", source: "owner", note: "shown, never applied" },
  { concept: "setup", term: "configuración guardada", source: "owner", note: "a saved calculator setup" },
  { concept: "snapshot", term: "instantánea", source: "owner", note: "settings of the live camera at one moment" },
  { concept: "comparison", term: "comparación", source: "owner", note: "" },
  { concept: "camera", term: "cámara", source: "owner", note: "" },
  { concept: "lens", term: "lente", source: "owner", note: "" },
  { concept: "working-distance", term: "distancia de trabajo", source: "owner", note: "" },
  { concept: "field-of-view", term: "campo de visión", source: "owner", note: "" },
  { concept: "resolution", term: "resolución", source: "owner", note: "" },
  { concept: "live-view", term: "vista en vivo", source: "owner", note: "" },
  { concept: "source", term: "fuente", source: "owner", note: "where the images come from" },
  { concept: "preview", term: "vista previa", source: "proposed 2026-10-20", note: "live picture of a camera that is not stored; replaced all the time" },
  { concept: "input", term: "entrada", source: "proposed 2026-10-20", note: "the kind of module the images come from (line-scan camera, USB camera)" },
  { concept: "result", term: "resultado", source: "proposed 2026-10-20", note: "what the inference module stores for one image: detections and verdict" },
  { concept: "verdict", term: "veredicto", source: "proposed 2026-10-20", note: "with or without defect" },
  { concept: "with-defect", term: "con defecto", source: "proposed 2026-10-20", note: "verdict: a defect class reached its threshold" },
  { concept: "no-defect", term: "sin defecto", source: "proposed 2026-10-20", note: "verdict: no defect class reached its threshold" },
  { concept: "not-evaluated", term: "no evaluada", source: "proposed 2026-10-20", note: "an image the module could not evaluate" },
  { concept: "detection", term: "detección", source: "proposed 2026-10-20", note: "one finding on an image: class, confidence and box" },
  { concept: "confidence", term: "confianza", source: "proposed 2026-10-20", note: "how sure the model is of a detection, 0 to 1" },
  { concept: "backlog", term: "atraso", source: "proposed 2026-10-20", note: "images waiting for a result" },
  { concept: "degraded", term: "degradado", source: "proposed 2026-10-20", note: "the module works but is late or without its bus" },
  { concept: "inference-module", term: "módulo de inferencia", source: "proposed 2026-10-20", note: "the module that evaluates the stored images" },
  { concept: "budget", term: "presupuesto", source: "proposed 2026-10-20", note: "the most disk space an area may use" },
  { concept: "results-area", term: "área de resultados", source: "proposed 2026-10-20", note: "where the results are stored" },
  { concept: "kept-area", term: "área de copias", source: "proposed 2026-10-20", note: "where the images with a defect are kept" },
  { concept: "tile", term: "recorte", source: "proposed 2026-10-20", note: "one overlapping part of an image that the model reads on its own" },
  { concept: "preparation", term: "preparación", source: "proposed 2026-10-20", note: "how an image is turned into what the model reads" },
  { concept: "box", term: "caja", source: "proposed 2026-10-20", note: "the rectangle drawn around a detection" },
  { concept: "container", term: "contenedor", source: "proposed 2026-10-28", note: "a running or stopped instance of a service, managed by the container monitor" },
  { concept: "service", term: "servicio", source: "proposed 2026-10-28", note: "one module of the stack, such as the broker or inference" },
  { concept: "operator", term: "operador", source: "proposed 2026-10-28", note: "role that can also start, stop, restart, create and remove containers" },
  { concept: "viewer", term: "lector", source: "proposed 2026-10-28", note: "role that can only see status, output and records" },
  { concept: "activity-record", term: "registro de actividad", source: "proposed 2026-10-28", note: "who started, stopped, restarted, created or removed what, and when" },
  { concept: "access-record", term: "registro de accesos", source: "proposed 2026-10-28", note: "sign-ins, failed attempts, sign-outs and refused requests" },
  { concept: "service-output", term: "salida del servicio", source: "proposed 2026-10-28", note: "the lines a service writes while it runs" },
  { concept: "line-health", term: "estado de la línea", source: "proposed 2026-10-31", note: "the one status of the whole line (capture, inference, results, bus, disk), the worst of its checks" },
  { concept: "heartbeat", term: "latido", source: "proposed 2026-10-31", note: "the file a module rewrites every second to show it is alive" },
  { concept: "production-line", term: "línea", source: "proposed 2026-11-01", note: "one production line of a plant, with its own machines, cameras and bus" },
  { concept: "line-machine", term: "equipo", source: "proposed 2026-11-01", note: "one machine of a line that captures and evaluates images (spec 016)" },
  { concept: "device", term: "dispositivo", source: "proposed 2026-11-01", note: "a machine on the network that the provisioner finds by its name (spec 020)" },
  { concept: "provision", term: "aprovisionar", source: "proposed 2026-11-01", note: "install the stack on a new device" },
  { concept: "step-list", term: "lista de pasos", source: "proposed 2026-11-01", note: "the ordered steps of provisioning, each with its state" },
  { concept: "live-session", term: "sesión en vivo", source: "proposed 2026-11-01", note: "the terminal of the running step, where passwords are typed" },
  { concept: "alert", term: "alerta", source: "proposed 2026-11-01", note: "a watched condition of the plant that needs a person, mailed and shown until it ends (spec 016)" },
];

/** The approved Spanish term for a concept; throws for an unknown concept so a gap is noticed. */
export function term(concept: string): string {
  const entry = GLOSSARY.find((g) => g.concept === concept);
  if (!entry) throw new Error(`No glossary entry for "${concept}"; add it to the glossary first`);
  return entry.term;
}
