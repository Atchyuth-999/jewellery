import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export function ToastRegion() {
  const { toasts, dismissToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100%-2.5rem)] sm:w-auto"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="bg-[#3B3028] text-[#F8F4EC] border border-[#D4AF37]/50 px-4 py-3 shadow-xl flex items-center gap-3 text-[13.5px]"
        >
          {toast.tone === 'success' && <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />}
          {toast.tone === 'info' && <Info className="w-4 h-4 text-[#D4AF37] shrink-0" />}
          {toast.tone === 'error' && <AlertCircle className="w-4 h-4 text-[#D4AF37] shrink-0" />}
          <span className="flex-1 leading-snug">{toast.text}</span>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="text-[#F8F4EC]/70 hover:text-[#FFFFFF]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
