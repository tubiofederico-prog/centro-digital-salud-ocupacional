"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { Icon } from "./Icon";

type Toast = { id: number; title: string; description?: string; tone?: "success" | "info" | "error" };

const ToastContext = createContext<{ toast: (t: Omit<Toast, "id">) => void }>({
  toast: () => {},
});

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toast = useCallback((t: Omit<Toast, "id">) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { ...t, id }]);
    setTimeout(() => setToasts((prev) => prev.filter((x) => x.id !== id)), 3800);
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="pointer-events-none fixed bottom-6 right-6 z-[100] flex w-full max-w-sm flex-col gap-3">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-soft animate-rise"
          >
            <div
              className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                t.tone === "error"
                  ? "bg-rose-100 text-rose-600"
                  : t.tone === "info"
                  ? "bg-brand-100 text-brand-600"
                  : "bg-emerald-100 text-emerald-600"
              }`}
            >
              <Icon name={t.tone === "error" ? "alert" : "checkCircle"} className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-slate-800">{t.title}</p>
              {t.description && <p className="mt-0.5 text-[13px] text-slate-500">{t.description}</p>}
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
