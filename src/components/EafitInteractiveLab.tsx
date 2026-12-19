"use client";

import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Database,
  Layers,
  Play,
  RotateCcw,
  ShieldCheck,
  Zap,
} from "lucide-react";
import type { ProfileLensId } from "@/data";

type SimTabId = "power-apps" | "batch" | "etl";
type CanvasRole = "estudiante" | "operador" | "admin";

interface EafitInteractiveLabProps {
  activeLensId: ProfileLensId;
}

const ROLE_CONFIG: Record<
  CanvasRole,
  {
    label: string;
    scope: string;
    permissions: string[];
    rows: Array<{
      code: string;
      session: string;
      status: string;
      action: string;
    }>;
  }
> = {
  estudiante: {
    label: "Estudiante",
    scope: "Consulta e inscripción",
    permissions: [
      "Ver agenda disponible",
      "Registrar su asistencia",
      "Revisar el estado",
    ],
    rows: [
      {
        code: "01",
        session: "Jornada académica de ejemplo",
        status: "Abierta",
        action: "Inscribirme",
      },
      {
        code: "02",
        session: "Conferencia de posgrado",
        status: "Inscrito",
        action: "Ver comprobante",
      },
      {
        code: "03",
        session: "Asamblea estudiantil",
        status: "Cupo limitado",
        action: "Lista de espera",
      },
    ],
  },
  operador: {
    label: "Operador",
    scope: "Gestión del evento",
    permissions: [
      "Confirmar asistencia",
      "Descargar reporte en Excel",
      "Controlar el cupo",
    ],
    rows: [
      {
        code: "01",
        session: "Jornada académica de ejemplo",
        status: "En revisión",
        action: "Confirmar",
      },
      {
        code: "02",
        session: "Conferencia de posgrado",
        status: "Lista cerrada",
        action: "Descargar Excel",
      },
      {
        code: "03",
        session: "Asamblea estudiantil",
        status: "Activa",
        action: "Revisar cupos",
      },
    ],
  },
  admin: {
    label: "Administrador",
    scope: "Configuración general",
    permissions: [
      "Actualizar parámetros por ambiente",
      "Pasar mejoras a producción",
      "Revisar permisos",
    ],
    rows: [
      {
        code: "01",
        session: "Configuración de listas",
        status: "Actualizada",
        action: "Editar",
      },
      {
        code: "02",
        session: "Conferencia de posgrado",
        status: "Aprobada",
        action: "Cambiar estado",
      },
      {
        code: "03",
        session: "Control de accesos por rol",
        status: "Activo",
        action: "Ver registro",
      },
    ],
  },
};

const ETL_STAGES = [
  {
    id: "ingesta",
    step: "01",
    label: "Lectura",
    detail:
      "Lectura ordenada de los archivos académicos verificando catálogos de escuelas y autores antes de continuar.",
    meta: "Pandas y OpenPyXL",
  },
  {
    id: "mapeo",
    step: "02",
    label: "Limpieza",
    detail:
      "Ajuste al formato que espera la plataforma destino, evitando registros repetidos sin perder información útil.",
    meta: "Validación de datos",
  },
  {
    id: "resiliencia",
    step: "03",
    label: "Control",
    detail:
      "Envío a ritmo cuidadoso (4 peticiones por segundo) guardando el avance para pausar y reanudar sin duplicados.",
    meta: "Puntos de control",
  },
  {
    id: "produccion",
    step: "04",
    label: "Publicación",
    detail:
      "Paso ordenado primero por pruebas y luego a producción, con guía clara para el equipo.",
    meta: "Azure DevOps",
  },
] as const;

const ETL_COLLECTIONS = [
  { label: "Eventos y actividades", display: "10.823", share: 56 },
  { label: "Tesis de grado", display: "8.179", share: 42 },
  { label: "Productos de software", display: "203", share: 6 },
  { label: "Obras académicas", display: "94", share: 4 },
] as const;

function defaultTabForLens(lensId: ProfileLensId): SimTabId {
  if (lensId === "backend") return "etl";
  if (lensId === "power-platform") return "power-apps";
  return "batch";
}

