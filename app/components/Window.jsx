"use client";

import { useEffect, useRef } from "react";

export default function Window({ title, onClose, children, onKeyDown }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog ref={ref} className="window" aria-label={title} onKeyDown={onKeyDown}
      onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="window-inner">
        <div className="title-bar">
          <span>{title}</span>
          <button className="bevel" onClick={onClose} aria-label="Close">×</button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
