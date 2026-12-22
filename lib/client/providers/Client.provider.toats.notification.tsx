"use client";

import { useToast } from "../states/client.state.toast";

const ComponentClientProviderToatsNotification = () => {
  const toasts = useToast((state) => state.toasts);
  const removeToast = useToast((state) => state.removeToast);

  return (
    <div className="fixed top-0 p-5 z-50 flex flex-col gap-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`p-4 rounded-lg shadow-lg text-white ${
            toast.type === "success"
              ? "bg-green-600"
              : toast.type === "error"
                ? "bg-red-600"
                : toast.type === "warning"
                  ? "bg-yellow-600"
                  : "bg-blue-600"
          }`}
        >
          <div className="flex items-center gap-3">
            <span>{toast.message}</span>

            <button onClick={() => removeToast(toast.id)}>×</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ComponentClientProviderToatsNotification;
