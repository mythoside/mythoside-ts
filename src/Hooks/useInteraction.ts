"use client";

import { useState, type FocusEvent } from "react";

/**
 * Inline styles cannot express :hover, :focus-visible, or :focus-within, so
 * components track those states here and pick their token values from them.
 */
export function useInteraction(IsDisabled = false) {
  const [IsHovered, SetIsHovered] = useState(false);
  const [IsFocusVisible, SetIsFocusVisible] = useState(false);
  const [IsFocusWithin, SetIsFocusWithin] = useState(false);

  const Handlers = {
    onPointerEnter: () => SetIsHovered(true),
    onPointerLeave: () => SetIsHovered(false),
    // React's onFocus bubbles, so a container also hears focus on its children;
    // only the element itself can match :focus-visible.
    onFocus: (Event: FocusEvent<HTMLElement>) => {
      SetIsFocusWithin(true);
      SetIsFocusVisible(Event.target === Event.currentTarget && Event.currentTarget.matches(":focus-visible"));
    },
    onBlur: (Event: FocusEvent<HTMLElement>) => {
      SetIsFocusVisible(false);
      if (!Event.currentTarget.contains(Event.relatedTarget)) SetIsFocusWithin(false);
    },
  };

  // A control disabled under the pointer gets no pointerleave (pointer-events: none).
  return {
    IsHovered: IsHovered && !IsDisabled,
    IsFocusVisible,
    IsFocusWithin,
    Handlers,
  };
}
