import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface UniverseDialogProps {
  open: boolean;
  onClose: () => void;
  titleId: string;
  children: React.ReactNode;
  maxWidthClass?: string;
}

/**
 * Accessible native <dialog> wrapper following Modern Web Guidance:
 * - Uses showModal() for native top layer, inert backdrop, focus return, and Esc dismissal
 * - Supports closedby="any" plus light-dismiss pointer fallback for Safari
 * - Never sets redundant role="dialog" or aria-modal
 */
export const UniverseDialog: React.FC<UniverseDialogProps> = ({
  open,
  onClose,
  titleId,
  children,
  maxWidthClass = 'max-w-xl',
}) => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Light-dismiss fallback when closedby="any" is unsupported
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', handleClose);

    let cleanupPointer: (() => void) | undefined;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      const onDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      cleanupPointer = () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanupPointer?.();
    };
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as Record<string, string>)}
      className={`w-full ${maxWidthClass}`}
    >
      <div className="relative paper-card rounded-[28px] overflow-hidden max-h-[86dvh] flex flex-col">
        <button
          type="button"
          onClick={() => ref.current?.close()}
          aria-label="Close dialog"
          autoFocus
          className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full flex items-center justify-center bg-white/85 hover:bg-blush-100 border border-blush-200/70 text-plum-800 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
        <div className="overflow-y-auto">{children}</div>
      </div>
    </dialog>
  );
};
