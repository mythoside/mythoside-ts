import { Surface } from "@/Design/Surface";
import { Color, Radius, Size, Spacing, TabularNumbers, TextStyle, TextStyles } from "@/Design/Tokens";

export type CharacterFact = {
  Label: string;
  Value: string;
  /** Ages, years and other numbers line up with tabular numerals. */
  IsNumeric?: boolean;
};

type FactListProps = {
  Facts: readonly CharacterFact[];
  /** Paper inside the stationery context panel; stationery on the paper character page. */
  Fill: Surface.Paper | Surface.Stationery;
};

const Fills: Readonly<Record<FactListProps["Fill"], Color>> = {
  [Surface.Paper]: Color.Paper,
  [Surface.Stationery]: Color.Stationery,
};

/** Key facts as label/value rows with hairlines between them (DESIGN.md › Context panel). */
export function FactList({ Facts, Fill }: FactListProps) {
  // The wider character page gives its rows more side padding than the panel does.
  const Padding = Fill === Surface.Stationery ? Spacing.Lg : Spacing.Md;

  return (
    <dl
      style={{
        margin: 0,
        padding: `${Spacing.Xs}px ${Padding}px`,
        background: Fills[Fill],
        border: `${Size.BorderWidth}px solid ${Color.Border}`,
        borderRadius: Radius.Lg,
      }}
    >
      {Facts.map((Fact, Index) => (
        <div
          key={Fact.Label}
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            gap: Spacing.Md,
            padding: `${Spacing.Sm}px 0`,
            borderTop: Index === 0 ? "none" : `${Size.BorderWidth}px solid ${Color.Border}`,
          }}
        >
          <dt style={{ ...TextStyles[TextStyle.LabelMd], color: Color.InkMuted }}>{Fact.Label}</dt>
          <dd
            style={{
              ...TextStyles[TextStyle.BodyMd],
              ...(Fact.IsNumeric ? TabularNumbers : {}),
              margin: 0,
              color: Color.Ink,
              textAlign: "right",
            }}
          >
            {Fact.Value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
