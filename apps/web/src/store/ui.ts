import { create } from 'zustand';

type Toast = {
  id?: string;
  ttlMs?: number;
  title: string;
  description?: string;
  kind: ToastKind;
};

type ToastKind = 'success' | 'error' | 'info';
type UIState = {
  toasts: Toast[];
  processing: boolean;
  showToast: (t: Toast) => void;
  dismissToast: (title: string) => void;
  setProcessing: (on: boolean) => void;
};

export const useUI = create<UIState>((set, get) => ({
  toasts: [],
  processing: false,
  showToast: ({ title, ttlMs = 5000, ...t }) => {
    const toast: Toast = { title: title ?? crypto.randomUUID(), ...t };
    set({ toasts: [...get().toasts, toast] });
    setTimeout(() => get().dismissToast(toast.title), ttlMs);
  },
  dismissToast: (id) => set({ toasts: get().toasts.filter((t) => t.title !== id) }),
  setProcessing: (on) => set({ processing: on }),
}));
