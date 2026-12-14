"use client";

import { Breadcrumb, type BreadcrumbItem, Icon, IconButton, IconName, SaveState, SaveStatus } from "@/Components";
import { Color, Size, Spacing, TabularNumbers, TextStyle, TextStyles } from "@/Design/Tokens";
import { TotalWordCountLabel, WordCountLabel } from "./Types";

export type TopBarProps = {
  Breadcrumb: readonly BreadcrumbItem[];
  /** Words in the open chapter, or in the whole series with IsSeriesTotal. */
  WordCount?: number;
  /** Labels the count as the series total ("11,200 total words"). */
  IsSeriesTotal?: boolean;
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
 * DESIGN.md › Components › Top bar: breadcrumb left; word count, save status
 * and, on screens with a context panel, its toggle right.
 */
export function TopBar({
  Breadcrumb: Items,
  WordCount,
  IsSeriesTotal = false,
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
        {WordCount !== undefined && (
          <span style={{ ...TextStyles[TextStyle.LabelMd], ...TabularNumbers, color: Color.InkMuted }}>
            {IsSeriesTotal ? TotalWordCountLabel(WordCount) : WordCountLabel(WordCount)}
          </span>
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
