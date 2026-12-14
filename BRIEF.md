# MakerEd Jam 2027 site: brief

The working brief for this repo. Full plan (with comments): https://claude.ai/artifact/RAQYzz3nagQocd4WZJhSNu

## What this is

A single page that gets experienced maker educators to register for MakerEd Jam 2027, ideally before early-bird closes on January 31, 2027.

- Event: July 12–16, 2027 (Monday to Friday), Dawson School Innovation Center, Lafayette, Colorado
- Audience: intermediate to advanced maker educators from K–12 schools, libraries and colleges, local and out of state
- Model: a real client brief each year. 2026 and 2027 client: WOW Children's Museum, Lafayette
- Hours: 8 a.m. to 4 p.m. each day
- Cost: $400 early-bird (on or before January 31, 2027); $475 regular (February 1 to June 11, 2027). Includes lunch each day plus materials and equipment in the makerspace
- Cancellation: 50% refund through May 31, 2027; no refunds after
- Contact: Chris Supiro, Makerspace Director, csupiro@dawsonschool.org
- Official "What" (registration page): "Dawson MakerEd Jam is a week of client-connected making for experienced maker educators. You'll take on a real project for a community partner: learning their needs, working in a team to design and prototype within their constraints, and building toward a finished piece that people in our community will actually use. Facilitators work alongside every team as design and production partners, so you'll learn new tools and workflows from experts while sharing the skills you already bring."
- Registration: https://host.nxt.blackbaud.com/registration-form/?formId=772fc076-c6b4-4987-a505-0e14e0716675&envId=p-LwzJvxHwJEGz7UIIAmVtjQ&zone=usa
- Owner: Chris Supiro, Makerspace Director

## Decisions

