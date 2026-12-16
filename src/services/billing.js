import { API_ROUTES } from "../routes/apiRoutes";
import { apiRequest } from "./api";

export const getPlans = () =>
  apiRequest(API_ROUTES.plans, { method: "GET", skipAuth: true });

export const getMySubscription = (signal) =>
  apiRequest(API_ROUTES.mySubscription, { signal });

const wait = (milliseconds) =>
  new Promise((resolve) => window.setTimeout(resolve, milliseconds));

export async function pollSubscriptionUntilActive({
  intervalMs = 2000,
  timeoutMs = 15000,
} = {}) {
  const deadline = Date.now() + timeoutMs;
  let subscription = await getMySubscription();

  while (
    String(subscription?.status || "").toUpperCase() !== "ACTIVE" &&
    Date.now() < deadline
  ) {
    await wait(Math.min(intervalMs, Math.max(0, deadline - Date.now())));
    subscription = await getMySubscription();
  }

  return {
    active: String(subscription?.status || "").toUpperCase() === "ACTIVE",
    subscription,
  };
}

export const createSubscriptionCheckout = (checkoutData) =>
  apiRequest(API_ROUTES.subscriptionCheckout, {
    method: "POST",
    body: checkoutData,
  });

export const reactivateSubscription = (paymentData) =>
  apiRequest(API_ROUTES.subscriptionReactivate, { method: "POST", body: paymentData });

/**
 * @typedef {Object} CheckoutResponseDTO
 * @property {string|null} gatewaySubscriptionId
 * @property {string|null} gatewayInvoiceId
 * @property {string|null} pixQrCodeBase64
 * @property {string|null} pixCopiaECola
 * @property {boolean} [alreadyPaid]
 */

/** @returns {Promise<CheckoutResponseDTO|void>} */
export const regularizeSubscription = (paymentData) =>
  apiRequest(API_ROUTES.subscriptionRegularize, {
    method: "POST",
    body: paymentData,
  });

export const getSubscriptionPixQrCode = () =>
  apiRequest(API_ROUTES.subscriptionPixQrCode, { method: "GET" });

export const changeSubscriptionPlan = (planData) =>
  apiRequest(API_ROUTES.subscriptionPlan, {
    method: "PUT",
    body: planData,
  });

export const updateSubscriptionPaymentMethod = (paymentData) =>
  apiRequest(API_ROUTES.subscriptionPaymentMethod, {
    method: "PUT",
    body: paymentData,
  });

export const cancelSubscription = (businessId) =>
  apiRequest(API_ROUTES.cancelSubscription(businessId), { method: "POST" });
