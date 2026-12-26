import React, { useEffect, useState } from "react";
import { getMySubscription } from "../../services/billing";

const MAX_ATTEMPTS = 13;
const INTERVAL_MS = 4000;

export default function PaymentStatusCheck({ onResult }) {
  const [checking, setChecking] = useState(false);
  const [message, setMessage] = useState("");
  const [verify, setVerify] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    let pending = false;
    let attempts = 0;
    let timer;

    async function check(manual) {
      if (!active || pending) return;
      window.clearTimeout(timer);
      pending = true;
      setChecking(true);
      if (manual) setMessage("");
      else attempts += 1;
      try {
        const subscription = await getMySubscription(controller.signal);
        if (!active) return;
        if (onResult(subscription)) {
          active = false;
          return;
        }
        if (manual) setMessage("Pagamento ainda em confirmação, aguarde alguns instantes.");
      } catch {
        if (active && manual) setMessage("Não foi possível verificar agora. Tente novamente.");
      } finally {
        pending = false;
        if (active) {
          setChecking(false);
          if (attempts < MAX_ATTEMPTS) {
            timer = window.setTimeout(() => check(false), INTERVAL_MS);
          } else if (!manual) {
            setMessage("A verificação automática terminou. Use Verificar status para consultar novamente.");
          }
        }
      }
    }

    setVerify(() => () => check(true));
    timer = window.setTimeout(() => check(false), 0);
    return () => {
      active = false;
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [onResult]);

  return (
    <div>
      <button className="change-plan-button" type="button" disabled={!verify || checking} onClick={verify}>
        {checking ? "Verificando..." : "Verificar status"}
      </button>
      {message && <p className="payment-check-feedback" role="status">{message}</p>}
    </div>
  );
}
