export const API_ROUTES = Object.freeze({
  // --- AUTH & USERS ---
  login: "/api/auth/login",
  refresh: "/api/auth/refresh",
  reactivate: "/api/auth/reactivate",
  reactivateOAuth2: "/api/auth/reactivate/oauth2",
  registerClient: "/api/users/client",
  registerProfessional: "/api/users/professional",
  myUserProfile: "/api/users/me",
  upgradeMyRole: "/api/users/me/upgrade-role",
  downgradeToClient: "/api/users/me/downgrade-to-client",
  myUserPassword: "/api/users/me/password",
  verifyEmail: "/api/users/verify-email",
  resendEmailOtp: "/api/users/resend-otp",
  completeTutorial: "/api/users/me/tutorial",
  lgpdConsent: "/api/v1/lgpd-consents",
  subscribeNotifications: "/api/notifications/subscribe",

  // --- PASSWORD RECOVERY ---
  requestPasswordReset: "/api/auth/password-resets",
  validatePasswordReset: "/api/auth/password-resets/validate",
  resetPassword: "/api/auth/passwords",

  // --- QUEUE SESSIONS ---
  createQueueSession: "/api/queue-sessions",
  updateQueueStatus: "/api/queue-sessions/me/status",
  updateQueueSettings: "/api/queue-sessions/me",
  refreshQueueCode: "/api/queue-sessions/me/ticket-code",
  professionalDashboard: "/api/dashboard/professional",
  businesses: "/api/businesses",
  reactivateBusiness: "/api/businesses/reactivate",
  myBusiness: "/api/businesses/me",
  deactivateBusiness: "/api/businesses/deactivate",
  plans: "/api/plans",
  mySubscription: "/api/subscriptions/me",
  subscriptionCheckout: "/api/subscriptions/checkout",
  subscriptionReactivate: "/api/subscriptions/reactivate",
  subscriptionRegularize: "/api/subscriptions/regularize",
  subscriptionPixQrCode: "/api/subscriptions/pix-qr-code",
  subscriptionPlan: "/api/subscriptions/plan",
  subscriptionPaymentMethod: "/api/subscriptions/payment-method",
  cancelSubscription: (businessId) =>
    `/api/subscriptions/cancel/${encodeURIComponent(businessId)}`,
  teamInvites: "/api/team-invites",
  myTeamInvites: "/api/team-invites/me",
  acceptTeamInvite: (inviteId) =>
    `/api/team-invites/${encodeURIComponent(inviteId)}/accept`,
  declineTeamInvite: (inviteId) =>
    `/api/team-invites/${encodeURIComponent(inviteId)}/decline`,
  quickTeamMember: "/api/team-members/quick-create",
  leaveTeam: "/api/team-members/leave",
  removeTeamMember: (memberId) =>
    `/api/team-members/${encodeURIComponent(memberId)}`,
  queueByCode: (ticketCode) =>
    `/api/queue-sessions/tickets/${encodeURIComponent(ticketCode)}`,

  // --- QUEUE ENTRIES ---
  myQueueStatus: "/api/queue-entries/me/status",
  joinQueue: "/api/queue-entries",
  walkInQueueEntry: "/api/queue-entries/walk-in",
  callNext: (sessionId) =>
    `/api/queue-entries/sessions/${encodeURIComponent(sessionId)}/next`,
  startService: (entryId) =>
    `/api/queue-entries/${encodeURIComponent(entryId)}/start`,
  finishService: (entryId) =>
    `/api/queue-entries/${encodeURIComponent(entryId)}/finish`,
  cancelEntry: (entryId) =>
    `/api/queue-entries/${encodeURIComponent(entryId)}/cancel`,
  requeueEntry: (entryId) =>
    `/api/queue-entries/${encodeURIComponent(entryId)}/requeue`,
});
