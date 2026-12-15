# Instructions

## The first message, 2026-11-29

This was in another session, in the `work1` worktree (transcript
`2ef6d88d-ac75-42b3-8a60-41480ac4824a`, in Claude Code's projects directory for
`work1/watches`).

> In part 3, there will be a section on women's fashion. Can you find an
> distributable image of multiple swatches on one wrist? What's the best image
> you can find, that I can add to the repo, to illustrate " Swatch makes owning
> multiple inexpensive, playful watches fashionable among teens "?

The answer: one openly licensed photo shows several Swatches worn together
(`PLAN.md`, section 1). Its arm is a man's. No photo of a woman's wrist was
found.

## The second message, 2026-12-11

> At one point we looked for pictues of a swatch watch, multiple on one arm, not
> sure if that was in this project or something else. Can you find it, and the
> various pictures we found?

## The third message

> I also want images of:
>
> Cartier Panthère from mid 1980s a Fossil watch next to its collectible tin,
> mid 1990s Chanel J12, white c. 2003 A gold Michael Kors Runway, or the
> rose-gold Bradshaw. Big boyfriend watch. c. 2010 First generation Apple Watch
> c. 2015 Small Cartier Tank around 2023-2024

## The fourth message

> Of course, ones I can upload to the repo, so redistributable.

## The fifth message

> Ok, maybe we should make a task for this, womens-fasion

## The sixth message

> The "on a wrist" thing was only for the Swatch, since people actually wore 3
> at the same time on the same wrist. For the others, we don't need to prefer
> wrist shots, in fact just the plain watch, which seems to be the norm for
> marketing photos, might be better.

## The seventh message

> For swatch, since finding swatches on a wrist is difficult, the best so far is
> "All my pretty (working) (S)watches" by srgpicker,"

## The eighth message

> Next picture, representing the 1920s through 1960s or so: dainty dress watch:
> a tiny face, gold or silver tone, on a thin band or bracelet.

## The ninth message

> For the fossil watches, those tins don't look like Fossil tins. They don't
> have the fossil logo, and the fossil tins are only a little bigger than the
> watch, your tins look like lunch boxes.

## The tenth message

> https://collections.museumsvictoria.com.au/items/405631 doesn't seem to have a
> picture.

## The eleventh message

> We can go with your : Cartier Panthere lady's 2 tone watch by Gisling, CC
> BY-SA 3.0, 2000 × 1334.

## The twelfth message

> The dainty watches might be dainty, but they don't look it. Maybe we need to
> see it on a wrist for scale?

## The thirteenth message

> The Product Photography - Fossil Watch Shoot by Jake Cook, looks like a
> chronograph, and the tin is square. We need a rectangular tin, which was more
> iconic for women's fossil watches of the period.

## The fourteenth message

> New plan, I will find pictures and we can store them in stem-private/watches.
> Perhaps we should create a media folder in there. Also they should be stored
> under a name for their role, like 1990s-fossil-watch-and-tin.jpeg or some
> such. They can go in the exported PDF and the talk. Should move stem-private
> to be a sibling of stem/ and create some worktrees?

## The fifteenth message

> We can punt the handout question.

## The sixteenth message

> Can you download the high res image from here? For some reason, right clicking
> doesn't work for me in browser.
>
> https://www.jomashop.com/michael-kors-mens-watch-mk5605.html#&gid=image-gallery&pid=image-gallery-1

## The seventeenth message

> Sure

(To: copy it into `stem-private/watches/media/` as
`2010-michael-kors-bradshaw.jpg`, with a README entry.)

## The eighteenth message

> We're ready for our first section of Part 3, Women's Fashion. In put a bunch
> of photos in stem-private/watches/media/ to use. It's up to you to decide how
> to implement this in terms of how many underlying slides we use. The main
> thing of the sequence is, for most of it the trends are split into two
> segments, low end and high end. We show low end on the left and high end on
> the right. Whenever one of them changes, we update that side & show the year
> at the bottom. A few things take up the full screen, both left and right.
> Here's the sequence:
>
> - Click 0: Women's Fashion, full screen
> - Click 1, 1920s-1970s: Dainty dress watch, full screen
> - Click 2, 1985: left Swatch; right Dainty dress watch shrinks to the right
> - Click 3, 1985: left Swatch; right Cartier Panthère, two-tone
> - Click 4, 1992: left Fossil; right Panthère
> - Click 5, 2003: left Fossil; right Chanel J12, white
> - Click 6, 2005: left Motorola Razr; right J12
> - Click 7, 2011: left Michael Kors, oversized gold or rose gold; right J12
> - Click 8, 2015: Apple Watch, full screen
> - Click 9, 2023–24: left Apple Watch shrinks to the left; right Small Cartier
>   Tank
> - Click 10, 2026: left Apple Watch; right Tiny "grandma watch"
>
> Please implement.

