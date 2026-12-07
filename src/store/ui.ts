import { create } from 'zustand';
import type { IconName } from '@components/ui/icon-glyphs';

export type SheetKey =
  | 'pay'
  | 'schedule'
  | 'promo'
  | 'safety'
  | 'share'
  | 'cancel'
  | 'addCard'
  | 'item'
  | 'efilter'
  | 'stripe'
  | 'vehicle';

export type Toast = {
  id: number;
  title: string;
  sub: string;
  icon: IconName;
};

type UIState = {
  sheet: SheetKey | null;
  openSheet: (key: SheetKey) => void;
  closeSheet: () => void;
  toast: Toast | null;
  showToast: (title: string, sub?: string, icon?: IconName) => void;
  hideToast: () => void;
};

let toastTimer: ReturnType<typeof setTimeout> | undefined;

export const useUI = create<UIState>()((set) => ({
  sheet: null,

  openSheet: (sheet) => set({ sheet }),

  closeSheet: () => set({ sheet: null }),

  toast: null,

  showToast: (title, sub = '', icon = 'check_circle') => {
    clearTimeout(toastTimer);

    set({
      toast: {
        id: Date.now(),
        title,
        sub,
        icon,
      },
    });

    toastTimer = setTimeout(() => {
      set({ toast: null });
    }, 2600);
  },

  hideToast: () => set({ toast: null }),
}));

export const toast = (title: string, sub?: string, icon?: IconName) =>
  useUI.getState().showToast(title, sub, icon);

export const openSheet = (key: SheetKey) =>
  useUI.getState().openSheet(key);

export const closeSheet = () =>
  useUI.getState().closeSheet();