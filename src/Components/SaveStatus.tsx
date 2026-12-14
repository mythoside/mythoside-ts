"use client";

import { FocusRing } from "@/Design/Interaction";
import { Color, Radius, Size, Spacing, TextStyle, TextStyles } from "@/Design/Tokens";
import { useInteraction } from "@/Hooks/useInteraction";
import { Icon, IconName } from "./Icon";

export enum SaveState {
  Saving = "saving",
  Saved = "saved",
  Failed = "failed",
}

type SaveStatusProps = {
  State: SaveState;
  /** Shown as "Try again" when saving failed. */
  OnRetry?: () => void;
};

/** DESIGN.md › Components › Save status: a polite live region in label-md. */
export function SaveStatus({ State, OnRetry }: SaveStatusProps) {
  const Retry = useInteraction();

  return (
    <span
      aria-live="polite"
      style={{
        ...TextStyles[TextStyle.LabelMd],
        display: "inline-flex",
        alignItems: "center",
        gap: Spacing.Xs,
        color: State === SaveState.Failed ? Color.Danger : Color.InkMuted,
      }}
    >
      {State === SaveState.Saving && "Saving…"}
      {State === SaveState.Saved && (
        <>
          <Icon Name={IconName.CircleCheck} Dimension={Size.IconSm} Tint={Color.Success} />
          Saved to disk
        </>
      )}
      {State === SaveState.Failed && (
        <>
          Couldn&apos;t save to disk
          {OnRetry && (
            <button
              type="button"
              {...Retry.Handlers}
              onClick={OnRetry}
              style={{
                padding: 0,
                background: "transparent",
                border: "none",
                borderRadius: Radius.Sm,
                color: Color.TerracottaInk,
                textDecoration: Retry.IsHovered ? "underline" : "none",
                cursor: "pointer",
                ...FocusRing(Retry.IsFocusVisible),
              }}
            >
              Try again
            </button>
          )}
        </>
      )}
    </span>
  );
}
