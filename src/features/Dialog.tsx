import { X } from 'lucide-react';
import { useEffect, useRef, type ReactNode, type MouseEvent } from 'react';

export function Dialog({
  title,
  onClose,
  children,
  className = '',
  onClick,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
  className?: string;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const previous = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      if (previous instanceof HTMLElement && previous.isConnected)
        previous.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className={`dialog ${className}`}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === ref.current) onClose();
        else onClick?.(event);
      }}
    >
      <div className="dialog-inner">
        <div className="dialog-bar">
          <span className="eyebrow">
            <span className="dot" />
            {title}
          </span>
          <button
            className="icon-button"
            type="button"
            aria-label={`Close ${title}`}
            onClick={onClose}
            autoFocus
          >
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