- Static HTML, CSS and JS, no build step. GitHub Pages serves the main branch root.
- Fresh 2027 look, inside Dawson brand standards.
- The work carries the page: Shawn Hymel's film and the event photos. Lean text, no day-by-day timeline, no facilitator bios, no long FAQ.
- One scroll piece: the pinned "What we built in 2026" section (retitled December 9 from "From prototype to the floor" so it reads as last year's projects), four builds (Busy Board, Bank Vault, Make It Go!, Gear Garden). Everything else scrolls normally. (The gear-train divider was cut after review: decoration that said nothing. The install-day photo strip was cut in December: the builds section already shows that story.)
- Page order: hero, intro, Join us (prices first), What to expect, the work, closing Register band, footer. (Chris, December 9: What to expect matters more than last year's work, so it sits above it; the work stays at the bottom for anyone who wants to dig in, just before the closing early-bird reminder.)
- What to expect (added December 9, adapted from the 2026 site's section of the same name): three photo cards (a real client brief, teams built around ideas, build-test-repeat with facilitators as design and production partners) plus a short "In Dawson's makerspace" equipment list copied from the 2026 site. The 2026 "Individual exploration" card was dropped: it doesn't fit the client model. Card copy describes how the 2026 week ran; Chris confirmed on December 9 that it fits 2027. Chris trimmed it on December 9 (no 2026 constraint list; teams card shortened to one sentence).
- Hero (December 14): muted 13.7 s loop of a team planning around a workshop table (media/planning-loop.mp4 + .webm + poster), from Shawn's "b-roll - dawson - planning meeting 9.MOV" (General folder), 82.4–92.3 s: the stretch just before someone lifts a water bottle, which pulled focus. The handheld shot is locked to a still frame (background-feature tracking, 8% crop) so it sits like a tripod shot, played at 0.6× speed with frame interpolation, desaturated, crossfade at the loop point. Shown at 35% opacity over Royal Blue so it reads as texture, not something to watch (Chris, December 14: the planning shot looked too much like a video at 60%). Hidden under reduced motion; poster frame shows instead. Chris picked it over the earlier CNC router loop ("still busy") and three other people-and-collaboration options (painting gears, testing the Gear Garden board, two educators working a Busy Board plywood sheet).

## Brand (Dawson Brand Manual Quick Reference Guide, 2023)

| Token | Hex | Use |
| --- | --- | --- |
| Dawson Blue (PMS 286) | #0033A0 | closing Register band, figures, links |
| Royal Blue (PMS 281) | #00205B | hero overlay, work section, footer |
| Carolina Blue (PMS 542) | #7BB0D4 | "finished" labels, focus rings |
| White | #FFFFFF | page ground |
| Alabaster (PMS 7527) | #EDEAE0 | Join us band, tape labels |
| Light Sea Green (PMS 326) | #22ACA3 | not used yet |
| Atomic Orange (PMS 157) | #FF9966 | Register buttons, early-bird price card, progress bars; always behind navy text, never as text on white |

- Fonts: Nunito Sans (Avenir stand-in) for everything. (Crimson Pro italic was used for "The hard part" notes; both were dropped in December.)
- Logo: approved files only. In use: img/dawson-logo-reversed.png = DAWSON_School Logos_RGB_Final_RVSD.png from Brand Guidelines > Logos > Dawson School Logos_Full (trimmed, not altered). Never recolour or stretch; clear space = height of "SCHOOL"; min 0.375 in. Brand questions: marcomm@dawsonschool.org.

## Scroll pieces: rules

- What we built in 2026: 1.7 screens of scroll per build. Two to three in-process photos land one at a time as taped prints, then the finished exhibit wipes up behind them and the prints dock as a small fan bottom-left. The stage fills the screen height (no letterboxing). Laptop: a numbered list of the build's stages sits at the foot of the text column and tracks the scroll; phone and tablet rely on the tape labels on the prints (the stage chip next to the name was removed December 14: it repeated the tape label). Step buttons jump straight to each finished build rather than racing every photo past. Each build shows its name and one or two sentences, no "hard part" note. Motion (December 14, after Chris found the timed version "too coarse"): scroll-scrubbed, so the photos move only as far as you scroll and stop when you stop; the shown position follows the real one on a critically damped spring (settles in about 0.4 s), so a mouse-wheel click glides instead of lurching. Each build's timeline: hold on the first print, the other prints rise 40% of the stage height while fading in (ease-out sine) by 48%, then 52–92% the prints dock while the finished photo wipes up (ease-in-out sine, the same curve for both), then a short hold. Between builds (December 14, after Chris found the jump from one build's last photo to the next build's first "quick", and then preferred the builds staying on one grid over a sliding version): a scroll-tied hand-off of 0.7 screens on the same grid. The finished build's photos and words fade out (first 60%), the next build's words fade in (last 60%) and its first photo rises in like the others (from 35%). The outgoing build sits on top with a clear stage, so the grid never changes. The pin's height is set by the script from these lengths. At a brisk wheel pace nothing moves much faster than the page itself. Print sizes are set once per resize; each frame changes only transform and opacity on the build in view. Reduced motion: no pin, each build shown finished with its prints docked. Phone: name, picture, notes inside one screen.

## Link preview and icon (December 9)

- Share image img/share.jpg (1200×630): reversed Dawson logo, "MakerEd Jam 2027", one line, dates and place on Royal Blue, beside the gear-painting still; orange rule along the bottom. No prices on it, so it doesn't go stale after early-bird. Open Graph and Twitter tags use absolute URLs on the github.io address; update them if the site moves to a custom domain.
- Tab icon favicon.svg (+ favicon-32.png, apple-touch-icon.png): a white 12-tooth gear traced from the Gear Garden cut file on Dawson Blue. There's no academic icon mark in the brand files (only athletics); if marcomm has one, swap it in.

## Facts (from the 2026 article; keep wording accurate. The hard parts are kept here for reference, not shown on the page)

- Busy Board: Colorado "C" with a baltic-birch mountainscape, peg-and-channel routes, doors and latches; animals behind doors at the elevations where they live. Cardboard prototype to an 8x8-foot wall. Hard part: stacked 4x8 plywood sheets, each cut to a different shape.
- Bank Vault: wooden key across three pin knobs; LED pattern matched on capacitive-touch handprints; bilingual "You did it! / ¡Lo hiciste!" prize card. Hard part: key, pins and cams moving smoothly; acrylic guard against pinched fingers.
- Make It Go!: redesigned 3D-printed cars, magnetic tops, ball-bearing wheels, swappable weighted riders; Arduino timer with three-lane start and finish gates. Hard part: coffin locks between track sections; sensor run worked across three meters only after switching to Cat6.
- Gear Garden: 2x4-foot board with a grid of holes and CNC-cut, hand-painted spur gears. Hard part: one hole spacing that lets many gear sizes mesh.
- None of the four was installed during the week; all are now on WOW's floor.

## Sources

- Photo and video sources: see the MakerEd Jam project doc "reference/makered-jam-2026-photo-and-video-sources.md"
- Busy Board photos: Innovation and Technology Drive > I.C. Workshops > MakerEd Jam > MakerEd Jam 2026 > Busy Board
- Install day photos (August 4, 2026) came from a separate MakerEd Jam 2026 folder Chris shared from his laptop. Used: intro 8E1D6801. (Make It Go! finished was 9B884271 until December 14, when Chris asked for a better final shot; it is now a frame of "make it go - installing 3.MOV" at 4.1 s from the vido Make It Go folder: a green car racing down one lane, the track curving away across the museum floor, img/make-it-go-track.jpg. The install-day strip that used six more was removed in December.) Several shots in that set show museum visitors' children; those are deliberately not used.
- Shawn's footage: https://drive.google.com/drive/folders/1o3y-C43knL134rCdSGdJ8BXw8BtGxFI0
- In-process prints (img/process/, December 2026): Busy Board scale model IMG_1923 and routes-and-doors IMG_1941 (Busy Board folder); Make It Go! new car from IMG_3836.MOV (Shawn's footage > archive) and start-gate wiring from "make it go - installing 1.MOV"; Gear Garden cut file rendered from "full gear project components.dxf" (MakerEd Jam 2026 > Gear Garden).
- Gear Garden stills (December 9) are frames from Shawn's b-roll, which Chris downloaded to his laptop (Downloads > Gear Garden-20261209T173803Z-1-001 > Gear Garden): first prototype = "prototyping 1.MOV" at 7.0 s; testing the spacing = "making 1.MOV" at 8.0 s; painting = "making 4.MOV" at 12.5 s; finished gears = "making 5.MOV" at 8.5 s. Card photo of the team with Josie = "talking to josie 3.MOV" at 8.7 s. Contact sheets and full frames are in that folder's _website-stills subfolder. (The earlier cut-file print and drawn illustration were removed.)
- Bank Vault stills (December 9) are frames from Shawn's b-roll, which Chris downloaded to his laptop (Downloads > Bank Vault-20261209T182858Z-1-001 > Bank Vault): prototyping the lights = "making 1.MOV" at 5.6 s; testing the key = "making 2.MOV" at 10.0 s; printing the handprints = "printing 2.MOV" at 14.0 s; finished and working (the after image) = "making 8.MOV" at 21.9 s. The museum photo of the vault was dropped because it crops badly in the near-square stage; the last stage now reads "Finished and working". Contact sheets and frames are in that folder's _website-stills subfolder. The folder also has four clips of the museum's original vault exhibit, unused so far.
- More of Shawn's footage (December 14), downloaded by Chris to his laptop (Downloads > vido): Busy Board, Bank Vault, Make It Go! and General folders (planning meetings, woodworking, 3D printing). Low-res proxies and the hero cuts are in vido > _proxies and _hero-cuts. Skip the "girl playing" clips and the museum install clips (visitors' children).

## Open items

- December 9: Chris sent this version to a colleague for feedback. Busy Board photo credit and the What to expect copy are closed (Chris, December 9).

- Gear Garden: no photo of it installed at the WOW yet; the build ends on the painted gears ("Ready for the WOW"). Swap in a floor photo if one turns up. Film on YouTube.
- Media releases (last step): all 2026 participants signed waivers; the child in the article photos has a parent's release. Check any new photos against that.
- Live at https://csuter931.github.io/makered-jam-2027/ (GitHub Pages, main branch root). "Draft preview" label removed December 9.
