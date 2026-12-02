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
- One scroll piece: the pinned "From prototype to the floor" section. Everything else scrolls normally. (The gear-train divider was cut after review: decoration that said nothing.)
- Page order: hero, intro, Join us (prices first), the work, install day strip, closing Register band, footer.
- Hero: muted 10 s loop of the CNC router cutting Busy Board route channels (media/cnc-loop.mp4 + .webm, from IMG_1913.MOV in the Busy Board folder). Hidden under reduced motion; poster frame shows instead.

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

- Fonts: Nunito Sans (Avenir stand-in) for everything; Crimson Pro italic (Minion stand-in) only for "The hard part" notes.
- Logo: approved files only. In use: img/dawson-logo-reversed.png = DAWSON_School Logos_RGB_Final_RVSD.png from Brand Guidelines > Logos > Dawson School Logos_Full (trimmed, not altered). Never recolour or stretch; clear space = height of "SCHOOL"; min 0.375 in. Brand questions: marcomm@dawsonschool.org.

## Scroll pieces: rules

- Prototype to floor: about 0.9 screen of scroll per build; shop photo starts as a taped print, the finished exhibit rises behind it, the print docks bottom-left. Step buttons jump to each build. Reduced motion: no pin, each build shown finished. Phone: name, picture, notes inside one screen.

## Facts (from the 2026 article; keep wording accurate)

- Busy Board: Colorado "C" with a baltic-birch mountainscape, peg-and-channel routes, doors and latches; animals behind doors at the elevations where they live. Cardboard prototype to an 8x8-foot wall. Hard part: stacked 4x8 plywood sheets, each cut to a different shape.
- Bank Vault: wooden key across three pin knobs; LED pattern matched on capacitive-touch handprints; bilingual "You did it! / ¡Lo hiciste!" prize card. Hard part: key, pins and cams moving smoothly; acrylic guard against pinched fingers.
- Make It Go!: redesigned 3D-printed cars, magnetic tops, ball-bearing wheels, swappable weighted riders; Arduino timer with three-lane start and finish gates. Hard part: coffin locks between track sections; sensor run worked across three meters only after switching to Cat6.
- Gear Garden: 2x4-foot board with a grid of holes and CNC-cut, hand-painted spur gears. Hard part: one hole spacing that lets many gear sizes mesh.
- None of the four was installed during the week; all are now on WOW's floor.

## Sources

- Photo and video sources: see the MakerEd Jam project doc "reference/makered-jam-2026-photo-and-video-sources.md"
- Busy Board photos: Innovation and Technology Drive > I.C. Workshops > MakerEd Jam > MakerEd Jam 2026 > Busy Board
- Install day photos (August 4, 2026) came from a separate MakerEd Jam 2026 folder Chris shared from his laptop. Used: intro 8E1D6801; Make It Go! finished 9B884271; strip D07BFF82, 200684AF, 140C6E42, B70CEFDA, 483E20A6, 7700F1B1. Several shots in that set show museum visitors' children; those are deliberately not used.
- Shawn's footage: https://drive.google.com/drive/folders/1o3y-C43knL134rCdSGdJ8BXw8BtGxFI0

## Open items

- Gear Garden image (frame grab or phone photo); film on YouTube; Shawn's footage may replace the CNC hero loop
- Credit or permission: the Busy Board installed photo (img/busy-board-installed.jpg) matches an image from Jack Solomon's Unrulr post
- Media releases (last step): all 2026 participants signed waivers; the child in the article photos has a parent's release. Check any new photos against that.
- Enable GitHub Pages (Settings > Pages > Deploy from branch > main, root) after the first push