(The user sent the sequence as a table, with the headings Click, Year, Left and
Right. It is a list here.)

## The nineteenth message

> The date for Kors should be 2012, for Small Cartier Tank should be 2023.
> Please update the filename for Kors.

## The twentieth message

> We shouldn't have separate years on the left and right, but rather one year in
> the bottom middle. Also, our image guidelines say the image should go from the
> bottom to the top of the screen, and to one edge.

## The twenty-first message

> When the Apple Watch is by itself in 2015, its zoomed in so far we can't see
> all of the band. Instead of bleeding to the left and right, just have it
> centered and bleed top and bottom.

## The twenty-second message

> New image for dainty dress watch, 1920s-1970s, this is a jpg.

## The twenty-third message

> The new dainty watch picture actually has a lot of backgorund, so let's try
> making it go left to right, the top and bottom of the image will be cropped,
> that's ok. Then we can keep the same size, same top and bottom crop, when we
> move it to the right, so the left & right crop we be more severe when moved to
> the right.

## The twenty-fourth message

> The apple watch stays as it is, because on that one the watch takes up more of
> the slide.

## The twenty-fifth message

> That's good, but the dainty watch isn't centered vertically, although it seems
> to be horizontally. Can you find it & pan it until it's centered vertically?

## The twenty-sixth message

> We're getting closer. For the swatches, can we zoom in that image 2x? The
> swatches are kind of small in the middle. For the Cartier, can we zoom in a
> little so it fills the width of the right half, it will bleed off the top, try
> to get the arbor at the center of the watch, where the three hands join,
> closest to the vertical center.

## The twenty-seventh message

> For the swatch, it looks like it doesn't go to the middle line of the slide?
> It should fill to there if possible.

## The twenty-eighth message

> Aesthetically, do you think it looks better if the images touch in the middle,
> or if there's a little gap of background color between them like you had it?

## The twenty-ninth message

> I'm removing the backgrounds from the ones on a white background, I've already
> done it for J12, you can find it in the media folder. It's straight forward
> for everything after the J12. They would all have the paper color as the
> background, and we wouldn't have a paper strip in between white backgrounds.
> So consider only ones before that.

## The thirtieth message

> Sure, convert the J12 to WebP. Also, once we remove the background, we no
> longer need the edge of the image file to define the size of the watch on
> screen. YOu can think of it as, the paper background naturally bleeds, so we
> can make the image whatever size looks best. The J12 seems a little big, with
> the top of the watch too close to the top of the screen, and the bottom also a
> little too close, what do you think would work best?

## The thirty-first message

> You can get rid of the PNG. The Razor and Kors both have cutouts now, please
> conver to WebP and size them as appropirate.

## The thirty-second message

> The kors is too big, imagine a wrist, the wrist should be about the same size,
> i.e. the band should be about the same size.

## The thirty-third message

> The Kors is slightly tilted too, the other direction. Just match their
> heights. Right now the Kors bracelet extends too high up and too far down
> compared to J12.

## The thirty-fourth message

> Also, we have 3 more with background removed. Please convert to WebP and
> remove the PNG versions, and size them appropriately.

## The thirty-fifth message

> Let's make the Kors 0.85

## The thirty-sixth message

> You can do the declined step, just use the safe version that won't `rm /`
> when the shell variables are empty.

## The thirty-seventh message

> For the fossil, I now have a separate tin & watch transparent PNGs, can we
> combine them somehow? Maybe rotate one, and possibly crop the watch since it's
> kind of all band right now?

## The thirty-eighth message

> Let's have the watch on the left (this is within the left panel), have it run
> off the top and bottom of the slide, the tin rotated 90 degrees clockwise next
> to it

## The thirty-ninth message

> Instead of the current 2026 picture, let's bring back the opening dainty dress
> watch full screen for 2026.

## The fortieth message

> Can you extract the first image on this listing, at full resolution?
> https://www.chrono24.com/cartier/panthere--id49867425.htm

## The forty-first message

> Let's get the image from here:
> https://www.flickr.com/photos/srgblog/2373551769/in/photostream/lightbox/
> highest res, record the license, use it in place of the current swatch one.

## The forty-second message

> There's a PNG for the 1985 Cartier, please convert to WebP, delete the PNG,
> and use in place of the current 1985 Cartier

## The forty-third message

> Let's redo the fossil image, the tin should be in its original orientation,
> with the watch turned 90 degrees counterclockwise (crown up) underneath it.

