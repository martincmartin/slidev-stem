# Create an SVG of the opening watch

Let's create an SVG of the watch in the cover screen / section slide of the talk.  This will be non-interactive 2D from straight on, no 20 degree or any other angle, it will be zero degrees.  Let's think through the best way to do this, that will also be updatable if we change the 3D model.

For example, any object that's not shown, such as the 60x chonker gear, simply doesn't make it into the SVG.  That's easy.  The minute and hour wheels are in this category.

Most objects, like the gears, hands and chapter rings, are facing the camera, so we can drop their sides and backs.  We need to draw outlines & fill, and the gears have paper color fill.  The easiest might be to draw from the back to the front, so e.g. we draw the full fourth gear, then draw the thrid gear over it.  Unless you can think of a better way?

I think everything is a rigid object except the hairspring.  I think the mainspring is unwound in that picture and stays unwound the whole time, so it doesn't change shape, orientation or location.  Both the hairspring and mainspring are curved lines, the crown becomes a rectangle, the strap is around 3 rectangles for the top plus another 3 for the bottom, etc.  Arbors become circles.  The case becomes a brown annulus, etc.

For animation, the balance assembly, escapement and escape wheel, except for the escape wheel's pinion, repeat every two seconds.  So that can be a 2 second loop that repeats.  Everything except the hairspring is either static or a rigid object that rotates about a pivot point.  Outside that 2 second loop, the escape wheel pinion, fourth wheel, second hand, and third wheel visibly rotate, everything else can teleport once a second.  But if we figure out how to rotate the fourth wheel etc while the escape wheel rotates, maybe it's easy to have all the other gears including the barrel rotate the same way rather than teleport.

We can cut corners for anything that's tricky.  The draw (backwards movement) isn't very visible, so we could cut that out.  Similary, we don't need solvers, we can use keyframes for everything, if e.g. the stones intersect the escape wheel teeth in between keyframes while moving, that's fine.  As long as they look good while locked (not moving), nobody is going to notice small imperfections that are only on screen for a few milliseconds while moving.

Ideally the SVG only uses keyframes and doesn't need any code, unless that bloats the size of the SVG, the memory it uses in the browser, etc.  Would be great if it worked when Javascript was turned off.