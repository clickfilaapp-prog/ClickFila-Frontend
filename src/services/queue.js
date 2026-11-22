import { API_ROUTES } from "../routes/apiRoutes";
import { apiRequest } from "./api";

function normalizeQueueSummary(queue) {
  if (!queue) return queue;

  const status = String(queue.status || queue.queueStatus || "").toUpperCase();
  const rawActive =
    queue.isActive ??
    queue.active ??
    queue.isOpen ??
    queue.open ??
    queue.queueActive;
  const closedStatuses = new Set([
    "CLOSE",
    "CLOSED",
    "INACTIVE",
    "PAUSED",
    "FINISHED",
  ]);
  const openStatuses = new Set(["OPEN", "OPENED", "ACTIVE", "RUNNING"]);

  let isActive;
  if (closedStatuses.has(status)) isActive = false;
  else if (openStatuses.has(status)) isActive = true;
  else if (typeof rawActive === "string") {
    isActive = ["true", "1", "yes", "open", "active"].includes(
      rawActive.toLowerCase(),
    );
  } else {
    isActive = Boolean(rawActive);
  }

  return { ...queue, status, isActive };
}

export const getQueueByCode = async (ticketCode) =>
  normalizeQueueSummary(await apiRequest(API_ROUTES.queueByCode(ticketCode)));
export const getMyQueueStatus = () => apiRequest(API_ROUTES.myQueueStatus);
export const getQueueState = getMyQueueStatus;
export const getActiveEntry = async () =>
  (await getMyQueueStatus())?.activeEntry ?? null;
export const getLatestEntry = async () =>
  (await getMyQueueStatus())?.latestHistoricalEntry ?? null;
export const joinQueue = (queueSessionId, serviceName) =>
  apiRequest(API_ROUTES.joinQueue, {
    method: "POST",
    body: JSON.stringify({ queueSessionId, serviceName }),
  });
export const addWalkInQueueEntry = ({
  queueSessionId,
  serviceName,
  clientName,
  actionMemberId,
}) =>
  apiRequest(API_ROUTES.walkInQueueEntry, {
    method: "POST",
    body: JSON.stringify({
      queueSessionId,
      serviceName,
      clientName,
      actionMemberId,
    }),
  });
export const setQueueStatus = (activate) =>
  apiRequest(API_ROUTES.updateQueueStatus, {
    method: "PATCH",
    body: JSON.stringify({ activate }),
  });
export const updateQueueSettings = (settings) =>
  apiRequest(API_ROUTES.updateQueueSettings, {
    method: "PATCH",
    body: JSON.stringify(settings),
  });
export const updateQueuePrefix = (prefix) => updateQueueSettings({ prefix });
export const updateQueueTolerance = (toleranceMinutes) =>
  updateQueueSettings({ toleranceMinutes });
export const refreshQueueCode = () =>
  apiRequest(API_ROUTES.refreshQueueCode, { method: "POST" });

export const createQueueSession = async () => {
  try {
    return await apiRequest(API_ROUTES.createQueueSession, { method: "POST" });
  } catch (error) {
    if (error.status === 409 && error.code === "QUEUE_ALREADY_EXISTS") {
      console.log("Fila inativa encontrada. A carregar sessão existente...");

      const dashboard = await getProfessionalDashboard({ force: true });

      return {
        id: dashboard?.sessionId,
        ticketCode: dashboard?.ticketCode,
        isActive: dashboard?.isActive ?? false,
      };
    }

    throw error;
  }
};

function normalizeQueueEntry(entry) {
  if (!entry) return entry;
  return {
    ...entry,
    clientName:
      entry.clientName ||
      entry.userName ||
      entry.customerName ||
      entry.client?.name ||
      entry.user?.name ||
      entry.customer?.name ||
      entry.name ||
      "",
    serviceName:
      entry.serviceName ||
      entry.service?.name ||
      entry.observation ||
      entry.notes ||
      "",
  };
}
let dashboardRequest = null;
let dashboardCache = null;
let dashboardCacheTime = 0;
const DASHBOARD_DEDUPLICATION_MS = 750;

export async function getProfessionalDashboard({ force = false } = {}) {
  const now = Date.now();
  // A forced refresh may bypass cached data, but it must never duplicate an
  // identical request that is already in flight.
  if (dashboardRequest) return dashboardRequest;
  if (
    !force &&
    dashboardCache &&
    now - dashboardCacheTime < DASHBOARD_DEDUPLICATION_MS
  ) {
    return dashboardCache;
  }

  dashboardRequest = loadProfessionalDashboard();
  try {
    const dashboard = await dashboardRequest;
    dashboardCache = dashboard;
    dashboardCacheTime = Date.now();
    return dashboard;
  } finally {
    dashboardRequest = null;
  }
}

export function hasProfessionalSetup(dashboard) {
  return Boolean(
    dashboard?.businessId ||
      dashboard?.business?.id ||
      dashboard?.sessionId ||
      dashboard?.ticketCode,
  );
}

export function clearProfessionalDashboardCache() {
  dashboardCache = null;
  dashboardCacheTime = 0;
}

async function loadProfessionalDashboard() {
  const dashboard = await apiRequest(API_ROUTES.professionalDashboard);
  if (!dashboard) return null;
  return {
    ...dashboard,
    emailVerified:
      dashboard.emailVerified ??
      dashboard.email_verified ??
      dashboard.user?.emailVerified ??
      dashboard.user?.email_verified ??
      null,
    businessId:
      dashboard.businessId ||
      dashboard.business?.id ||
      dashboard.business?.businessId ||
      null,
    sessionId:
      dashboard.sessionId ||
      dashboard.queueSessionId ||
      dashboard.activeQueueSessionId ||
      dashboard.queueSession?.id ||
      dashboard.activeSession?.id ||
      dashboard.id ||
      null,
    activeQueue: (dashboard.activeQueue || []).map(normalizeQueueEntry),
  };
}
export const createBusiness = (name, cpfCnpj) =>
  apiRequest(API_ROUTES.businesses, {
    method: "POST",
    body: JSON.stringify({
      name: name.trim(),
      cpfCnpj: cpfCnpj.replace(/\D/g, ""),
    }),
  });
export const reactivateBusiness = () =>
  apiRequest(API_ROUTES.reactivateBusiness, { method: "PUT" });
export const deactivateBusiness = () =>
  apiRequest(API_ROUTES.deactivateBusiness, { method: "PUT" });
export const getMyBusiness = () => apiRequest(API_ROUTES.myBusiness);
export const updateMyBusiness = (name) =>
  apiRequest(API_ROUTES.myBusiness, {
    method: "PATCH",
    body: JSON.stringify({ name: name.trim() }),
  });
export const callNext = (sessionId, actionMemberId) =>
  apiRequest(API_ROUTES.callNext(sessionId), {
    method: "POST",
    body: JSON.stringify({ actionMemberId }),
  });
export const startService = (entryId, sessionId) =>
  apiRequest(API_ROUTES.startService(entryId), {
    method: "PATCH",
    body: JSON.stringify({ sessionId }),
  });
export const finishService = (entryId) =>
  apiRequest(API_ROUTES.finishService(entryId), { method: "PATCH" });
export const cancelEntry = (entryId) =>
  apiRequest(API_ROUTES.cancelEntry(entryId), { method: "PATCH" });
export const requeueEntry = (entryId, sessionId) =>
  apiRequest(API_ROUTES.requeueEntry(entryId), {
    method: "PATCH",
    body: JSON.stringify({ sessionId }),
  });