## The forty-fourth message

> There's a new fossil tin the I like better, 1992-fossil-tin-2.png, please
> covert to webp, delete the png and replace the existing fossil tin

## The forty-fifth message

> Thanks fixed, the PNG should now be the tin.

## The forty-sixth message

> The handout should have pics from stem-private.

Asked which handout, the user chose "Photos in every handout": the handout
always shows the photos, and still hides the song lines.

## The forty-seventh message

> The handout should follow the same rules as the talk, including credits. For
> a pratcial reason, that the handout pages aren't animated, there's no need to
> display song titles or lyrics on it. Credits should be the same for both, and
> the Swatches photo should get a credit on both the talk and the handout.

## The forty-eighth message

> Please review the accuracy of the women's fasion images, dates & handout
> text. including both factual accuracy, and getting the emphasis and core
> themes correct. Don't guess or use general knowledge, look for references. If
> you're unsure about something, it's okay to admit it. Just say you don't
> know. Think step by step, explicitly consider and discuss alternatives. The
> dates are when things first became the hot new trend or mainstream, not when
> they were released. The images should represent trends at the peak and most
> recognizable to people who lived through and remember them, so may not
> correspond to the date.

## The forty-ninth message

> Would be great if you could give sources that could be added to the handout.
> There's already a source in there for one claim.

## The fiftieth message

> I need something more complete than "(Sotheby's, 2026)", like a name or link.
> Same for all others.

## The fifty-first message

> For 2002: https://www.pewresearch.org/chart/device-ownership-over-time/

## The fifty-second message

> I edited some handout text by hand. Please add the references to the
> handouts with whatever format you think best: asterisk/dagger/etc, numbered,
> or something else. Reference goes on the same click, under the existing text.
> Don't change existing text, except to insert the marker and append the
> reference.

## The fifty-third message

> If automated reads get blocked, you can use chrome with Claude integration.

## The fifty-fourth message

> For the handout, the PDF is canonical. But during development, I don't want
> to wait 30 sec to regeneragte it, then manually reload in acrobat to see
> changes. Can we make a web version, like the presentation mode for speaker
> notes? It wouldn't show the exact layout of the PDF, but is good enough
> during development.
>
> Can we automatically/easilly have it warn of any problems, e.g. if the text
> is too big and overflows, the problem we have earlier? e.g. on reload of the
> appropriate slide/click in "web handout view."

## Later messages, 2026-12-14

> On Swatch click, why is "1" after the comma, shouldn't it be before?

> Nah it doesn't matter, keep the number after the comma.

> When is the start of the Kors' bradshaw oversize boyfriend watch? Not when it
> was launched, but when it entered "hot thing" for mainstream women.

> For "peak fashion watch," you can think of each slide representing a range,
> the date is the start of the range. So "peak fashion watch" is something like
> 2012 to 2016.

> e.g. for Swatch, it launched in 1983, hit mainstream around 1985, and
> continued for a decade. Whave have 1985 on the screen because we're showing
> what changed in people's minds in 1985, but the best picture isn't of Swatches
> people bought in 1985, but the ones the audience is most likely to rememer
> when someone says Swatch. So the pic can be late 80s or early nineties or
> even mid nineties.

> For Guess (and maybe others in 90s):
> https://www.latimes.com/archives/la-xpm-1995-10-24-fi-60697-story.html

A pasted table, Evidence and Date: Guess already competing with Swatch, 1985;
Guess annual watch sales reach $18 million, 1985; Timex acquires the Guess watch
business, 1991; Fossil and Guess identified as leading trendy watches, 1995;
Guess annual watch sales reach $165 million, 1996.

> You said "- "Cartier retakes": Morgan Stanley says 2023 was the first time."
> But the handout doesn't have a date, and the slide says 2023, so how is this
> " cite a source that differs from your text:"?

> So where are we on what's either known wrong or not supported?

> For Swatch, this claims it was targeted at girls and young women.
> https://www.fratellowatches.com/buying-guide-the-best-swatch-watches-from-the-1980s/

> Also this https://www.csmonitor.com/1986/0425/hwatch.html?

> Does this support that they were marketed at and/or bought by women/girls?
> https://www.latimes.com/archives/la-xpm-1987-11-23-fi-15981-story.html

> I copied and pasted the content in ~/Downloads/latimes-watches.rtf

> Ok I updated the text with teenage girls and young women, please add the
> appropriate references.

> I changed "marketed" to "sold".

> I took out specifically. Please validate, commit. I'm not changing the swatch
> image. Anyhthing else left to do before turning both WIP commits into real
> commits and pushing?
