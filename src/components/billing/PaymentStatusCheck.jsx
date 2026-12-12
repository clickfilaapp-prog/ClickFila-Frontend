import React, { useEffect, useState } from "react";
import { getMySubscription } from "../../services/billing";

export default function PaymentStatusCheck({ onActive }) {
  const [checking, setChecking] = useState(false);
  const [message, setMessage] = useState("");
  const [verify, setVerify] = useState(null);

  useEffect(() => {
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
        const subscription = await getMySubscription();
        if (!active) return;
        if (subscription?.status === "ACTIVE") {
          active = false;
          onActive(subscription);
          return;
        }
        if (manual) setMessage("Pagamento ainda em confirmação, aguarde alguns instantes.");
      } catch {
        if (active && manual) setMessage("Não foi possível verificar agora. Tente novamente.");
      } finally {
        pending = false;
        if (active) {
          setChecking(false);
          if (attempts < 30) timer = window.setTimeout(() => check(false), 3000);
        }
      }
    }

    setVerify(() => () => check(true));
    timer = window.setTimeout(() => check(false), 3000);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [onActive]);

  return (
    <div>
      <button className="change-plan-button" type="button" disabled={!verify || checking} onClick={verify}>
        {checking ? "Verificando..." : "Verificar status"}
      </button>
      {message && <p className="payment-check-feedback" role="status">{message}</p>}
    </div>
  );
}
