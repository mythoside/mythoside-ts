"use client";

import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";
import { DisabledStyle, FocusRing, StateTransition } from "@/Design/Interaction";
import { useHoverColor } from "@/Design/Surface";
import { Color, FontWeight, Radius, Size, Spacing, TextStyle, TextStyles } from "@/Design/Tokens";
import { useInteraction } from "@/Hooks/useInteraction";

export enum ButtonVariant {
  Primary = "primary",
  Secondary = "secondary",
  /** Only inside a confirmation dialog, in place of the primary button. */
  Danger = "danger",
}

type NativeProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "style">;

type ButtonProps = NativeProps & {
  Variant?: ButtonVariant;
  /** Leading icon (button-with-icon). */
  Icon?: ReactNode;
  /** The 44px button for a screen's main actions (landing, series overview). */
  IsLarge?: boolean;
  children: ReactNode;
};

/** An icon-only button must name itself for screen readers. */
type IconButtonProps = NativeProps & { Icon: ReactNode; "aria-label": string };

const VariantStyles: Readonly<Record<ButtonVariant, CSSProperties>> = {
  [ButtonVariant.Primary]: { background: Color.Primary, borderColor: Color.Primary, color: Color.OnPrimary },
  [ButtonVariant.Secondary]: { background: Color.Paper, borderColor: Color.BorderControl, color: Color.Ink },
  [ButtonVariant.Danger]: { background: Color.Danger, borderColor: Color.Danger, color: Color.OnDanger },
};

const BaseStyle: Readonly<CSSProperties> = {
  ...TextStyles[TextStyle.BodyMd],
  fontWeight: FontWeight.Medium,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: Spacing.Sm,
  height: Size.ButtonHeight,
  borderRadius: Radius.Default,
  borderWidth: Size.BorderWidth,
  borderStyle: "solid",
  cursor: "pointer",
  whiteSpace: "nowrap",
  transition: StateTransition("background-color"),
};

export function Button({
  Variant = ButtonVariant.Secondary,
  Icon,
  IsLarge = false,
  children,
  type = "button",
  ...Rest
}: ButtonProps) {
  const { IsHovered, IsFocusVisible, Handlers } = useInteraction(Rest.disabled);

  // DESIGN.md defines no hover for filled buttons; the paper one follows the
  // paper → desk hover rule.
  const HoverBackground = Variant === ButtonVariant.Secondary && IsHovered ? { background: Color.HoverRowOnPaper } : {};

  return (
    <button
      {...Rest}
      {...Handlers}
      type={type}
      style={{
        ...BaseStyle,
        ...VariantStyles[Variant],
        ...HoverBackground,
        padding: `0 ${IsLarge ? Spacing.Lg : Spacing.Md}px`,
        ...(IsLarge ? { height: Size.ButtonHeightLg, fontWeight: FontWeight.Semibold } : {}),
        ...FocusRing(IsFocusVisible),
        ...(Rest.disabled ? DisabledStyle : {}),
      }}
    >
      {Icon}
      {children}
    </button>
  );
}

export function IconButton({ Icon, type = "button", ...Rest }: IconButtonProps) {
  const { IsHovered, IsFocusVisible, Handlers } = useInteraction(Rest.disabled);
  const HoverColor = useHoverColor();

  return (
    <button
      {...Rest}
      {...Handlers}
      type={type}
      title={Rest.title ?? Rest["aria-label"]}
      style={{
        ...BaseStyle,
        width: Size.IconButton,
        padding: 0,
        background: IsHovered ? HoverColor : "transparent",
        borderColor: "transparent",
        color: Color.InkMuted,
        ...FocusRing(IsFocusVisible),
        ...(Rest.disabled ? DisabledStyle : {}),
      }}
    >
      {Icon}
    </button>
  );
}
