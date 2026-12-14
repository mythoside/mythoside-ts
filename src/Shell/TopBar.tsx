"use client";

import { Breadcrumb, type BreadcrumbItem, Icon, IconButton, IconName, SaveState, SaveStatus } from "@/Components";
import { Color, Size, Spacing, TabularNumbers, TextStyle, TextStyles } from "@/Design/Tokens";
import { WordCountLabel } from "./Types";

export type TopBarProps = {
  Breadcrumb: readonly BreadcrumbItem[];
  /** Words in the open chapter; left out when no chapter is open. */
  WordCount?: number;
  SaveState: SaveState;
  OnRetrySave?: () => void;
};

type PanelToggle = {
  /** What the context panel holds, for the toggle's label ("character sheet"). */
  PanelLabel: string;
  PanelId: string;
  IsPanelOpen: boolean;
  OnTogglePanel: () => void;
};

/** DESIGN.md › Components › Top bar: breadcrumb left, save status and panel toggle right. */
export function TopBar({
  Breadcrumb: Items,
  WordCount,
  SaveState: State,
  OnRetrySave,
  PanelLabel,
  PanelId,
  IsPanelOpen,
  OnTogglePanel,
}: TopBarProps & PanelToggle) {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: Spacing.Md,
        padding: `${Spacing.Sm}px ${Spacing.Lg}px`,
        background: Color.Desk,
        borderBottom: `${Size.BorderWidth}px solid ${Color.Border}`,
      }}
    >
      <Breadcrumb Items={Items} />
      <div style={{ display: "flex", alignItems: "center", gap: Spacing.Lg }}>
        {WordCount !== undefined && (
          <span style={{ ...TextStyles[TextStyle.LabelMd], ...TabularNumbers, color: Color.InkMuted }}>
            {WordCountLabel(WordCount)}
          </span>
        )}
        <SaveStatus State={State} OnRetry={OnRetrySave} />
        <IconButton
          Icon={<Icon Name={IsPanelOpen ? IconName.PanelRightClose : IconName.PanelRightOpen} />}
          aria-label={`${IsPanelOpen ? "Collapse" : "Open"} ${PanelLabel}`}
          aria-expanded={IsPanelOpen}
          aria-controls={PanelId}
          onClick={OnTogglePanel}
        />
      </div>
    </header>
  );
}
