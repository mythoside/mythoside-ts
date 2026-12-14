"use client";

import { Breadcrumb, type BreadcrumbItem, Icon, IconButton, IconName, SaveState, SaveStatus } from "@/Components";
import { Color, Size, Spacing, TabularNumbers, TextStyle, TextStyles } from "@/Design/Tokens";

export type TopBarProps = {
  Breadcrumb: readonly BreadcrumbItem[];
  /** What the screen counts: "1,840 words", "11,200 total words", "6 entries". */
  Summary?: string;
  SaveState: SaveState;
  OnRetrySave?: () => void;
};

export type PanelToggle = {
  /** What the context panel holds, for the toggle's label ("character sheet"). */
  PanelLabel: string;
  PanelId: string;
  IsPanelOpen: boolean;
  OnTogglePanel: () => void;
};

/**
 * DESIGN.md › Components › Top bar: breadcrumb left; a count, save status
 * and, on screens with a context panel, its toggle right.
 */
export function TopBar({
  Breadcrumb: Items,
  Summary,
  SaveState: State,
  OnRetrySave,
  Panel,
}: TopBarProps & { Panel?: PanelToggle }) {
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
        {Summary && (
          <span style={{ ...TextStyles[TextStyle.LabelMd], ...TabularNumbers, color: Color.InkMuted }}>{Summary}</span>
        )}
        <SaveStatus State={State} OnRetry={OnRetrySave} />
        {Panel && (
          <IconButton
            Icon={<Icon Name={Panel.IsPanelOpen ? IconName.PanelRightClose : IconName.PanelRightOpen} />}
            aria-label={`${Panel.IsPanelOpen ? "Collapse" : "Open"} ${Panel.PanelLabel}`}
            aria-expanded={Panel.IsPanelOpen}
            aria-controls={Panel.PanelId}
            onClick={Panel.OnTogglePanel}
          />
        )}
      </div>
    </header>
  );
}
