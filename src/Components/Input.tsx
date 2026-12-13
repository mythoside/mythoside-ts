"use client";

import { useId, type InputHTMLAttributes } from "react";
import { DisabledStyle, FocusRing, StateTransition } from "@/Design/Interaction";
import { Color, Radius, Size, Spacing, TextStyle, TextStyles } from "@/Design/Tokens";
import { useInteraction } from "@/Hooks/useInteraction";

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "style"> & {
  /** Always shown above the field; a placeholder never replaces it. */
  Label: string;
  /** Names the fix ("Title can't be empty"); turns the border danger. */
  Error?: string;
};

export function Input({ Label, Error, ...Rest }: InputProps) {
  const InputId = useId();
  const ErrorId = useId();
  const { IsFocusVisible, Handlers } = useInteraction(Rest.disabled);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: Spacing.Xs, ...(Rest.disabled ? DisabledStyle : {}) }}>
      <label htmlFor={InputId} style={{ ...TextStyles[TextStyle.LabelMd], color: Color.Ink }}>
        {Label}
      </label>
      <input
        {...Rest}
        {...Handlers}
        id={InputId}
        aria-invalid={Error ? true : undefined}
        aria-describedby={Error ? ErrorId : undefined}
        style={{
          ...TextStyles[TextStyle.BodyMd],
          height: Size.InputHeight,
          padding: `0 ${Spacing.Md - Spacing.Xs}px`,
          background: Color.Paper,
          color: Color.Ink,
          border: `${Size.BorderWidth}px solid ${Error ? Color.Danger : Color.BorderControl}`,
          borderRadius: Radius.Default,
          transition: StateTransition("border-color"),
          ...FocusRing(IsFocusVisible),
        }}
      />
      {Error && (
        <span id={ErrorId} style={{ ...TextStyles[TextStyle.LabelMd], color: Color.Danger }}>
          {Error}
        </span>
      )}
    </div>
  );
}
