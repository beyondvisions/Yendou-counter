import { createToaster, Toaster } from "@chakra-ui/react";
import styles from "./Counter.module.css";

export const toaster = createToaster({
  placement: "bottom",
  pauseOnPageIdle: true,
});

function CheckIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#74C898" fillOpacity="0.2" />
      <path
        d="M7 12.5l3.5 3.5 6.5-7"
        stroke="#74C898"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AppToaster() {
  return (
    <Toaster toaster={toaster}>
      {(toast) => (
        <div className={styles.toast} role="status" aria-live="polite">
          <div className={styles.toastBorder} />
          <div className={styles.toastIcon}>
            <CheckIcon />
          </div>
          <div className={styles.toastBody}>
            <p className={styles.toastTitle}>{String(toast.title ?? "")}</p>
            <p className={styles.toastSub}>{String(toast.description ?? "")}</p>
          </div>
        </div>
      )}
    </Toaster>
  );
}