export function EafitInteractiveLab({ activeLensId }: EafitInteractiveLabProps) {
  const [activeTab, setActiveTab] = useState<SimTabId>(() =>
    defaultTabForLens(activeLensId)
  );
  const [role, setRole] = useState<CanvasRole>("operador");
  const [etlStageIdx, setEtlStageIdx] = useState<number>(2);

  const [simRunning, setSimRunning] = useState(false);
  const [batchProgress, setBatchProgress] = useState(100);
  const [legacyProgress, setLegacyProgress] = useState(22);
  const timerRef = useRef<number | null>(null);
  const prevLensRef = useRef<ProfileLensId>(activeLensId);

  useEffect(() => {
    if (prevLensRef.current !== activeLensId) {
      prevLensRef.current = activeLensId;
      setActiveTab(defaultTabForLens(activeLensId));
    }
  }, [activeLensId]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, []);

  const runBatchSimulation = () => {
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      setBatchProgress(100);
      setLegacyProgress(10);
      setSimRunning(false);
      return;
    }

    setSimRunning(true);
    setBatchProgress(0);
    setLegacyProgress(0);
    let tick = 0;

    timerRef.current = window.setInterval(() => {
      tick += 1;
      const nextBatch = Math.min(100, tick * 5);
      const nextLegacy = Math.min(100, Math.round(tick * 0.45));
      setBatchProgress(nextBatch);
      setLegacyProgress(nextLegacy);

      if (nextBatch >= 100 && tick >= 22) {
        if (timerRef.current !== null) window.clearInterval(timerRef.current);
        timerRef.current = null;
        setSimRunning(false);
      }
    }, 65);
  };

  const resetBatchSimulation = () => {
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    timerRef.current = null;
    setSimRunning(false);
    setBatchProgress(0);
    setLegacyProgress(0);
  };

  const currentRole = ROLE_CONFIG[role];
  const currentEtlStage = ETL_STAGES[etlStageIdx];
  const batchCalls = Math.min(4, Math.ceil((batchProgress / 100) * 4));
  const legacyCalls = Math.round((legacyProgress / 100) * 2000);

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-elevated)]">
      <div className="flex flex-col gap-3 border-b border-[var(--border-hairline)] px-5 py-4">
        <div className="flex items-center gap-2">
          <ShieldCheck
            className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
            aria-hidden="true"
          />
          <span className="text-sm-step font-medium text-[var(--ink-secondary)]">
            Demostración interactiva con datos de ejemplo
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Demostraciones interactivas"
          className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-canvas)] p-1"
        >
          {(
            [
              { id: "power-apps", label: "Aplicación por roles", Icon: Layers },
              { id: "batch", label: "Carga rápida", Icon: Zap },
              { id: "etl", label: "Migración de datos", Icon: Database },
            ] as const
          ).map(({ id, label, Icon }) => {
            const selected = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(id)}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm-step font-medium transition-[background-color,color] duration-150 ${
                  selected
                    ? "bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === "power-apps" && (
        <div role="tabpanel" className="animate-panel-enter p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-body-step font-semibold text-[var(--ink-primary)]">
                Aplicación interna según el perfil
              </p>
              <p className="mt-0.5 text-sm-step text-[var(--ink-muted)]">
                Cambia el perfil para ver cómo cambian los permisos y las acciones.
              </p>
            </div>

            <div
              role="group"
              aria-label="Cambiar perfil simulado"
              className="inline-flex w-fit items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-canvas)] p-1"
            >
              {(["estudiante", "operador", "admin"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  aria-pressed={role === r}
                  className={`rounded-md px-2.5 py-1 text-sm-step font-medium transition-[background-color,color] duration-150 ${
                    role === r
                      ? "bg-[var(--accent-primary)] text-[var(--accent-ink)]"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {ROLE_CONFIG[r].label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 border-t border-[var(--border-hairline)] pt-5">
            <p className="text-sm-step font-medium text-[var(--accent-primary)]">
              Permisos activos: {currentRole.scope}
            </p>
            <ul className="mt-2.5 flex flex-wrap gap-x-5 gap-y-2">
              {currentRole.permissions.map((perm) => (
                <li
                  key={perm}
                  className="flex items-center gap-1.5 text-sm-step text-[var(--ink-secondary)]"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <span>{perm}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 overflow-x-auto border-t border-[var(--border-hairline)]">
            <table className="w-full min-w-[440px] text-left text-sm-step">
              <thead className="border-b border-[var(--border-hairline)] text-[var(--ink-muted)]">
                <tr>
                  <th className="py-2.5 pr-3 font-medium">Número</th>
                  <th className="py-2.5 pr-3 font-medium">Actividad de ejemplo</th>
                  <th className="py-2.5 pr-3 font-medium">Estado</th>
                  <th className="py-2.5 text-right font-medium">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {currentRole.rows.map((row) => (
                  <tr key={row.code}>
                    <td className="py-3 pr-3 font-mono text-[var(--accent-primary)] tabular-nums">
                      {row.code}
                    </td>
                    <td className="py-3 pr-3 text-[var(--ink-primary)]">
                      {row.session}
                    </td>
                    <td className="py-3 pr-3 text-[var(--ink-secondary)]">
                      {row.status}
                    </td>
                    <td className="py-3 text-right text-[var(--ink-primary)]">
                      {row.action}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "batch" && (
        <div role="tabpanel" className="animate-panel-enter p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-body-step font-semibold text-[var(--ink-primary)]">
                Guardar uno por uno o agrupado por lotes
              </p>
              <p className="mt-0.5 text-sm-step text-[var(--ink-muted)]">
                De unas 2.000 operaciones a solo 4 envíos por lote y reportes en 12 segundos.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={runBatchSimulation}
                disabled={simRunning}
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-sm-step font-semibold text-[var(--accent-ink)] transition-opacity duration-150 hover:opacity-90 disabled:opacity-60"
              >
                <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{simRunning ? "Simulando..." : "Simular carga"}</span>
              </button>
              <button
                type="button"
                onClick={resetBatchSimulation}
                aria-label="Reiniciar simulación"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-strong)] text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--ink-primary)]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-6 space-y-5 border-t border-[var(--border-hairline)] pt-5">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-body-step font-medium text-[var(--ink-secondary)]">
                  Antes: guardar un registro a la vez
                </p>
                <span className="font-mono text-sm-step font-semibold text-[var(--accent-secondary)] tabular-nums">
                  10 minutos
                </span>
              </div>
              <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
                <div
                  className="h-full rounded-full bg-[var(--accent-secondary)]/85 transition-[width] duration-100 ease-linear"
                  style={{ width: `${legacyProgress}%` }}
                />
              </div>
              <p className="mt-2 font-mono text-sm-step text-[var(--ink-muted)] tabular-nums">
                {legacyCalls.toLocaleString("es-CO")} de 2.000 operaciones en SharePoint
              </p>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-body-step font-semibold text-[var(--ink-primary)]">
                  Después: guardar agrupado por lotes
                </p>
                <span className="font-mono text-sm-step font-semibold text-[var(--accent-primary)] tabular-nums">
                  6 segundos
                </span>
              </div>
              <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
                <div
                  className="h-full rounded-full bg-[var(--accent-primary)] transition-[width] duration-100 ease-linear"
                  style={{ width: `${batchProgress}%` }}
                />
              </div>
              <p className="mt-2 font-mono text-sm-step text-[var(--accent-primary)] tabular-nums">
                {batchCalls} de 4 envíos en total · Excel listo en 12 segundos
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === "etl" && (
        <div role="tabpanel" className="animate-panel-enter p-5 sm:p-6">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <p className="font-display text-body-step font-semibold text-[var(--ink-primary)]">
                Seguimiento de la migración de datos
              </p>
              <p className="mt-0.5 text-sm-step text-[var(--ink-muted)]">
                Haz clic en cada etapa para ver cómo organizamos la información.
              </p>
            </div>
            <span className="font-mono text-sm-step font-semibold text-[var(--accent-primary)] tabular-nums">
              19.299 registros consolidados
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {ETL_STAGES.map((stage, idx) => {
              const selected = etlStageIdx === idx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setEtlStageIdx(idx)}
                  aria-pressed={selected}
                  className={`rounded-lg border px-3 py-2.5 text-left transition-[background-color,border-color] duration-150 ${
                    selected
                      ? "border-[var(--accent-primary)] bg-[var(--surface-tint)]"
                      : "border-[var(--border-hairline)] bg-[var(--surface-canvas)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <span
                    className={`block font-mono text-sm-step tabular-nums ${
                      selected
                        ? "text-[var(--accent-primary)]"
                        : "text-[var(--ink-muted)]"
                    }`}
                  >
                    {stage.step}
                  </span>
                  <span className="mt-0.5 block text-sm-step font-semibold text-[var(--ink-primary)]">
                    {stage.label}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-4 border-l-2 border-[var(--accent-primary)] pl-4 text-body-step text-[var(--ink-secondary)]">
            {currentEtlStage.detail}{" "}
            <span className="font-mono text-sm-step text-[var(--accent-primary)]">
              ({currentEtlStage.meta})
            </span>
          </p>

          <div className="mt-5 grid gap-4 border-t border-[var(--border-hairline)] pt-5 sm:grid-cols-2">
            {ETL_COLLECTIONS.map((col) => (
              <div key={col.label}>
                <div className="flex items-baseline justify-between gap-2 text-sm-step">
                  <span className="text-[var(--ink-secondary)]">{col.label}</span>
                  <span className="font-mono font-semibold text-[var(--ink-primary)] tabular-nums">
                    {col.display}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
                  <div
                    className="h-full rounded-full bg-[var(--accent-primary)]"
                    style={{ width: `${col.share}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
