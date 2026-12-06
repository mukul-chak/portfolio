import path from "node:path";
import { Document, Font, Link, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import { copy, fill } from "@/content/copy";

const { site, experience, education, teaching, resume } = copy;

const FONTS = path.join(process.cwd(), "public/fonts");

// The site's own faces, embedded (subset) in the PDF. Weight 500 is the
// SemiExtendedMedium cut, as in layout.tsx.
Font.register({
  family: "Reform",
  fonts: [
    { src: path.join(FONTS, "Reform-GroteskRegular.otf"), fontWeight: 400 },
    { src: path.join(FONTS, "Reform-GroteskSemiExtendedMedium.otf"), fontWeight: 500 },
  ],
});
Font.register({ family: "Monument", src: path.join(FONTS, "MonumentRegular.otf") });
// No automatic hyphenation — the site doesn't hyphenate either.
Font.registerHyphenationCallback((word) => [word]);

// Light-mode AlignUI tokens. text-* as on the page; rules use stroke-sub-300
// (one tier darker than the page's stroke-soft-200), since #eaecf0 is too
// faint to survive most printers.
const C = {
  strong: "#0e121b", // text-strong-950
  sub: "#525866", // text-sub-600
  soft: "#99a0ae", // text-soft-400
  rule: "#cacfd8", // stroke-sub-300
};

// The page's type, scaled 18px → 10pt: body, titles and designations share
// one size as on the site; dates in Monument at the eyebrow's 16/18 ratio.
const BODY = 10;
const LEADING = 13.5;
const DATE = 9;

// Letter, 0.75in side margins. The date column is a quarter of the measure,
// echoing the site's channel (310 of the frame's 1240).
const MARGIN = 54;
// Top and bottom tighter than the sides (0.44in vs 0.75in), so the full
// history — every role, Education and Teaching — holds one sheet.
const MARGIN_Y = 32;

// Line heights in absolute points. A unitless lineHeight in react-pdf
// multiplies the font's own line height (ascent + descent + gap), not its
// size — on Reform, 1.5 came out ~21pt, not 15.
const pt = (n: number) => `${n}pt`;
const MEASURE = 612 - MARGIN * 2;
const DATE_COL = MEASURE / 4;
const COLUMN_GAP = 24;

const s = StyleSheet.create({
  page: { paddingVertical: MARGIN_Y, paddingHorizontal: MARGIN, fontFamily: "Reform", fontSize: BODY, color: C.sub },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  name: { fontWeight: 500, color: C.strong, lineHeight: pt(LEADING) },
  contact: { fontFamily: "Monument", fontSize: DATE, lineHeight: pt(LEADING), textAlign: "right" },
  row: { flexDirection: "row" },
  dateCol: { width: DATE_COL },
  mainCol: { width: MEASURE - DATE_COL },
  rule: { borderTopWidth: 0.5, borderTopColor: C.rule, marginTop: 9, marginBottom: 6 },
  text: { lineHeight: pt(LEADING) },
  date: { fontFamily: "Monument", fontSize: DATE, lineHeight: pt(LEADING) },
  org: { fontWeight: 500, color: C.strong, textDecoration: "none", lineHeight: pt(LEADING) },
  label: { fontFamily: "Monument", fontSize: DATE, lineHeight: pt(LEADING), marginBottom: 4 },
  points: { marginTop: 5 },
  columns: { flexDirection: "row", gap: COLUMN_GAP },
  column: { width: (MEASURE - COLUMN_GAP) / 2 },
  columnHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  point: { flexDirection: "row", marginTop: 2 },
  // Inset, not hung: the bullet sits on the column's edge and the text
  // indents past it, as on the page.
  bullet: { width: 9 },
  pointText: { flex: 1, lineHeight: pt(LEADING) },
});

function Entry({
  dates,
  location,
  org,
  href,
  subtitle,
  children,
}: {
  dates: string;
  location: string;
  org: string;
  href: string;
  subtitle: string;
  children?: React.ReactNode;
}) {
  // Date and org start level; DATE_BASELINE_SHIFT drops the date onto the
  // org's baseline.
  return (
    <View style={s.row} wrap={false}>
      <View style={s.dateCol}>
        <Text style={[s.date, { marginTop: DATE_BASELINE_SHIFT }]}>{dates}</Text>
        <Text style={s.date}>{location}</Text>
      </View>
      <View style={s.mainCol}>
        {/* Org and title share a line, to hold the page to one sheet. */}
        <Text style={s.text}>
          <Link src={href} style={s.org}>
            {org}
          </Link>
          {"  ·  "}
          {subtitle}
        </Text>
        {children}
      </View>
    </View>
  );
}

/**
 * Moves a Monument line down onto the baseline of the Reform line beside
 * it. react-pdf sets each line's baseline one ascent below the top of its
 * line box (extra leading goes underneath, unlike CSS), so two faces at
 * different sizes sharing a top sit their baselines apart by the
 * difference of their ascents. Ascents are the fonts' own (hhea, per em):
 * Reform Medium 951/1000, Monument 950/1000 — 9.51pt vs 8.55pt here, a
 * 0.96pt shift, which is what the unshifted PDF measured.
 */
const REFORM_ASCENT = 0.951;
const MONUMENT_ASCENT = 0.95;
const DATE_BASELINE_SHIFT = REFORM_ASCENT * BODY - MONUMENT_ASCENT * DATE;

export default function ResumePdf() {
  return (
    <Document title={fill(experience.resumeDocumentTitle, { name: site.name })} author={site.name}>
      <Page size="LETTER" style={s.page}>
        <View style={s.header}>
          <View>
            <Text style={s.name}>{site.name}</Text>
            <Text style={s.text}>{resume.role}</Text>
          </View>
          <View style={{ marginTop: DATE_BASELINE_SHIFT }}>
            {[
              [resume.portfolio, `https://${resume.portfolio}`],
              [resume.email, `mailto:${resume.email}`],
            ].map(([label, href]) => (
              <Link key={href} src={href} style={[s.contact, { color: C.sub, textDecoration: "none" }]}>
                {label}
              </Link>
            ))}
          </View>
        </View>

        {resume.roles.map((role) => (
          <View key={`${role.org}-${role.title}`}>
            <View style={s.rule} />
            <Entry
              dates={role.dates}
              location={role.location}
              org={role.org}
              href={role.href}
              subtitle={role.title}
            >
              <View style={s.points}>
                {role.points.map((point) => (
                  <View key={point} style={s.point}>
                    {role.points.length > 1 && <Text style={s.bullet}>•</Text>}
                    <Text style={s.pointText}>{point}</Text>
                  </View>
                ))}
              </View>
            </Entry>
          </View>
        ))}

        {/* Education and Teaching side by side across the full measure, so
            the page holds one sheet. Three lines each: org with its dates,
            the detail, then the location. */}
        <View style={s.rule} />
        <View style={s.columns}>
          {[education, { title: teaching.title, entries: resume.teaching }].map(({ title, entries }) => (
            <View key={title} style={s.column}>
              <Text style={s.label}>{title}</Text>
              {entries.map((entry, i) => (
                <View key={`${title}-${entry.id}`} style={{ marginTop: i === 0 ? 0 : 5 }}>
                  {/* Org left, dates right on its baseline; detail below. */}
                  <View style={s.columnHead}>
                    <Link src={entry.href} style={s.org}>
                      {entry.org}
                    </Link>
                    <Text style={[s.date, { marginTop: DATE_BASELINE_SHIFT }]}>{entry.dates}</Text>
                  </View>
                  <Text style={s.text}>{entry.detail}</Text>
                  <Text style={s.date}>{entry.location}</Text>
                </View>
              ))}
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );
}
