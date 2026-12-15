# Plan: photos for the women's fashion section

Part 3, Look Good on Your Wrist, will have a section on women's fashion. On
2026-12-11 the part has only its section slide. The section needs a photo of
each watch below (`instructions.md`). This task finds the photos that the repo
can hold, and ranks them. The user has chosen 1a (the Swatches) and 2a (the
Panthère); the other watches are not chosen yet.

## The rule, and how the search was done

- **The rule.** A file that the user did not make goes in the repo only if its
  licence lets anyone download it from a public repository (`README.md` at the
  repo root, "License"). This task keeps CC0, the Public Domain Mark, CC BY and
  CC BY-SA. It rejects NC (no commercial use: the repo's own content is CC BY
  4.0, which allows it) and ND (no changes: no crop). A slide's photo is usually
  cropped (`tasks/2026-11-15-dial-painter-photo/`).
- **The sources.** Wikimedia Commons (full-text search and its categories),
  Openverse (which indexes Flickr's Creative Commons photos), and web searches.
  `evidence/image_search.py` runs each search. For each Flickr photo, Flickr's
  own oEmbed record confirms the licence, because Openverse's copy can be old.
- **The sizes.** Flickr's oEmbed gives at most 1024 px. A Flickr original can be
  larger. Check the photo's "Download" sizes on Flickr before you add it.
- **The rights in the subject.** A photo's licence covers the photographer's
  rights only. A tin's printed art has its own copyright, and so does a
  character on it. Wikimedia Commons deletes some photos of packaging for that
  reason. The talk shows each photo as a product of its time. It is not clear
  how much this matters for the Fossil tins (section 3). It is not settled here.

- **The kind of photo.** The Swatch photo shows several watches on one wrist,
  because people wore them that way. For each other watch, a plain photo of the
  watch is best, as in its maker's marketing photos. A photo on a wrist is not
  preferred.

`evidence/candidates.jpg` shows each candidate below, labelled with its number.

## 1. Swatch: several on one wrist, the 1980s

- **1a (the user's choice, 2026-12-11).**
  [All my pretty (working) (S)watches](https://www.flickr.com/photos/91485322@N00/2373551769)
  by srgpicker, CC BY 2.0, 1024 × 681 or more. Five bright, cartoonish Swatches
  side by side, not worn. It shows owning many, not wearing many. A photo of
  several Swatches on one wrist was the aim, but the only one found has the
  limits of 1b.
- **1b.**
  [We found our old #Swatch #watch from the #80s](https://www.flickr.com/photos/london/14474851198/)
  by jonrawlinson, CC BY 2.0, 640 × 640. Three 1980s Swatches up one forearm: a
  blue Gent, a Memphis-style Gent on a checked yellow strap, a Pop Swatch on a
  printed strap. It is the only openly licensed photo found of several Swatches
  worn together. But the arm is a man's, the photo is from about 2014, and 640
  px is its largest size (it came from Instagram). It is soft at full slide
  height, and fine at half.
- **1c.**
  [Swatch Museum Biel](https://commons.wikimedia.org/wiki/File:Swatch_Museum_Biel.jpg)
  by Bielbienneboy, CC BY-SA 4.0, 1670 × 1113, 2019. Display boards of Swatches.
  It shows the variety, not fashion.
- **Not found: a woman's wrist.** The photos of 1980s girls with stacked
  Swatches are on Pinterest, at Getty and in Swatch's adverts. None is openly
  licensed. The best way to get one is a new photo: a friend's or a collector's
  vintage Swatches on a woman's wrist.

## 2. Cartier Panthère, mid-1980s

- **2a (the user's choice, 2026-12-11).**
  [Cartier Panthere lady's 2 tone watch](https://commons.wikimedia.org/wiki/File:Cartier_Panthere_lady%27s_2_tone_watch.jpg)
  by Gisling, CC BY-SA 3.0, 2000 × 1334, 2007. The two-tone Panthère, steel and
  gold, on a red Cartier box: a plain photo of the watch. Cartier gives 1983 as
  the design's year (not checked here). The photo does not give the watch's own
  year.
- **Not a fit.**
  [Cartier Panthère Ruban](https://commons.wikimedia.org/wiki/File:Cartier_Panth%C3%A8re_Ruban.jpg)
  (CC BY-SA 4.0) is a later model.

## 3. A Fossil watch with its collectible tin, mid-1990s

The brief, from the user: a women's Fossil watch of the period, with its flat,
rectangular tin, a little larger than the watch, with the Fossil logo. That tin
was the iconic one for women's Fossil watches.

**No photo found meets the brief.** Commons (its Fossil categories and full-text
search) and Openverse ("Fossil tin", "Fossil watch tins", "watch tin", "Fossil
box", "Fossil women's watch" and others) have no openly licensed photo of a
rectangular Fossil tin. The two photos of rectangular tins that were found are
CC BY-ND and CC BY-NC ("Rejected", below). A photo of the user's own, of a
women's Fossil watch in its tin, would meet the brief. The photos below are what
was found, and none is recommended.

- **3a.**
  [Product Photography - Fossil Watch Shoot](https://www.flickr.com/photos/75480089@N04/12173986533)
  by Jake Cook, CC BY 2.0, 5760 × 3840, taken 2014-01-27. A plain product photo:
  a steel chronograph beside its closed tin, which says "Fossil Grade A, World's
  Finest". The tin is about the watch's height. But the watch is a man's
  chronograph, the tin is square, and the photo is from 2014.
- **3b.**
  [SOLD! Fossil Watch](https://www.flickr.com/photos/25953512@N03/4642620403) by
  johndbritton, CC BY-SA 2.0, 4000 × 3000, taken 2010-05-26. The watch, its open
  tin, the lid and a Fossil tag, on a table. But the watch is a man's
  chronograph, the tin is a deep box, not flat, and the Fossil logo is only on
  the tag. A snapshot, not a product photo.
- **3c.**
  [Lone Ranger watch in its open tin](https://www.flickr.com/photos/51764518@N02/49190941427)
  by Joe Haupt, CC BY-SA 2.0, 817 × 1024 or more, © 1994. The right years, but
  not the tin of the brief: a limited-edition character set in a tin the size of
  a lunchbox, with no Fossil logo on the lid. Joe Haupt has the same kind of
  photo of Fossil's Gene Autry (© 1995) and Happy Trails (© 1994) sets.
- **Rejected:**
  - [Vintage Fossil Watch Cases](https://www.flickr.com/photos/23549447@N06/3463867293)
    by Tom Mascardo: a wall of everyday Fossil tins. It is the best picture of
    "collectible", but it is CC BY-ND 2.0: no crop.
  - [my fossil tins!](https://www.flickr.com/photos/22544794@N06/3744895876) by
    ohdearbarb: CC BY-NC 2.0.
- **No picture.** Museums Victoria has a 1999 Fossil "Big Tic" watch in its tin
  ([item 405631](https://collections.museumsvictoria.com.au/items/405631)), but
  the item has no photo (the user checked it in a browser on 2026-12-11).
- **The art on the tins** has its own copyright ("The rule", above).

## 4. Chanel J12, white, about 2003

- **4a (recommended).**
  [CHANEL J12 BLANCO HOMBRE](https://www.flickr.com/photos/12792493@N06/2175458746)
  by relojes de lujo, CC BY 2.0, 640 × 480 or more. A white ceramic J12
  chronograph on red cloth: a plain photo, and the white case, bezel and
  bracelet are clear. It is the men's chronograph, not a woman's three-hand J12.
- **4b.**
  [CHANEL J12 BLANCO HOMBRE.02 CRONOS](https://www.flickr.com/photos/12792493@N06/2175458490),
  the same watch and licence, face-on.
- **Rejected:**
  [chanel j12 white ceramic watch](https://www.flickr.com/photos/71284893@N00/4796928562)
  by boo_licious is CC BY-NC 2.0. Commons has no J12.

## 5. A big gold Michael Kors, about 2010

- **5a (recommended).**
  [Untitled](https://www.flickr.com/photos/49420877@N03/5906896312) by Carol
  Dantas, CC BY 2.0, 800 × 533 or more, taken 2008-10-07. A big gold-tone
  Michael Kors chronograph, with a brown dial, crystal markers and a tortoise
  strap, worn on a wrist. "MICHAEL KORS" shows on the dial at full size. The
  page names no model, and it is not a Runway or a Bradshaw. The date and the
  size of the watch fit the "boyfriend watch" well. It is not a plain photo, but
  the watch fills most of the frame, so a crop leaves little of the wrist.
- **5b.**
  [DOP_Uhr Michael Kors von Watch Station](https://www.flickr.com/photos/93153549@N06/52557773757)
  by McArthurGlen Designer Outlets (its own account), CC BY-SA 2.0, 683 × 1024,
  taken 2022-12-02. A gold Michael Kors on a woman's wrist, in front of a
  Christmas tree. A woman's wrist, but twelve years late, and a smaller watch.
- **Rejected:**
  - The rose-gold Bradshaw on Flickr (ekosunaryo, CC BY-SA 2.0) is a product
    image of the Access smartwatch. It is probably copied from Michael Kors, so
    the uploader cannot license it.
  - The Commons "Michael Kors Slim Runway Thin Bracelet Stainless Watch MK3211"
    photos (Pepsida, CC BY-SA 4.0): the description advertises a site that sells
    cheap "MK" watches. The licence and the watch are both in doubt.
- **Not found: a plain photo.** Each plain photo of a Michael Kors that was
  found is one of the two above.
- **The user's choice, 2026-12-12.** Jomashop's product photo of the Michael
  Kors Bradshaw MK5605, gold, champagne dial, 900 × 900. It has no open licence,
  so it is in the private repo, as
  `stem-private/watches/media/2012-michael-kors-bradshaw.jpg` ("The new plan,
  2026-12-12", below). The user set its year to 2012, and the name with it.

## 6. The first Apple Watch, about 2015

All are from 2015, when only the first generation was on sale (the Series 1 and
2 came in September 2016).

- **6a (recommended).**
  [Apple Watch Sport](<https://commons.wikimedia.org/wiki/File:Apple_Watch_Sport_(16719970414).jpg>)
  by Peter Parkes, CC BY 2.0, 3596 × 2397, 2015-05-02. A space grey watch on a
  black band, on white: a plain product photo, sharp and large. The watch is
  small in the frame, so a slide crops it.
- **6b.**
  [AppleWatchAppleStore](https://commons.wikimedia.org/wiki/File:AppleWatchAppleStore.jpg)
  by Raysonho, CC0, 4928 × 3264, 2015-05-20. A steel watch on an Apple Store
  table, beside a screen: the launch, as a shop showed it.
- **6c.**
  [Apple Watch - Green Sport Band](<https://commons.wikimedia.org/wiki/File:Apple_Watch_-_Green_Sport_Band_(17870207014).jpg>)
  by William Hook, CC BY-SA 2.0, 5184 × 3456, 2015-06-05. Flat on a wooden
  table, the screen lit with app icons. The brightest one.
- **6d.**
  [Apple Watch user (Unsplash)](<https://commons.wikimedia.org/wiki/File:Apple_Watch_user_(Unsplash).jpg>)
  by Crew, CC0, 4700 × 3133, 2015-06-10. A white sport band on a wrist, a finger
  on the screen. Sharp and large, but worn.

## 7. A small Cartier Tank, 2023–24

- **7a (recommended).**
  [Cartier Tank](https://commons.wikimedia.org/wiki/File:Cartier_Tank.jpg) by
  Guy Sie, CC BY-SA 2.0, 2726 × 1817, 2013-05-05. A small gold Tank (a vintage
  Must de Cartier, vermeil) on a black strap, against grey: a studio photo, like
  a maker's. It is the classic small Tank's shape, but the watch is older
  than 2023. The photo does not say it is small; the 7c photo shows the same
  kind of watch on a wrist.
- **7b.**
  [Cartier Tank Must, 2021](https://commons.wikimedia.org/wiki/File:Cartier_Tank_Must,_2021.jpg)
  by EMore98, CC BY-SA 4.0, 1083 × 1164, 2024-09-09. Two of the 2021 Tank Musts,
  steel and gold, in a display. The model of the recent years, but a cluttered
  background, and their size is not stated.
- **7c.**
  [Must de Cartier Tank wristshot](https://www.flickr.com/photos/76491533@N00/8711446365)
  by GuySie, CC BY-SA 2.0, 1024 × 683 or more, 2013. A small vintage vermeil
  Must de Cartier Tank on a man's wrist, under a shirt cuff.
- **Not a fit:** the Tank Française, Américaine, Must XL, Divan, à Vis and Obus
  photos on Commons (CC BY-SA 4.0) are large Tanks or other models.
- **Rejected:** the "Public Domain Mark" Tank photos by Johnson Watch Co on
  Flickr are Cartier's own product images, posted by a shop.

## 8. A dainty dress watch, the 1920s to the 1960s

The brief: a tiny face, in gold or silver tone, on a thin band or bracelet. The
best photos are Joe Haupt's (France1978 on Flickr), copied to Commons. His
titles do not give a year for most of them. The years below come from the
watches' style, and are not checked, except where a title gives one.

- **8a (recommended).**
  [Vintage Bulova Women's Manual-Wind Wrist Watch](<https://commons.wikimedia.org/wiki/File:Vintage_Bulova_Women's_Manual-Wind_Wrist_Watch_(11426517213).jpg>)
  by Joe Haupt, CC BY-SA 2.0, 2003 × 3235. A narrow white-gold-tone case with an
  engraved Art Deco bezel, on a thin matching filigree bracelet, standing on a
  grey cushion. The whole watch and bracelet show. The style is of the late
  1920s or the 1930s.
- **8b.**
  [Vintage Ladies Bulova Wristwatch, 10K RGP Case With Diamonds](<https://commons.wikimedia.org/wiki/File:Vintage_Ladies_Bulova_Wristwatch,_23_Jewel_5_BD_Mechanical_Wind-Up_Movement,_10K_RGP_Case_With_Diamonds_(26992891391).jpg>)
  by Joe Haupt, CC BY 2.0, 1115 × 1586. A small oval gold-tone case, with
  diamond-set lugs, on a black cord. The gold version of the brief, in the style
  of the 1950s. Smaller, and the cord goes out of the frame.
- **8c.**
  [Vintage Elgin Women's Wrist Watch, 14K White Gold Case, Circa 1925](<https://commons.wikimedia.org/wiki/File:Vintage_Elgin_Women's_Wrist_Watch,_7_Jewels,_14K_White_Gold_Case,_Serial_No._27983818,_Made_In_USA,_Circa_1925_(36291835884).jpg>)
  by Joe Haupt, CC BY-SA 2.0, 1546 × 2081. The only one with a year in its
  title. But its band is a wide woven strap, not thin.
- **8d.**
  [Art Deco timepiece](<https://commons.wikimedia.org/wiki/File:Art_Deco_timepiece_(40353715143).jpg>)
  by Rolf Dietrich Brecher, CC BY 2.0, 5000 × 3334, taken 2019. A Swiss platinum
  watch with diamonds and sapphires, "ca. 1925", 20 × 30 mm, on a black strap.
  The most luxurious, and large. But it lies on crumpled foil, which pulls the
  eye from the watch.
- **8e.**
  [The Ladies Watches](https://www.flickr.com/photos/26354629@N02/3967614573) by
  alexkerhead, CC BY 2.0, 1024 × 329 (oEmbed). About twenty small women's
  watches, most of them gold tone on thin bracelets, of several decades. It
  shows how common the type was. But it is a long, thin frame, and the watches
  are small in it.
- **On a wrist, for scale.** On its own, a photo of a small watch does not look
  small (the user, 2026-12-11). These two show one worn:
  - **8f (recommended for scale).**
    [Miss J. Norris at the Ascot Races, Brisbane, 1933](<https://commons.wikimedia.org/wiki/File:Wearing_a_matching_hat_and_dress,_Miss_J._Norris_attended_the_Ascot_Races,_Brisbane,_1933_(8137513748).jpg>),
    State Library of Queensland, photographer not known, 780 × 1000 on Commons.
    Marked "no known copyright restrictions" (Flickr Commons): an Australian
    photo taken before 1955 is out of copyright there. A period photo: a young
    woman in a checked dress and hat holds a clutch bag, and a small watch on a
    thin band shows on her left wrist. The watch is small in the frame, which is
    the point, but the slide needs a crop or a callout. The
    [State Library's copy](http://hdl.handle.net/10462/deriv/91723) may be
    larger (not checked).
  - **8g.**
    [Woman with a golden wrist watch resting her hand on an armchair](<https://commons.wikimedia.org/wiki/File:Woman_with_a_golden_wrist_watch_resting_her_hand_on_an_armchair._(51633486141).jpg>)
    by Nenad Stojkovic, CC BY 2.0, 4016 × 6016, taken 2020. A small round gold
    watch on a gold bracelet, on a wrist. The scale is clear, and the photo is
    large. But it is a modern watch, with a plain modern dial.
  - **Rejected:** Ivan Radic's
    [woman fastening a vintage shirt](https://www.flickr.com/photos/26344495@N05/49105910418)
    (CC BY 2.0): the watch is a chronograph, not a dress watch.
  - **Another way, with no new photo.** The slide can show 8a beside one of the
    later big watches, both at their true sizes, so that the difference shows.
    This needs each case's size in millimetres. Of the photos in this section,
    only 8d gives one (20 × 30 mm).
- **Also by Joe Haupt, CC BY-SA 2.0:** a second
  [Bulova](<https://commons.wikimedia.org/wiki/File:Vintage_Bulova_Women's_Manual-Wind_Wrist_Watch_(11434569544).jpg>)
  and a
  [Sleda](<https://commons.wikimedia.org/wiki/File:Vintage_Sleda_Swiss-Made_Women's_Wrist_Watch_(11426390984).jpg>).
  Both are close-ups of the case: the band does not show.
- **Rejected:**
  - "JLC" on Flickr, by Johnson Watch Co, marked Public Domain: a retailer's
    upload, the same source as the Tank photos rejected in section 7.
  - The Metropolitan Museum's women's watches of the period (for example a 1940s
    gold watch, object 104896): not public domain, so the Met gives no open
    image.
  - The Smithsonian's women's wristwatches of the 1910s–30s: no open image.
  - [UMF Ruhla women's watch](https://commons.wikimedia.org/wiki/File:Historische_mechanische_Damenarmbanduhr,_deutsches_Produkt_1724.JPG)
    by Hedwig Storch, CC BY-SA 3.0: a close-up of the dial only.

## Ranked, by how well the best photo meets the brief

1. The first Apple Watch (6a): a plain photo, the right year, large.
2. The dainty dress watch (8a, with 8f for scale): exactly the brief, a plain
   photo, large. But its year is not given, and on its own it does not look
   small; 8f, from 1933, shows one worn.
3. The Panthère (2a): the right design, a plain, sharp photo. But its year is
   unknown.
4. The small Tank (7a): a studio photo of the classic small Tank. But a vintage
   watch, not one of 2023–24.
5. The white J12 (4a): the right watch, a plain photo. But the men's
   chronograph, 640 px.
6. The Michael Kors (5a): the right years, big and gold. But on a wrist, not a
   Runway, and 800 px.
7. The Swatches (1a): many bright Swatches, sharp. But not worn on one wrist,
   which is the point of the slide.
8. The Fossil tin: no photo meets the brief. 3a is a man's chronograph beside a
   square tin.

For the Swatches, a new photo of several on a woman's wrist would be better than
any photo found. For the Fossil tin, a new photo of a women's Fossil watch in
its rectangular tin is the only way found to meet the brief.

## The new plan, 2026-12-12

The user will find the photos. They go in the private repo `stem-private`
(`docs/talks.md`, "Private files"), not in `public/`:

- **The place.** `stem-private/watches/media/`. The clone stays where it is,
  beside the worktrees, with no worktrees of its own. The deck already finds it
  there (`components/SongLines.vue`). One clone serves all worktrees, and two
  sessions seldom change private photos at the same time. A private worktree for
  each public worktree would need a path or a symlink in each.
- **The names.** Each file has the name of its role in the talk, for example
  `1990s-fossil-watch-and-tin.jpg`. Then a slide does not change when a photo
  changes. Use `.jpg`, as `public/` does.
- **The record.** `media/README.md` gives the source, the licence and the
  changes of each photo, as each README in `public/` does.
- **The handout.** The handout and the article are published. Their build left
  out private files (`VITE_PUBLIC_BUILD=1`). A photo with no open licence can
  show in the room. The published outputs then need a public alternative, as
  the Questions slide's songs have. The user put this question off on
  2026-12-12. On 2026-12-14, the user chose the photos in every handout
  (`VITE_HANDOUT_BUILD=1`); the other options were an opt-in private handout,
  and every private file in every handout. Then the user set the rule: the
  handout follows the talk's rules, with the same credits, and the Swatches
  photo gets a credit in both. Its pages do not move, so it shows no song lines
  and no song titles. The article's embed build still leaves the photos out.

The candidates above stay a source: a photo the user chose (1a, 2a) or another
open photo can also go in `public/`.

## The slide, 2026-12-12

The user gave the clicks (`instructions.md`, the eighteenth message): a title,
then the cheap watch on the left and the dear one on the right, with one side
changing at each click, and some photos across the whole slide.

- **One slide with ten clicks, not a slide for each click.** The dainty watch
  shrinks to the right, and the Apple Watch to the left. A picture that moves
  from one screen to the next must be one element (the `slidev-practices`
  skill), so the whole sequence is one slide. Eleven slides would need a layer
  for the whole deck, as the watch has, for photos that only this section uses.
- **The click table is data.** The slide lists the photos and a step for each
  click; one component draws any such table (`PhotoSides.vue`). So a change of
  order or photo is a change of data.
- **The year.** First, each photo had its year under it, and the older year
  dimmed. The user asked for one year, at the bottom middle: the year of the
  photo that arrived last.
- **The frames.** First, the photos were inset, with a margin. The user asked
  for the house's bleed: top to bottom, flush with an edge. A photo alone then
  covered the whole slide, and the square Apple Watch photo lost its band. The
  user asked for a photo alone in the middle, top to bottom, in its own shape.
  The new dainty watch photo has a lot of background, so the user asked for it
  to cover the slide, cropped at the top and bottom, and to keep that size and
  crop on the right side (`covers`). Its watch was below the slide's middle,
  so the crop pans to put the face (825, 908 of 1588) at the middle. Then the
  user asked for the Swatches twice as large, and for the Panthère to fill the
  right half, with its arbor at the middle. So each photo can have a `zoom` and
  a `focus`, and a side's frame is always half the slide: before, a tall photo
  on a side kept its shape, and was narrower than its half. Last, the user asked
  for a side to reach the slide's middle line: the 20 px gap between the two
  sides is gone.
- **Cutouts.** The user removes the white background of each product photo
  from the J12 on, so the paper is its background. Then the file's edge no
  longer sets the watch's size: a `cutout` is drawn whole, at a height chosen to
  look best. For the J12, 0.7, 0.8 and 0.9 of the slide's height were compared;
  0.8 leaves about 55 px of paper above and below, where 0.9 came close to the
  edges and 0.7 looked small beside the Fossil photo, which fills its half. The
  Razr is whole, at 0.8. The Kors was first drawn at 1.1, to run its cut
  bracelet off the slide, but it looked too big. Bands of the same width were
  tried next, but the two photos are taken at different angles. The user chose
  the same height as the J12, 0.8, and then 0.85. The Apple Watch, the Tank and
  the grandma watch are cutouts too, at 0.8: at the same height, the Tank's and
  the grandma watch's cases are small beside the Apple Watch's, which is their
  point. The Fossil watch and its tin came as two cutouts. Three layouts were
  compared: the watch on its side above the tin, the two side by side, and the
  watch on a slant in front of the tin. The user chose the watch upright on the
  left, its strap running off the top and bottom, and the tin turned clockwise
  beside it: one picture, composed to the size of the left half.
- **2026 is the dainty watch again (the user, 2026-12-13,
  `instructions.md`, the thirty-ninth message),** across the slide, in place of
  the Apple Watch beside the tiny grandma watch: the trend comes back to where it
  began. The year belongs to the photo, so the return is a second photo object
  that shares the file, `{ ...dress, year: "2026" }`. `photosOf` still allows a
  photo one run of clicks: a hidden photo waits at its next or last place, so
  one that came back could cross the slide unseen. The component keys each frame
  by its index, not by its file, which two photos now share. The grandma
  watch's cutout stays in the media folder, unused.
- **New photos for 1985 (the user, 2026-12-13, `instructions.md`, the fortieth
  to forty-second messages).** The Swatches are now five side by side on brown
  paper, a Flickr photo under CC BY 2.0, so the talk must credit it. Flickr
  serves 2048 × 1362 at most to a visitor, not its 3008 × 2000 original. It is
  landscape in a portrait half, so the frame shows 59% of its width; `focus`
  keeps the middle three faces whole, and with no zoom, as the watches fill
  the frame. The Panthère is a small two-tone one from a Chrono24 listing, a
  cutout at 0.8, as the other watches side by side. Now no photo uses `zoom`;
  it stays while the Swatches' crop may still change.
- **The Fossil, again (the user, 2026-12-13, the forty-third message).** The
  tin is upright now, at the top, and the watch is under it, turned 90°
  counterclockwise so that its crown is up, with its strap running off the
  slide's edge and the middle line. The scales are as before: the tin 882 px
  wide, the watch at 80%. The recipe is in the media folder's `README.md`.
- **A new Fossil tin (the user, 2026-12-13, the forty-fourth and forty-fifth
  messages):** "Fossil Brand Classic Watches", which the user likes better. It
  has the old tin's shape (2.225 against 2.224, width over height), so it takes
  the old tin's place and size in the same layout. The picture is named for
  1992 now, the year that the slide shows.
- **With no private photos**, each frame shows the watch's name: the build still
  works, as the songs slide does.
- **Not in the article yet**: the test wants alt text for each figure from the
  article text, which is the user's to write.
- **Open: credits.** `docs/slide-patterns.md`, "Borrowed assets", asks for a
  credit for each borrowed image. The sources of nine of the ten photos are not
  recorded in `stem-private/watches/media/README.md`.
