import React, { useEffect, useState } from "react";

const SERVICE_LABELS = {
  googlemaps: "Google Maps",
  youtube: "YouTube",
};

function getKlaroManager() {
  if (typeof window === "undefined") {
    return null;
  }
  const klaro = window.klaro;
  if (!klaro || typeof klaro.getManager !== "function") {
    return null;
  }
  try {
    return klaro.getManager();
  } catch {
    return null;
  }
}

export default function KlaroElement({ children, kname, label }) {
  const serviceLabel = label || SERVICE_LABELS[kname] || kname;
  const [isAllowed, setIsAllowed] = useState(false);

  useEffect(() => {
    const manager = getKlaroManager();
    if (!manager) {
      return undefined;
    }

    const syncConsent = () => {
      setIsAllowed(Boolean(manager.states && manager.states[kname] === true));
    };

    syncConsent();

    const watcher = {
      update(_mgr, eventName) {
        if (eventName === "applyConsents") {
          syncConsent();
        }
      },
    };

    manager.watch(watcher);
    return () => {
      manager.unwatch(watcher);
    };
  }, [kname]);

  const handleAllowService = () => {
    const manager = getKlaroManager();
    if (manager) {
      manager.updateConsent(kname, true);
      manager.saveAndApplyConsents("contextual-accept");
      return;
    }
    setIsAllowed(true);
  };

  const handleOpenSettings = (e) => {
    e.preventDefault();
    if (
      typeof window !== "undefined" &&
      window.klaro &&
      typeof window.klaro.show === "function"
    ) {
      window.klaro.show(undefined, true);
    }
  };

  if (isAllowed) {
    return <>{children}</>;
  }

  return (
    <div className="klaro-blocked">
      <p className="klaro-blocked__title">
        Externer Inhalt von <strong>{serviceLabel}</strong> ist blockiert.
      </p>
      <p className="klaro-blocked__text">
        Beim Laden dieses Inhalts werden Daten (z. B. Ihre IP-Adresse) an{" "}
        {serviceLabel} übertragen. Weitere Infos finden Sie in unserer{" "}
        <a href="/Datenschutz/">Datenschutzerklärung</a>.
      </p>
      <div className="klaro-blocked__actions">
        <button
          type="button"
          className="button button--primary"
          onClick={handleAllowService}
        >
          {serviceLabel} laden
        </button>
        <button
          type="button"
          className="button button--secondary"
          onClick={handleOpenSettings}
        >
          Cookie-Einstellungen ändern
        </button>
      </div>
    </div>
  );
}
