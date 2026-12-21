# Plan: pictures of the men's wristwatch, 1920s to WWII

## 1. The requests

Two pictures for Part 3, Look Good on Your Wrist (`instructions.md`):

- the typical men's wristwatch of the 1920s and 1930s, in its shaped cases:
  rectangular, tonneau (barrel), cushion and curved (Gruen's Curvex);
- the A-11, the American watch of the Second World War, for a slide on the field
  watch.

## 2. The rule

Part 3 will not be an article, so a picture need not be one that may be
redistributed (`../2026-12-18-pocket-to-wrist/PLAN.md`, "The rule"). But a file
in `public/` is in the public repo, and in each build of the deck. So a picture
in copyright goes in `stem-private`, and a picture in `public/` gets a
`README.md` entry with its source and licence (`../../../README.md`, "License").

## 3. How the search was done

- **Wikimedia Commons**
  (`../2026-12-18-pocket-to-wrist/evidence/commons_search.py`): for the shaped
  cases, only two modern photos of a Gruen Curvex. For the A-11,
  `Category:Military watches` holds W1.
- **Period Paper**, a dealer in original magazine pages
  (`evidence/periodpaper_search.py`): 14 queries (makers, years, "strap watch",
  "tonneau"), and 18 ads looked at. Its photos are 1000 or 1500 px wide.
- **Smithsonian Open Access** (CC0): no A-11 with a photo. The National Museum
  of American History has a "Model Type A-11" record with no media.
- **Web search** for each, and for larger copies of S1.

## 4. The candidates

Each number is a label in `evidence/candidates.jpg` (`evidence/README.md`).

### The shaped cases, 1920s and 1930s

No ad found shows all four shapes.

- **S1. Hamilton, "For a merry Christmas and an accurate new year", _The
  Saturday Evening Post_, late 1937.** 1500 × 1986, colour.
  [Period Paper](https://www.periodpaper.com/products/1937-ad-hamilton-wrist-pocket-watch-models-clarissa-original-advertising-053021-sep4-757).
  The bottom row: six men's watches on leather straps, named in the captions
  (Elliott, Rutledge, Carlisle, Watson, Harris, Merritt), in rectangular,
  tonneau and cushion cases (the shapes read from the photo, not from a Hamilton
  guide). The top row: nine small women's watches on cords and bracelets. In the
  middle, a pocket watch. No copyright notice on the ad (section 5).
- **S2. Gruen Curvex, "Again, an utterly new idea from Gruen", May 1938**
  (_Esquire_, by the dealer's code). 1000 × 1408.
  [Period Paper](https://www.periodpaper.com/products/1938-ad-gruen-curvex-wrist-watches-jewelers-pricing-original-advertising-078690-esq1-195).
  A photo of a hand that wears a Curvex, "NO WRIST TWISTING", and a diagram of
  why a curved case needs a curved movement. The ad prints "Copyright 1938, The
  Gruen Watch Co."
- **S3. Gruen Quadron, "You men who want pocket watch accuracy on your
  wrist", 1930.** 1000 × 1228.
  [Period Paper](https://www.periodpaper.com/products/1930-ad-gruen-quadron-pocket-wrist-watch-time-piece-original-advertising-056981-f3a-428).
  Four rectangular men's watches, and a drawing of a round movement against
  Gruen's rectangular one. Public domain in the US: published in 1930.
- **S4. Elgin, Christmas, _Esquire_, 1936.** 1000 × 1390.
  [Period Paper](https://www.periodpaper.com/products/1936-ad-elgin-wristwatches-christmas-gifts-accessories-original-advertising-079288-esq1-577).
  Thirteen wristwatches and two pocket watches on red satin: men's rectangular,
  cushion and curved-lug cases.
- **S5. Elgin, "This solves the Graduation Gift problem", 1928.** 1000 × 1380.
  [Period Paper](https://www.periodpaper.com/products/1928-ad-elgin-national-watch-illinois-graduation-jewelry-advertisement-graduate-184246-sca6-047).
  Rectangular, tonneau and cushion men's watches around two pocket watches;
  small on a busy page. Public domain in the US: published in 1928.

### The A-11

- **W1. Waltham Type A-11, 1942, Wikimedia Commons.** 2857 × 4294, a studio
  photo on white, on an olive canvas strap. CC BY-SA 3.0, by Waltham
  International SA, 2011:
  [File:Waltham Type A-11 Hack Navigational, 1942.jpg](https://commons.wikimedia.org/wiki/File:Waltham_Type_A-11_Hack_Navigational,_1942.jpg).
  The file is CMYK with no colour profile: convert it to sRGB before use, or
  some tools show its colours inverted. Convert it through a CMYK profile
  (`public/field-watch/README.md`): a plain `-colorspace sRGB`, as in
  `evidence/contact_sheet.sh`, gives the steel a green cast. That is good enough
  for the preview, but not for the slide (instruction 8).
- **W2. Elgin A-11, 1944, a dealer's listing.** 1200 × 1200, six photos. In
  copyright.
  [International Military Antiques](https://www.ima-usa.com/products/original-u-s-wwii-1944-type-a-11-usaaf-wrist-watch-by-elgin-fully-functional).
- **W3. Waltham A-11, The Henry Ford, 1943–1945.** The case and dial alone, with
  no strap, and the museum's logo in a corner.
  [The Henry Ford](https://www.thehenryford.org/collections/explore/artifact/219486).

## 5. Is S1 in the public domain?

Probably in the US, not certain; in the UK, yes.

- A US work published in 1937 with a copyright notice, and renewed in 1964 or
  1965, is protected until the end of 2032. Without a notice, or without a
  renewal, it is public domain. Only works published in 1930 or earlier are
  public domain by age alone.
- S1 has no notice of its own: none in the 1500 px photo, in the captions or on
  the card. S2, by contrast, prints one.
- _The Saturday Evening Post_ had a notice for each issue, and Curtis Publishing
  renewed many issues. It is not clear if that notice covered an ad that
  Hamilton placed: the 1976 Act says that it does not, but it covers works from
  1978 on.
- A full-text search of the Internet Archive for a renewal found nothing, but
  that search cannot show that there is none.
- In the UK, an ad with no named author was in copyright for 70 years after
  publication: until 2007.

## 6. The choice

- **S1, chosen by the user**, and later replaced by Cary Grant and the Cartier
  Tank (section 11); its picture is no longer in the project. It shows three of
  the four shapes, men's beside women's, with a pocket watch, at the largest
  size found. It is on its own slide, with no title, after the Wristlet Waltham
  slide. At first the picture was at full height, centred; then the user asked
  for it across the slide's width, with its bottom on the slide's bottom edge.
  So the bottom row of men's watches shows, and the women's row at the top is
  cropped. The Wristlet Waltham slide centres its picture with the class
  `bleed-centred` in `style.css`.
- **The curved case:** S2 is the best picture of it, if a slide shows it.
- **The A-11: W2, the Elgin, chosen by the user** (instruction 10), on the World
  War II: Field Watch slide, after the Hamilton slide. It is in copyright, so it
  is private (`stem-private/watches/media/`, first photo of the listing,
  `1944-elgin-a11.jpg`), cut out of its white background so that it stands on
  the paper at the slide's full height. The flood fill is at 1% fuzz: at 3% it
  eats into the white highlights of the case. A new component,
  `PrivatePicture.vue`, shows one private picture, and W1, the Waltham, cut out
  the same way, in `public/field-watch/` (CC BY-SA 3.0, credited on the
  Questions slide), shows where there are no private photos, as on the publish
  run. W1 was on the slide first, before the user chose the Elgin.

## 7. The A-11's place in the story

The user asked if the A-11 is the original field watch. The answer given, from
the sources below (several are dealers or enthusiast sites):

- **Not the original.** Soldiers wore watches in the field before it: the WWI
  trench watches, and the US Army's earlier round watches. "Field watch" is a
  later collectors' and makers' name. The A-11 was a navigator's watch ("A" for
  the Army Air Forces) with a hacking seconds hand, to set a crew's watches to
  the second, and was issued widely. It was a specification (94-27834, revised
  1942 and 1943), built by Elgin, Waltham and Bulova.
- **The template.** Its round steel case, black dial with large white Arabic
  numerals and a minute track, and canvas strap are what "field watch" means now
  (the Hamilton Khaki Field, the Timex Weekender, Bulova's reissue).
- **In fashion, as interpreted here, not from a source:** it is the opposite of
  S1's gold shaped cases, and the first of the tool watches that are worn for
  the look of their job. A source that ties the end of the shaped case to the
  war was not found.

Sources:
[Wikipedia, US military watches](https://www.Wikipedia.org/wiki/US_military_watches),
[Worn & Wound](https://wornandwound.com/?p=62456),
[National WWII Museum](https://www.nationalww2museum.org/war/articles/war-time-how-americas-wristwatch-industry-became-war-casualty),
[Time+Tide](https://timeandtidewatches.com/?p=90339),
[mybulova.com](https://mybulova.com/comment/62467).

## 8. The B-Uhr, Types A and B (instruction 9)

The Luftwaffe's navigator's watch (_Beobachtungsuhr_), 55 mm, made by A. Lange &
Söhne, Laco, Stowa, Wempe and IWC. Type A (_Baumuster A_, about 1940–41): hours
1 to 11 and a triangle at 12. Type B (from 1941): a large minute ring, with the
hours on a small inner ring. Wanted: both on one slide, in one picture or two
side by side.

- **B1. Laco Replika 55, Type A and Type B, product photos.** 1200 × 1200 each,
  the same view of the same watch, so the two match exactly. Each file has a
  transparent background already. Laco, one of the five wartime makers, launched
  it in 2026, at 55 mm, with no maker's name on the dial, as on the originals.
  In copyright (Laco).
  [Type A](https://www.laco.de/en/watches/pilot-watch-original/replika-55-a/862194),
  [Type B](https://www.laco.de/en/watches/pilot-watch-original/replika-55-b/862195).
- **B2. Laco Replika 55, both on a leather flight jacket.** 1250 × 1000 and 1200
  × 900, one picture with both, Type B on the left.
  [Laco](https://www.laco.de/en/watches/pilot-watch-original/replika-55/861930).
- **B3. Laco Replika 55, both glowing in the dark.** 1200 × 900. For a slide on
  luminous dials.
- **B4. An original A. Lange & Söhne B-Uhr, Type B, sold 10 October 1941.** 2389
  × 3200, on white, with its issue strap. Bonhams, 2019:
  [lot 1084](https://www.bonhams.com/auction/25281/lot/1084/a-lange-and-sohne-a-very-rare-oversized-stainless-steel-military-wristwatch-with-ceritifcate-and-copy-of-original-receipt).
  Two more original Type B Langes: Bonhams
  [lot 99](https://www.bonhams.com/auction/25394/lot/99/a-lange-and-sohne-an-oversized-german-military-steel-manual-wind-observation-wristwatch-accompanied-by-a-pilots-compass-circa-1942),
  and Monaco Legend
  [lot 57](https://www.monacolegendauctions.com/auction/exclusive-timepieces-30/lot-57)
  (photos at an angle).
- **Originals of Type A:** found later, in "The slide: thirds" below.
- **Wartime photos of aircrew wearing B-Uhren**, on Laco's Replika 55 page (960
  × 550 and 480 × 550): their source and rights are not given.
- **Wikimedia Commons:** only modern watches in the B-Uhr style, mostly Type B,
  under CC BY-SA (for example a Laco Faro, 3443 × 2838).

### The slide: thirds (the user's idea, 2026-12-18)

The first draft had two pictures: the user's wartime photo, with a Type A on the
wrist, and B4, the Lange Type B of October 1941. The user saw that the Lange
could pass for a better picture of the airman's own watch. So the slide is in
thirds: the photo, a Type A from the front, and the Type B.

**B5, the Type A from the front: a Lange, about 1942 by Bonhams' date.** 2273 ×
2922, on white, Bonhams, 16 November 2021,
[lot 123](https://www.bonhams.com/auction/26686/lot/123/a-lange-and-sohne-an-oversized-german-military-steel-manual-wind-observation-wristwatch-circa-1942/).
Chosen because it has the same maker, view and kind of photo as B4, so the dial
is the main difference. The maker of the airman's watch is not known. Also
found, all originals of Type A:

- Lange: Bonhams
  [lot 47](https://www.bonhams.com/auction/30665/lot/47/a-lange-and-sohne-a-steel-oversized-manual-wind-german-military-observation-wristwatch-circa-1942/)
  (2400 × 2400, the whole strap, so the watch is small) and
  [lot 63](https://www.bonhams.com/auction/26683/lot/63/a-lange-and-sohne-an-oversized-german-military-steel-manual-wind-observation-watch-circa-1942/)
  (2163 × 2163, no strap).
- IWC, 1940: Antiquorum
  [lot 213](https://catalog.antiquorum.swiss/en/lots/iwc-ref-431-grosse-fliegeruhr-b-uhr-lot-344-213)
  and
  [lot 531](https://catalog.antiquorum.swiss/en/lots/iwc-ref-431-military-german-air-force-lot-339-531)
  (2048 × 2048), and
  [Sotheby's, 2024](https://www.sothebys.com/en/buy/auction/2024/fine-watches-6/reference-431-big-pilot-a-stainless-steel).

The title is the user's, "World War II: Pilot Watch". The two watches are
private photos, with no public fallback. The airman is in `public/pilot-watch/`,
by the user's decision: its copyright is not known, but other sites show it. The
user confirmed that `BUhr.jpeg` is sharpened by AI.

### A wartime photo of a Type B being worn

The user chose a wartime photo for Type A: an airman putting on his helmet, with
a Type A on his wrist (`BUhr.jpeg`, 1658 × 2496, probably enlarged by software;
the same photo is on Laco's Replika 55 page at 480 × 550). For Type B the user
wants a wartime photo too, not a modern one. None found yet:

- **Bundesarchiv picture database** (bild.bundesarchiv.de): its captions never
  name the watch ("Beobachtungsuhr", "Armbanduhr", "Fliegeruhr": no hits for
  1939–45), and the few photos of observers show none.
- **Wikimedia Commons:** 18 searches, including the Bundesarchiv's photos: none.
- **Laco's two other wartime photos:** a gloved wrist with a B-Uhr and a wrist
  compass (the dial reads as Type A), and a bomber crew where the watch is too
  small to tell.
- **Four photos on 39-45.org, read in Chrome on 2026-12-18: no Type B.** A TZ-UK
  forum thread, "For those who like fliegeruhren", links them. The user read its
  source line, and quoted it: "from a full foto series about the equipment worn
  in the issue 26 januar 1943, french edition of Der Adler by PK Speck and
  titled "Ce qu'emporte l'aviateur volant par-dessus la mer"". The issue itself
  was not seen. Each is a photo of a printed page, 750 px wide:
  - [pl4](https://www.39-45.org/files3945c/8079_pl4.JPG), 750 × 605: two wrists,
    a B-Uhr on one and a wrist compass on the other. The dial reads as Type A:
    one ring of large numbers, no inner ring.
  - [pl15](https://www.39-45.org/files3945c/8079_pl15.JPG), 750 × 864: hands at
    an oxygen hose, with a B-Uhr. The dial is blurred, and reads as Type A.
  - [pl16](https://www.39-45.org/files3945c/8079_pl16.JPG), 750 × 1188: **the
    same photo as `BUhr.jpeg`**, with the page number 43. So this series is the
    source of the user's photo, by the thread's source line.
  - [pl17](https://www.39-45.org/files3945c/8079_pl17.JPG), 750 × 1507: an
    airman in full kit from the side. No readable watch.
- **The magazine itself:** the French Ministry of Defense's digital library
  (bibliotheques-numeriques.defense.gouv.fr) lists the French edition, with the
  1943 issues from no. 1 (12 January). No. 2 is then probably 26 January. The
  site did not load on 2026-12-18, so it is not known if that issue is scanned.
  The Internet Archive's _Der Adler_ 1943 (22 German issues, low resolution): a
  text search of its poor OCR did not find the series, and no French edition was
  found.
- **A shop photo, gone:** the Precista PRS-42 page (mail.timefactors.com) had,
  by a search engine's summary, a photo of an airman with a Type B over his
  flight jacket. The page is now a 404.
- **A book:** Konrad Knirim, _Militäruhren_, pages 342 and 345: photos of
  navigators using the B-Uhr (an IWC forum post, 2014; its own photos were on
  Photobucket, which no longer serves them).

## 9. A mid-century Hamilton dress watch (instruction 17)

Found on 2026-12-19. No photo was found that shows, for certain, a Hamilton
being presented as a service award, with the watch visible. The candidates:

- **H1 (recommended). A real service award, front and back.** A Hamilton in 18K
  gold, rectangular, with the movement 770 (wound by hand). The back says "1933
  1958 John J. Kish more than 25 years service the Timken Roller Bearing
  Company". Everything But The House,
  [18K Hamilton Award Watch Circa 1958](https://www.ebth.com/items/14143813-18k-hamilton-award-watch-circa-1958).
  Both photos are 2400 × 2400 with `?w=2400&fit=max` after the address:
  [front](https://imgix-prod.ebth.com/2025/06/10/15/16/04/Attachment-67b6aba0-8161-4843-9cfa-c0de50d66da3.jpg),
  [back](https://imgix-prod.ebth.com/2025/06/10/15/16/12/Attachment-dc5f4001-2928-43d9-aa57-a38b1cece878.jpg).
- **H2. Rod Serling, with a Hamilton Ventura on his wrist.** A studio portrait,
  1374 × 1600, on
  [Jake's Time Machine](https://timemachinehistory.blogspot.com/2013/07/rod-serling-twilight-zone.html),
  which gives no source or date for it. The watch is a Ventura by its shape: the
  lopsided shield case, the stepped lugs, the crossed lines on the dial. The
  Ventura (1957) is electric: its balance is driven by a battery, not by a
  mainspring. It is also not the usual dress watch of its time.
- **H3. Six men and their new watches, December 1950.** Employees of the Fort
  Worth National Bank show the engraved watches that they got for 25 years. Fort
  Worth Star-Telegram Collection, UT Arlington, AR406-6-2573,
  [Fort Worth National Bank](https://mavmatrix.uta.edu/specialcollections_startelegram1950s/7413).
  CC BY-NC 4.0 by its page. The make of the watches is not given and cannot be
  read. Only a preview is open, 400 × 315: the full file answers 403, so a
  larger copy must come from the library.
- **H4. A student receives "the Hamilton Watch Company award", 1958.** Thomas L.
  Anderson and President Donald R. Theophilus, University of Idaho, 1889 × 1552,
  [PG2, 148-16](https://www.lib.uidaho.edu/digital/pg2/items/pg21680.html). In
  copyright, educational use permitted. It shows a small box, no watch, and the
  record does not say that the award was a watch.
- **H5. "To Peggy", Hamilton's Christmas ad, 1950.** Art by Ward Brackett: a
  husband gives his wife a Hamilton; seven models under them. The scan found is
  602 × 800, from
  [a seller](https://www.kijiji.ca/v-art-collectibles/dartmouth/1950-full-page-magazine-ad-for-hamilton-watches/1552320474).

Background: in the 1950s and 1960s Hamilton had an Awards Division, which sold
watches to companies as service awards
([Hamilton Chronicles](http://www.hamiltonchronicles.com/2016/02/1958-courtney-sort-of.html),
a collector's blog).

### The choice: a round watch, and a service award in action (instruction 18)

The user asked for a round watch on the right and an action shot on the left, so
H1 (rectangular) is out, and H2 to H4 show no watch that is both a Hamilton and
round. A second search, in the digital collections of libraries, found both:

- **The photo:** "Paul Newland of the Hamilton Watch Company shakes hands with
  Golden State Mutual employee Cecil E. Davis, service award recipient", 16
  December 1957, UCLA Library Special Collections, on
  [Calisphere](https://calisphere.org/item/af9e6785-e55b-4bd7-b7d9-9d043f763a24/),
  7311 × 5979. The open box says "Hamilton" in its lid. The watch in it is too
  white to read: its shape is not known. In copyright, so it is private.
- **The watch:** a Hamilton "Presentation", round, 14K gold, 33 mm, from
  [Analog:Shift](https://www.analogshift.com/products/hamilton-presentation-watch-as12478),
  2500 × 2500 on plain white. Its back says "25 yrs" and "8-12-65". So both
  pictures are of service awards, but this is not the watch in the photo.

Also found, and not used: gold watches for 20 years at the Smith House
restaurant in Cambridge, Mass., about June 1960, in wrapped boxes, make not
given
([Boston Public Library](https://ark.digitalcommonwealth.org/ark:/50959/7653b2117),
6143 × 5013).

The photo and the watch both show from the start, with no click (the user's
decision; the first draft had the watch at click 1, as on the Pilot Watch
slide). The title, "Dress Watch", is a stand-in: the user has not chosen one. It
was first over the watch, in the narrow room beside the photo. The user: "Either
center the title on the slide, or over the left image." It is in the middle of
the slide, on the photo's bare wall. Over the middle of the photo, it would be
under the paper with Davis's name, and read as one label with it.

### The photo, chosen again (instructions 19 and 20)

The user asked for every candidate for the photo on the left, and chose **Mayor
Kerrigan, about October 1945**, in place of the Golden State Mutual photo:
"Mayor Surprised on Birthday", Boston Herald-Traveler Photo Morgue,
[Boston Public Library](https://ark.digitalcommonwealth.org/ark:/50959/qz20wt832),
5546 × 4411, CC BY-NC-ND 4.0. The wristwatch shows in its open box. It is a
birthday present, not a service award, and its make is not given. A newspaper
editor's grease-pencil lines cross the print.

Then the user replaced it with **their own photo of Paul Newman** (instruction
23), 810 × 1024: a studio portrait, most likely from 1958 (the user), with a
round dress watch on his wrist. Its source is not known yet. It is taller than
it is wide, so the room beside it is wide enough for the title on one line, over
the watch.

Two candidates that this plan did not list:

- **Walgreen, 15 November 1949:** Robert A. Knoll gets a gold watch for 25
  years, behind a cake that says "25 yrs.". The watch does not show.
  [Wisconsin Historical Society](https://wisconsinhistory.org/Records/Image/IM62852).
- **University of Idaho, 1966:** Alfred Joseph Eiguren gets the Hamilton Watch
  award. The watch does not show.
  [Student Organizations Collection](https://www.lib.uidaho.edu/digital/pg2/items/pg21702.html).

## 10. The clip on the Field Watch slide (instruction 21)

The user's clip: six seconds of _The Battle of San Pietro_ (1945), in which
soldiers set their watches together. It shows what the A-11's hacking seconds
hand was for. Choices made here:

- **The clip is on the left, 640 px wide, and the Elgin on the right**, both
  from the start, as on the Dress Watch slide. The full 4:3 picture, 735 px,
  would leave too little room for the watch.
- **The title is over the clip.** Centred on the slide, it would lie across the
  clip's edge; over the watch, it would wrap.
- **The clip is brighter than the film:** 99% of its pixels were below 111
  of 255.
- **A plain loop, with a cut:** the hands jump a little every six seconds.
- **The P key pauses it** (instruction 22), through
  `components/LoopingClip.vue`. Space, the usual key, is Slidev's next click,
  and a mouse click goes forward everywhere (`../../../docs/navigation.md`,
  "Mouse clicks").

## 11. A famous wearer of an Art Deco watch (instructions 24 to 26)

**The wearer: Cary Grant, the user's photo** (500 × 616, date and source not
known). With the Tank, he replaces the Hamilton ad (S1) on its slide
(instruction 27); the slide's text stays. He looks at the watch, so he points
the audience to it. The second file the user found is smaller (200 × 252), so it
is not used. The dial cannot be read, so the photo does not show that it is a
Tank; [Crown & Caliber](https://www.crownandcaliber.com/p/cary-grants-watch)
says that he owned one.

**The title: "1920s–1930s: Art Deco"** (the user's words, instruction 28), over
the watch. It has the form of the next two titles, "World War II: Field Watch"
and "World War II: Pilot Watch". The other order, "Art Deco, 1920s–1930s", has
the form of "The Wristlet Waltham, 1914", which names one dated thing.

**If a redistributable picture is needed:** Rudolph Valentino in _The Son of the
Sheik_ (1926, public domain in the US since 2022), arms crossed, a small
rectangular watch on his wrist: at about 35:08 in
[this copy](https://archive.org/details/the-son-of-the-sheik-1926-by-george-fitzmaurice)
(1440 × 1072, an unofficial Blu-ray rip). Watch sites say that it is his own
Cartier Tank; the dial cannot be read.

**The watch beside him.** The options, in order, with the sellers' dates. All
are in copyright, so no preview of them is in this repo.

1. [Cartier Tank, about 1920](https://www.sothebys.com/buy/d06f6849-d64f-49ce-a2f7-eb17f0715b40/lots/2f327211-2300-413b-b385-53c0d758ce4b):
   on the slide. The closest in shape to the watch on his wrist, and the easiest
   to read. A luxury watch, not a usual one.
2. [Gruen Curvex "Baron", about 1937](https://www.analogshift.com/products/gruen-curvex-baron-as09759):
   the most Art Deco in style, American, tonneau.
3. [Hamilton Piping Rock, about 1929](https://www.analogshift.com/products/hamilton-piping-rock-as08341):
   American, black enamel bezel; not like the watch on his wrist.
4. [Rolex Prince, about 1935](https://www.phillips.com/detail/rolex/106772):
   flared sides; the photo is at a slight angle.
5. [Reverso, 1930s](https://loupethis.com/auctions/jaeger-lecoultre-reverso-black-dial-1930-s-staybrite-steel):
   its turning case does not show from the front.
6. [Gruen Curvex "King", 1937](https://analogshift.com/products/gruen-curvex-king-as09758):
   narrow, so small on the slide.

**Not used, for their dates:** many Tanks sold as "Tank Normale" look like the
1920s but are later, for example about 1950 and about 1960.

## 12. The watch beside Paul Newman (instructions 29 to 31)

**On the slide: the Etsy seller's clip of a Bulova 23 of 1960**, with its
background, in place of the cut-out Hamilton (section 9). Its last shot is the
movement as it runs: the audience sees Part 1's balance wheel and hairspring in
a watch like Newman's, which no still shows. Its pale dial and dark strap are
also nearer to the watch on his wrist, and 1960 is near the photo's likely
date, 1958. The options, in order:

1. [The clip](https://www.etsy.com/listing/4638173401/1960-bulova-23-jewel-watch).
   Its cost: it moves beside the portrait and cuts each 4.5 s. If that takes the
   audience from Newman or from the speaker, cut the shot at an angle first.
2. The Hamilton "Presentation": solid 14K gold, and engraved for 25 years of
   service, as the handout text says. Its files stay in `stem-private`.
3. The Bulova listing's first photo (2983 × 2983): a still of the same watch.
   Its strap ends at a plastic stand, so it cannot run off the slide, and its
   gray background makes it hard to cut out.
4. [A Bulova ad of 1959](https://mybulova.com/sites/default/files/vintage_ads/bulova-ad-1959-4.jpg)
   (1000 × 1363, © 1959; whether it was renewed is not known), "Echoing the slim
   look in men's fashions": a good line for Part 3, but it sells "slim
   waterproofs", not dress watches, and its text is too small for the room.

The Bulova is rolled gold plate, and nothing says that it was an award, so it
does not illustrate the handout text's 25-year gift.

**The title is in the middle of the slide** (instruction 32), over the edge
between the photo and the clip, clear of Newman's face and of the dial.

## 13. An infantry watch in place of the A-11 (instructions 33 to 35)

**The Elgin A-11 stays.** The A-11 was mainly for aircrews, and the infantry had
the "Ordnance Department" watch, with small seconds
([Worn & Wound](https://wornandwound.com/military-watches-world-u-s-part-1/)).
The user: the difference is too pedantic for a quick overview of watch styles.
The A-11 also has the hacking center seconds that the slide's text explains, and
the black dial that people know as a field watch. Looked at, all in copyright:

- [Bulova, mid-1940s](https://www.analogshift.com/products/bulova-wwii-ord-dept-usa-military-watch-as12537):
  an Ordnance watch with a black dial.
- [Hamilton, unissued](https://www.ima-usa.com/products/original-u-s-wwii-unissued-ordnance-department-wrist-watch-by-hamilton-od-grade-17-jewels-fully-functional):
  also has a photo at an angle.
- [Hamilton, on brown leather](https://www.ima-usa.com/products/original-u-s-wwii-ordnance-department-wrist-watch-by-hamilton-with-original-band-functional):
  at an angle, too worn (the user).
- [Hamilton GG-W-113, 1974](https://www.analogshift.com/products/hamilton-gg-w-113-as12596):
  the classic field watch, but not of this war.
- The Elgin's own listing has it at an angle too, on a plastic stand.

## 14. A Timex ad, for the Timex slide after Dress Watch (instructions 36 to 40)

The slide's title is the slogan: “Takes a Licking and Keeps On Ticking”.

**The whole page of the Mickey Mantle ad of 1953, and a Timex 100 on a wrist.**
The ad shows the toughness and the price, and its subheading has an early form
of the slogan: "Take A Licking Yet Keep On Ticking". The Timex 100 is the user's
picture, brightened with a curve. To put the watch midway between the title and
the slide's bottom, `evidence/extend_top.py` adds background above it. To
enlarge the photo instead crowds the title. No ad found has the slogan as its
headline. Looked at, all from
[The Vintage Wristwatch](https://thevintagewristwatch.com/pages/print-ads-timex)
unless a line says otherwise:

- Race horse, 1953: the same subheading, a less famous subject.
- "Imagine! The features of a $50. watch for only $9.95", 1953: the largest
  price; the toughness is only in drawings.
- Lobster, 1956: the funniest picture, no slogan.
- Rocky Marciano, 1954: he says the slogan, in small type. The scan is only 527
  px wide.
- "Just 16 coins buy a Timex", 1955: only the price.
- [The outboard motor commercial, 1959](https://archive.org/details/1959CommercialForTimexWatchesad4):
  the famous torture test, for the Timex 100 at $15. The user: "The propeller
  clip isn't great."

Facts for the text: the
[Pop History Dig](https://pophistorydig.com/topics/keeps-on-ticking-1950s-1990s/)
(the ads, one in three U.S. watches by the end of the 1950s) and a
[company history](http://www.fundinguniverse.com/company-histories/timex-corporation-history/)
(most jewelers refused Timex; drugstores, hardware stores and tobacco stands
sold it). They give the jewelers' markup as 100% and 50%; perhaps one counts on
the cost and the other on the price. No source was found for "heirloom" or
"replaceable".

## 15. Goldfinger, for the Dive Watch slide (instruction 43)

**Two Blu-ray frames, cut along a diagonal on the slide.** The user's JPEG has
Bond and his Rolex Submariner side by side, but is only 850 × 433. Both frames
are in
[Screen Musings' gallery](https://screenmusings.org/movie/blu-ray/Goldfinger/)
at 1206 × 719 (numbers 22 and 23), where the watch is about 1.6 times as large.
[BAMF Style](https://bamfstyle.com/2012/10/05/bond-style-summer-formalwear-in-goldfinger/)
has a frame of the watch at 1165 × 701, with a reflection of the flame on the
bezel. Movie-Screencaps may have 1920 × 1080, but shows a bot check, so it was
not searched.

## 16. The Speedmaster, for the Racing Chronograph slide (instructions 44 and 45)

**Neil Armstrong's own Apollo 11 watch, then Buzz Aldrin on the Moon.** Aldrin's
watch is lost. Armstrong's is at the
[Smithsonian](https://airandspace.si.edu/collection-objects/chronograph-armstrong-apollo-11/nasm_A19731247000),
and both were the ST 105.012
([Monochrome](https://monochrome-watches.com/exclusive-truth-real-armstrong-aldrin-speedmaster-references-how-omega-speedmaster-became-moonwatch/),
from Omega and NASA's James Ragan). Aldrin's photo is cropped to the figure, so
that the watch on his wrist is larger. Also looked at, all of the same model:

- [Analog:Shift](https://www.analogshift.com/products/omega-speedmaster-professional-as01588),
  2000 × 1333: at an angle on a rusty wheel, the best one if the slide needs
  more of racing.
- [Craft & Tailored](https://www.craftandtailored.com/products/1966-omega-speedmaster-professional-ref-105-012-cal-321-pre-moon-2),
  1920 × 2560: from the front, with orange markers.
- [Sotheby's](https://www.sothebys.com/en/buy/auction/2019/omega-speedmaster-to-the-moon-and-back/omega-speedmaster-ref-st-105-012-66-original),
  2000 × 2000: in front of a drawn moonscape.

## 17. The Glycine Airman, for the Travel Watch slide (instruction 46)

**On a map of South America**
([Analog:Shift](https://www.analogshift.com/products/glycine-airman-as01325),
2048 × 1365): the map says "travel", the photo is wide enough to fill the slide,
and both rings of 24 hours are easy to read. Also looked at, of 25 dealers'
photos:

- [Craft & Tailored](https://www.craftandtailored.com/products/1950s-glycine-airman-w-box-and-papers),
  2062 × 2749: from the front on black, 1950s. The sharpest, but tall, so it
  fills only a part of the slide.
- [Analog:Shift](https://www.analogshift.com/products/glycine-airman-as02461),
  2500 × 1667: on a watch repair manual, so nothing says "travel".

Wikimedia Commons: no Airman found, but its search was not reliable that day.

## 18. The quartz crisis: the Astron, its numbers, and a price chart (instructions 47 to 63)

### The Astron's photo

Seiko's own press photo, from
[Teddy Baldassarre's guide](https://teddybaldassarre.com/blogs/watches/seiko-astron-guide)
(2000 × 1500): from the front, on grey with a vignette, which the slide
continues as a radial gradient. Private (`watches/media/` in `stem-private`).
The line "Someday all watches will be made this way" is Seiko's: its
[Astron history](https://www.seikowatches.com/uk-en/products/astron/astron-history)
quotes it as "Seiko's communication of the day", after the Astron's launch,
with no year; the user found the ad itself by an image search (a 1974 ad, by
the title of a Reddit post; also an eBay listing and a YouTube video). An
earlier search here missed it. The best Seiko quartz ad found then: "The Seiko Quartz Is Changing the World's Standard of
Accuracy", in the Pan Am _Clipper_ of November 1974
(<https://archive.org/details/pan-am-clipper-magazine-1974-11>, page n5,
799 × 1079, no watermark); larger double-page Seiko ads are in _Esquire_
(1975-09, n15; 1975-10, n50) and _Maclean's_ (1975-10-06, n4; 1975-11-03, n8;
1976-11-01, n7; 1976-11-15, n8), up to 2000 px wide.

The Astron's facts: ¥450,000 in 1969, $1,250 at ¥360 to the dollar, $11,400 in
2026 dollars, about the price of a car (a Corolla was ¥432,000 in 1966); ±5 s a
month (Seiko Museum); the project began in 1959 (the "59A Project"), so "ten
years of research". Only 20 were made by December 1969 (Seiko), not 100.

### The quartz crisis in numbers

The Swiss share of the world's output, in pieces, read off the FH's chart in
Schluep Campo and Aerni, "When corporatism leads to corporate governance
failure", p. 106 (source FH, BBl 1983 III 945): 1949 59%, 1954 50%, 1964 42%,
1974 38%, 1975 32%, 1976 28%, 1977 27%, 1978 24%, 1979 19%, 1980 17%, 1981 14%,
1982 9%. About 88 million of 235 million in 1974, 37 million of 390 million in
1982. Glasmeier and Brunner (1990): 40% of the world's exports by volume in 1974,
10% ten years later. Swiss exports: 84.4 million pieces (1974) to an average of
31.3 million (1982–84). Jobs: 89,000 (1970) to 33,000 (1985) (Donzé); the
28,000 on Wikipedia is 1988's. Quartz was 3% of the world's units in 1975, 31%
in 1979.

Firms, jobs and Japan, as the user gave them (instruction 61), checked on
2026-12-20:

- The [Seiko Museum](https://museum.seiko.co.jp/en/knowledge/relation_11/)
  gives both, "according to one set of estimates", with no source for them:
  Swiss watch companies "from over 1,600 in 1970 to fewer than 600 by the middle
  of 1980's"; jobs "from 90,000 in 1970 to 33,000 in 1984". It says that in
  1980 Japan's "total number of timepieces", clocks too, passed Switzerland's,
  "making Japan the top manufacturer in the world"; in 1979 Japan made 60
  million watches (55% quartz) and 44 million clocks.
- [Gear Patrol](https://www.gearpatrol.com/watches/a35132235/seiko-astron/)
  (2023), "It's said that", with no source: firms about 1,600 (1970) to 600 by
  1983; jobs 90,000 (1970) to 28,000 (1988).
- Donzé (above) gives 89,000 to 33,000 in 1985: so 33,000 is the mid-1980s by
  two sources, and 28,000 is 1988's.
- 634 firms in 1985 is in a 2026 essay,
  [Watches and Power](https://elizabethcareynugent.substack.com/p/watches-and-power),
  with no source. The companies bar first showed 634, from that essay, with
  no record of where it came from. On 2026-12-20 it changed to 600 (instruction
  72), the figure of the source that the handout cites (the Seiko Museum), and
  of [Ben's Watches](https://benswatches.substack.com/p/the-watch-that-saved-switzerland)
  ("around 600 by 1983").
- The two other pages the user gave were 404 on 2026-12-20:
  `bedwards.github.io/hex-index/wikipedia/quartz-crisis/index.html` and
  `commoncog.com/c/cases/swatch-swiss-watch-quartz/`.
- "Japan the world's largest watch producer by 1980" is Seiko's claim, in
  timepieces (clocks too). The FH's share above (Swiss 17% of the world's
  watches in 1980) fits it, but gives no Japanese figure.

### Prices, in 2026 dollars

Method: a dollar price by the US CPI-U (BLS: 1969 36.7, 1971 40.5, 1973 44.4,
1974 49.3, 1976 56.9, 1977 60.6, 1978 65.2, 1979 72.6, 1980 82.4, 1983 99.6,
1986 109.6; November 2026 336.040). A price in yen or pounds goes to dollars at
that year's exchange rate first (¥360; £1 = $1.75 in 1977, $1.92 in 1978, $2.12
in 1979). For the Argos catalogs of 1978–79, 1978's and 1979's rates give the
same result within 1%. The user decided on 2026 dollars for now, and to update
all the numbers to 2027 before the talk.

The user's research (`evidence/quartz-prices-research.md`) gives catalog prices
of the time. On 2026-12-20 these were checked on the scanned pages, in Chrome:

- Argos 1978–79, PDF page 36: item 6, "Gent's Quartz Analogue Day/Date Watch",
  £22.75. The same page has LCD watches from £18.45.
- Houston Jewelry 1980–81, PDF page 59 (not 58, which is Montique): Timex
  59611, "Men's Quartz Watch", list $49.95, $39.97. The same page has Timex
  mechanical watches: 11217, a ladies' fashion watch, $19.97, and 23427, a men's
  calendar watch, $25.47. The Montique quartz watches on page 58 are $67.50 and
  up, not the $59.95 of the research, which may be on another page.
- Houston Jewelry 1983–84, PDF page 56: Timex 43817, $23.97; also Timex 59911,
  "Men's Sport Watch", quartz analog, $19.77, the cheapest quartz with hands on
  the spread, and Timex 11217 (mechanical), still $19.97.
- Houston Jewelry 1986–87, PDF page 56: Lorus Wrister, $18.95 and $22.95; Timex
  31341, $19.95. Every Timex on the spread is quartz.

The 1980 price is also in the Montgomery Ward catalog, Fall/Winter 1980
(<https://archive.org/details/1980-montgomery-ward-fall-winter-catalog>,
page 118): "Chrome-plated quartz analog … From Japan", $39.95; on the same page,
a Swiss pin-lever pocket watch (Dorset) at $39.95.

| Year | Watch | Then | 2026 |
| ---- | ----- | ---: | ---: |
| 1969 | Seiko Quartz-Astron | ¥450,000 | $11,400 |
| 1971 | Seiko 38SQ (Watchonista) | ¥135,000 | $3,100 |
| 1973 | Pulsar, steel | $275 | $2,100 |
| 1974 | Seiko 38SQW, steel (a collector's blog) | ~¥150,000 | ~$3,000 |
| 1976 | Texas Instruments LED | $19.95 | $118 |
| 1977 | Texas Instruments LED | $9.95 | $55 |
| 1978 | Argos, quartz with hands | £22.75 | $224 |
| 1980 | Timex 59611, quartz with hands | $39.97 | $163 |
| 1983 | Timex 59911, quartz with hands | $19.77 | $67 |
| 1986 | Lorus Wrister | $18.95 | $58 |
| 1958 | Timex Marlin, mechanical | $9.95 | $116 |
| 1974 | Timex, mechanical | $14.95 | $102 |
| 1980 | Timex 11217, mechanical | $19.97 | $81 |
| 1983 | Timex 11217, mechanical | $19.97 | $67 |
| 1977–79 | Sandoz 17-jewel (Argos, one catalog number) | £11.25–14.79 | $109–145 |

The 1974 Seiko price is converted at 1971's rate. In 1983 the cheapest Timex
quartz with hands ($19.77) and the cheapest Timex mechanical ($19.97) cost the
same. The mechanical Timex kept its dollar price while prices rose about 10% a
year, so in 2026 dollars it fell too: a flat line for Timex would be wrong. The
Sandoz rose 31% in pounds in two years, faster than UK inflation, as the franc
rose. The Sandoz quartz model's price did not fall: quartz got cheap through
new, cheaper models, so the chart shows the cheapest watch of each year, not one
model.

### The chart

Options for one scale from $11,400 down to $55:

1. **A linear scale that follows the price (chosen, the user's design):** once
   the lowest price falls to half the height, the top is twice that price, so
   the price stays at half the height and the rest of the chart rises off the
   top. The scale stops at a fixed top ($240 now), so the drop below the
   mechanical watch shows on a fixed scale. The audience sees
   the scale change, and needs no log scale.
2. A log scale: the whole story at once, but a non-specialist does not read it.
3. A linear scale with a zoom at a click: two scales, and a cut between them.

The current chart (instructions 58 to 61): quartz with hands in the accent, and
"Mass-market Swiss" in the second colour, so that the room does not read it as
the average Swiss watch. Both lines draw in over time, and the scale follows the
quartz line only (`follows`). The scale stops at $240. The Sears prices below
are the source from 1975 on. The quartz line keeps the Astron, Seiko and Argos
points before 1982, and Sears from 1982: the discount catalogs (Houston Jewelry)
were about half Sears's price ($19.77 against $49.95 in 1983), so the two are
not mixed in one year. Houston's and Wards's 1980 prices are left off for that
reason.

Each line's name rides with its price beside its head from click 0, so that
the colours are named before the lines move; the names were first only at the
lines' ends (instruction 62). A step back cuts to click 0: played backward,
the prices would rise (instruction 62; the house default for a story animation
is to play backward, `docs/navigation.md`, and the Mainspring slide is the
other exception).

Where the labels go (instructions 67 to 69): first, each label sat over its
head and slid to the head's left near the plot's right edge, and the lower of
two close labels flipped under its head. The user saw "Mass-market Swiss" drawn
over the blue line once it slid left, and the Swiss label jump twice (under its
head as the quartz line came near, and back over it as the lines crossed).
Options for the labels:

1. **To the right of the heads, always (chosen):** no line runs to the right of
   a head, so a label never covers a line. It needs room at the plot's right:
   "Mass-market Swiss" is 196 px wide on one line, and the plot was 760 px with
   88 px to spare. On two lines ("Mass-market", 127 px) the plot is 690 px wide
   (9% narrower); on one line it would be about 630 px (17%).
2. Over the heads, sliding left near the edge (the first design): the slid
   label covered the other line.
3. Each label on a fixed side of its head (quartz over, Swiss under): the two
   overlap once the lines cross, at the end.

Close labels stack in their heads' order, as near as they can be to where each
would be alone (`stackedTops`, least squares). They moved smoothly while the
heads kept their order, and swapped once, where quartz falls below Swiss, about
1985.4. Then (instruction 70) the Swiss label keeps where it starts while its
line climbs past it as the scale zooms, and then hangs under its head
(`labelSide: "under"`); quartz's stays over its head. The two point away from
each other, so they never swap: at the end, quartz's label is over its head,
level with the Swiss head 14 px above it, and Swiss's is under the Swiss head.
Then (instruction 71) the labels swap sides where the lines cross: the label of
the line with the highest price is over its head, and the other's under, kept
inside the plot (`labelTop`). The swap marks the moment quartz becomes the
cheaper, and at the end each price is beside its own end point. Keeping an
under label inside the plot gives the Swiss label's wait at the start too, so
the start-position rule and the stacking (`stackedTops`) went.

The axis label (instruction 68): what the scale counts went from the slide's
subtitle to over the top of the vertical axis, flat, right-aligned with the
axis, so it stays left of the quartz label at click 0. The plot moved down
20 px (top 150, height 330) so its two lines clear the title.

Two more clicks (instruction 63) put bars over the same years: the Swiss watch
companies, then the jobs, in 1970 and 1985 (the mid-1980s figures above, drawn
at 1985). The price lines dim to background with no words, the bars and their
scale fade in, in the Swiss line's colour, and the subtitle names what the scale
counts. Options: bars over the chart (chosen: the shared years tie the
industry's fall to the price's); a slide of their own (simpler, but loses the
shared years); bars on a second axis beside the lines at full strength (two
scales at once). No figures for 1975 or 1980 were found, so each set has two
bars. Most of the fall in the Swiss share came before quartz with hands was
cheap (38% in 1974, 17% in 1980), which two bars do not show.

Lines tried and dropped:

- **Timex (mechanical), as a third line (instruction 58):** it crossed the Swiss
  line four times between $68 and $119, and Timex was not cheaper than Swiss, so
  it did not tell the story of being undercut. Dropped (instruction 60).
- **Japanese and Hong Kong mechanical (instruction 61):** Sears's cheapest were
  at the Swiss price, not below it: 1972 "Shock-resistant Japanese movement"
  $15.99 ($129; Swiss $80); 1977 "Dependable 7-jewel Japanese movement" $15.99
  ($89); 1979 7-jewel imported $19.99 ($93); none found 1982–86. This matches
  the user's research (section 2, "comparable prices"). The line would lie on
  the Swiss line. Not drawn: the user chose to tell the story with the number of
  firms and jobs.

The Swiss line ends in an assumption: the user chose to keep it at its last
price (instruction 59, "unsold inventory"). Sears's men's pages have no Swiss
watch from 1977 (Japanese 7-jewel takes its place; 1977's 1-jewel Swiss
watches are on the girls' page, Mickey Mouse by Bradley), so the line stays at
1975's adult price, $87.

Sears Christmas catalogs ([1969](https://archive.org/details/1969-sears-christmas-wish-book_202208),
[1972](https://archive.org/details/1972-sears-christmas-wishbook),
[1975](https://archive.org/details/1975-sears-christmas-wishbook),
[1977](https://archive.org/details/1977-sears-christmas-wishbook),
[1979](https://archive.org/details/1979-sears-christmas-wishbook),
[1982](https://archive.org/details/1982-sears-christmas-wishbook-catalog),
[1983](https://archive.org/details/1983-sears-christmas-wishbook-catalog),
[1984](https://archive.org/details/1984-sears-christmas-book),
[1985](https://archive.org/details/1985-sears-christmas-wishbook-catalog),
[1986](https://archive.org/details/1986-sears-christmas-wishbook-catalog)),
read on the scanned pages, regular prices (1984 and 1985: "after 12/31"):

- 1969: Sears Swiss-movement "Wardrobe" $12.99; Timex Fully-Numbered $9.95.
- 1971: adult pages show only electric and electronic watches: skipped.
- 1972: Sears calendar "From Switzerland" $9.99; Timex Dress-style calendar
  $13.95.
- 1975: no men's page; Swiss-movement $13.99–19.99; Timex Classic $10.95.
- 1977: men's Sears watches with a 7-jewel Japanese movement, $15.99–26.99;
  Timex sport calendar $15.95.
- 1979: men's Sears 7-jewel imported $19.99; Timex sport calendar $21.95; no
  Swiss, no quartz with hands.
- 1982: Timex men's pin-lever $24.95; Timex men's quartz analog $59.95.
- 1983: Timex men's pin-lever $24.95; men's quartz $49.95.
- 1984: quartz analog men's $29.95.
- 1985: Timex men's mechanical calendar $29.95; men's quartz $29.95.
- 1986: Timex men's mechanical calendar $29.95; men's quartz analog $24.95. The
  only Swiss watch is a 17-jewel pocket watch.

The tools that found the watch pages in the catalogs' OCR are in
`evidence/catalog-tools/`.

The first version had one quartz line, of watches with hands, in the accent,
and the mechanical Timex in ink, so that it differed from the axes (muted). A
version before it had two quartz lines, the cheapest quartz watch (digital from 1973) and
quartz with hands, which split at 1971: the user chose analog quartz only
(instruction 57). Digital fell faster ($55 in 1977, Texas Instruments), so a
line of the cheapest watch would hide how slowly watches with hands fell (the
research, section 5: the US ITC saw the same). One click runs from 1969 to 1986,
at 0.5 s a year.

## 19. The Microbrands slide: a wall of logos (instructions 66 and 76)

The 20 logos are private (`watches/media/logo-*` in `stem-private`, whose
`README.md` gives each file's source): logos are trademarks. Sources, in order
of preference: the brand's own site (the header's logo, an inline SVG or an
image), then Wikimedia Commons (Sinn, Doxa, Sea-Gull). Sites found by search
where the obvious domain was wrong: Studio Underd0g is `underd0g.com`
(`studiounderd0g.com` and `.co.uk` are parked); San Martin is
`sanmartinwatches.com` (its "only official store", by its About page;
`sanmartinwatch.com` goes to a retailer); Addiesdive is
`addiesdivewatches.com`; Islander is Long Island Watch's own brand, with no
site or logo file of its own, so its wordmark is cut from the banner of the
Islander Watches collection on `longislandwatch.com`, without the line
"AFFORDABLE WATCHES" under it, which would be a few pixels high on the wall;
Parnis has no clear official site, and `parniswatch.com` calls itself the
"parnis official store". Sinn's and Merkur's sites refuse scripts, and were read
in Chrome. Small files, which may look soft on a projector: San Martin
(100 × 100), Merkur (205 × 58), Boderry (280 × 80), Sea-Gull (280 × 78),
Islander (341 × 50).

Colours (the user's choice, "Original colors", over one ink colour for all):
each as the brand draws it. A white logo, made for a dark header, is shown in
black, since the slide is light: Pagani Design, Formex and Islander were made
black; Studio Underd0g's pale pink, which does not read on the paper, is black.
Merkur's pale gold script does not read on the paper either, so it keeps its
site's black band.

Sizes, options:

1. **The same area for each logo, with a cap on the height, in rows that wrap
   (chosen):** a long wordmark is wide and a badge is tall, and they look as
   big as each other. The rows are uneven, which suits a wall of logos.
2. A grid of equal cells, each logo fitted to its cell: neat, but Daniel
   Wellington (14.5 : 1) would be 10 px tall in a 150 px cell, under the 17 px
   floor for text, beside 60 px badges.
3. The same height for each: the wordmarks would run across half the slide.

At `area: 5200, maxHeight: 72` the first 19 logos fill four rows under the
title, and Islander, the 20th, is alone on a fifth row, centered. The user
chose to keep it so, over a smaller `area` that would fit all 20 in four rows.
