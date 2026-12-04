root='/Users/martin/Develop/slidev/stem/work2/watches/watch/'
p=root+'palette.ts'; s=open(p).read()
old="""  return Object.fromEntries(
    Object.entries(INK_VARIABLES).map(([ink, name]) => [ink, read(name)]),
  ) as Record<InkName, string>;"""
assert s.count(old)==1
s=s.replace(old,"""  const mockPalette = Object.fromEntries(
    Object.entries(INK_VARIABLES).map(([ink, name]) => [ink, read(name)]),
  ) as Record<InkName, string>;
  // MOCK (temporary): ?jewel=ruby&line=rrggbb&wash=rrggbb
  const mockQuery = new URLSearchParams(globalThis.location?.search ?? "");
  if (mockQuery.get("jewel") === "ruby") {
    mockPalette.secondWash = `#${mockQuery.get("line") ?? "9b111e"}`;
    mockPalette.waterWash = `#${mockQuery.get("wash") ?? "f0d0d6"}`;
  }
  return mockPalette;""")
open(p,'w').write(s)
p=root+'generate.ts'; s=open(p).read()
def rep(old,new):
    global s
    assert s.count(old)==1, old
    s=s.replace(old,new)
rep("""// ---- paint ------------------------------------------------------------------""","""// ---- MOCK (temporary): ?jewel=ruby ------------------------------------------
const MOCK_RUBY =
  new URLSearchParams(
    (globalThis as { location?: { search: string } }).location?.search ?? "",
  ).get("jewel") === "ruby";
const MOCK_PAINT: { line: LineStyle; fill: Colour } | null = MOCK_RUBY
  ? { line: { ink: INKS.secondWash, opacity: 1, width: 2.5 }, fill: { ink: INKS.waterWash, opacity: 1 } }
  : null;

// ---- paint ------------------------------------------------------------------""")
rep("""    ringsOf([jewelPath(design), null]),
    jewel,
  );""","""    ringsOf([jewelPath(design), MOCK_PAINT?.line ?? null]),
    MOCK_PAINT?.fill ?? jewel,
  );""")
rep("""      [polygonRing(stone, line(2.5))],
      jewel,""","""      [polygonRing(stone, MOCK_PAINT?.line ?? line(2.5))],
      MOCK_PAINT?.fill ?? jewel,""")
open(p,'w').write(s)
print("applied")
