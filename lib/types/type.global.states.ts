// ----------- toasts -----------

type TToastType = "success" | "error" | "warning" | "info";

type TToast = {
  id: number;
  message: string;
  type: TToastType;
};

type TStateToastMessage = {
  toasts: TToast[];
  removeToast: (id: number) => void;
  showToast: (message: string, type?: TToastType) => void;
};

export type { TStateToastMessage };
