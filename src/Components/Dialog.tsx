"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { Surface, SurfaceProvider } from "@/Design/Surface";
import { Color, Layout, Radius, Shadow, Size, Spacing, TextStyle, TextStyles } from "@/Design/Tokens";

type DialogProps = {
  IsOpen: boolean;
  /** Called on Esc as well as from the caller's own buttons. */
  OnClose: () => void;
  Title: string;
  /** Bottom-right: secondary before primary, one primary or one danger. */
  Actions: ReactNode;
  children?: ReactNode;
};

/**
 * A native modal <dialog>: the browser traps focus, closes on Esc, and puts it
 * in the top layer. The scrim is dialog::backdrop in GlobalStyle.
 */
export function Dialog({ IsOpen, OnClose, Title, Actions, children }: DialogProps) {
  const Ref = useRef<HTMLDialogElement>(null);
  const TitleId = useId();

  useEffect(() => {
    const Element = Ref.current;
    if (!Element || !IsOpen) return;
    // Not every engine returns focus to the trigger on close, so do it here.
    const Trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (!Element.open) Element.showModal();
    return () => {
      Element.close();
      Trigger?.focus();
    };
  }, [IsOpen]);

  return (
    <dialog
      ref={Ref}
      aria-labelledby={TitleId}
      onCancel={(Event) => {
        // Esc: let the caller close it, so IsOpen stays the one source of truth.
        Event.preventDefault();
        OnClose();
      }}
      // Chromium may close on a repeated Esc despite preventDefault; keep IsOpen in step.
      // The close event arrives a task after close(), so it can belong to an earlier
      // close: React's Strict Mode (on in `next dev`) runs the effect above, its
      // cleanup and the effect again, and the cleanup's close event then lands on a
      // dialog that is open again. Only a dialog that is still closed reports it.
      onClose={(Event) => {
        if (IsOpen && !Event.currentTarget.open) OnClose();
      }}
      style={{
        width: Layout.DialogWidth,
        maxWidth: `calc(100vw - ${Spacing.Xxl}px)`,
        padding: Spacing.Lg,
        background: Color.Paper,
        color: Color.Ink,
        border: `${Size.BorderWidth}px solid ${Color.Border}`,
        borderRadius: Radius.Lg,
        boxShadow: Shadow.Sheet,
      }}
    >
      <SurfaceProvider Value={Surface.Paper}>
        <h2 id={TitleId} style={{ ...TextStyles[TextStyle.HeadlineMd], margin: 0 }}>
          {Title}
        </h2>
        {children && <div style={{ marginTop: Spacing.Md }}>{children}</div>}
        <div style={{ display: "flex", justifyContent: "flex-end", gap: Spacing.Sm, marginTop: Spacing.Lg }}>
          {Actions}
        </div>
      </SurfaceProvider>
    </dialog>
  );
}
