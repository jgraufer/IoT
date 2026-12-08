import { createApiClient } from '../../api/client';
import type { ApiClient } from '../../api/client';
import { EDGE_API_URL } from '../../api/config';
import type { ApiResponse } from '../../types/api';
import type * as CloudTarget from '../cloud';

/**
 * Capa de target del Edge-front: el Edge es la fuente de verdad de devices y
 * telemetría y solo gestiona su propia casa, así que las rutas NO llevan edgeId
 * (se ignora). Tipado contra target/cloud para que las dos formas no diverjan.
 */
/** Sesión del Edge, independiente de la del Cloud (token, refresh y caída propios). */
export const edgeApi: ApiClient | null = createApiClient(EDGE_API_URL, 'edge');

export const deviceClient = edgeApi.http;

/**
 * Casa fija del Edge-front: su id sale de GET /api/edge/info (público, funciona sin
 * sesión y sin Cloud). El nombre de la casa solo lo conoce el Cloud; con el Cloud
 * caído (modo degradado) la cabecera usa este nombre de reserva.
 */
export const localEdge: typeof CloudTarget.localEdge = {
  loadId: async () => {
    const { data } = await edgeApi.http.get<ApiResponse<{ edgeId: string }>>('/edge/info');
    return data.data.edgeId;
  },
  fallbackName: (edgeId) => `Casa ${edgeId.slice(0, 8)}`,
};

export const deviceRoutes: typeof CloudTarget.deviceRoutes = {
  devices: () => '/devices',
  device: (_e, deviceId) => `/devices/${deviceId}`,
  state: (_e, deviceId) => `/devices/${deviceId}/state`,
  commands: (_e, deviceId) => `/devices/${deviceId}/commands`,
  aggregate: (_e, deviceId) => `/devices/${deviceId}/telemetry/aggregate`,
  average: () => '/telemetry/average',
};
