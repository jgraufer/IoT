import { cloudApi } from '../../api/client';
import type { ApiClient } from '../../api/client';

/**
 * Capa de target del Cloud-front: devices/telemetría/comandos van al Cloud bajo
 * /edges/{edgeId}/... (réplica + proxy de comandos). El Edge-front tiene la misma
 * forma en target/edge; el alias @target elige uno en build (vite.config.ts).
 */
export const deviceClient = cloudApi.http;

/** Sesión del Edge: no existe en el Cloud-front (solo hay sesión de Cloud). */
export const edgeApi: ApiClient | null = null;

/**
 * La casa propia del Edge-front (id + nombre de reserva). En el Cloud-front no
 * existe: la casa activa la elige el usuario en el selector.
 */
export const localEdge: {
  loadId: () => Promise<string>;
  fallbackName: (edgeId: string) => string;
} | null = null;

export const deviceRoutes = {
  devices: (edgeId: string) => `/edges/${edgeId}/devices`,
  device: (edgeId: string, deviceId: string) => `/edges/${edgeId}/devices/${deviceId}`,
  state: (edgeId: string, deviceId: string) => `/edges/${edgeId}/devices/${deviceId}/state`,
  commands: (edgeId: string, deviceId: string) => `/edges/${edgeId}/devices/${deviceId}/commands`,
  aggregate: (edgeId: string, deviceId: string) =>
    `/edges/${edgeId}/devices/${deviceId}/telemetry/aggregate`,
  average: (edgeId: string) => `/edges/${edgeId}/telemetry/average`,
};
