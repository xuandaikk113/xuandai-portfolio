import { useLayoutEffect, useRef } from "react";
import { close } from "../assets";

export default function PreviewDialog({ open, onClose, labelId, children }) {
  const dialogRef = useRef(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) dialog.showModal();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelId}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="fixed inset-0 m-auto max-h-[88dvh] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto rounded-2xl bg-transparent text-white backdrop:bg-black/75"
    >
      {open && (
        <div className="rounded-2xl border border-white/10 bg-tertiary">
          <div className="sticky top-0 z-10 flex justify-end bg-tertiary px-3 pt-3">
            <button
              type="button"
              aria-label="Close preview"
              className="secondary-action h-11 w-11 px-0"
              onClick={() => dialogRef.current.close()}
            >
              <img src={close} alt="" width="20" height="20" />
            </button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  );
}
