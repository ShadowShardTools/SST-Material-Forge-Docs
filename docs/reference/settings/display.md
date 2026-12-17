---
title: Display
description: The Display page's settings — HDR output, Peak brightness and Standard white — how they show the 3D View on an HDR display, and how to set them for yours.
sidebar_position: 5
---

How the 3D View shows its picture on this machine's display. Renders, captures and exports are never changed by it: they are the same on every display.

![The Settings window on its Display page: HDR output, Peak brightness and Standard white, with the notes on what the display shows](/img/guide/settings/display.png)

All three settings apply at once, in every 3D View. **Reset page…** at the top puts all three back to their defaults (see [Putting settings back](index.md#reset)).

| Setting | Default | Section |
| --- | --- | --- |
| [HDR output](#hdr-output) | On | HDR |
| [Peak brightness](#peak-brightness) | 1000 nits | HDR |
| [Standard white](#standard-white) | 200 nits | HDR |

## HDR {#hdr}

On an HDR display, the 3D View can show highlights brighter than the white of ordinary windows — a sun's glint, a lamp, a hot metal — up to the display's peak. Only the **Luma preserving** tone mapper, and **None**, reach past white; the other tone mappers look as they do on any display (see [Color](../../concepts/color.md)).

The browser engine the editor runs on cannot tell how bright the display is, which is why **Peak brightness** and **Standard white** are asked for: how far above standard white the highlights may reach is the one divided by the other, and the page says what that gives — 1000 nits over 200 nits lets highlights reach 5.0× standard white.

### HDR output {#hdr-output}

Shows the 3D View's picture in HDR where the display, the system and the browser can.

- **Control:** checkbox. **Default:** on.
- **Applies:** at once, in every 3D View, and follows a window moved to another display, or HDR turned on or off in the system.

Under it, the page says whether the display the Settings window is on shows HDR now, and follows it as that changes. If it says the display shows the standard range only, turn HDR on in the system's display settings first. On a display that shows the standard range, this setting changes nothing.

**When to change it:** turn it off to see the picture as it will look on an ordinary display while you grade a scene's lighting on an HDR one.

### Peak brightness {#peak-brightness}

How bright the display's brightest highlights can be: its HDR rating (HDR400, HDR1000…).

- **Choices:** **400 nits**, **600 nits**, **800 nits**, **1000 nits**, **1400 nits**, **1600 nits**, **2000 nits** or **4000 nits**.
- **Default:** 1000 nits.
- Greyed out while **HDR output** is off.

**When to change it:** set it to your display's rating, found in its specifications or on its box. Set too high, the brightest highlights clip on the display; too low, they look dimmer than they could.

### Standard white {#standard-white}

How bright the display shows white in ordinary windows: the system's SDR content brightness setting.

- **Choices:** **80 nits**, **100 nits**, **120 nits**, **160 nits**, **200 nits**, **240 nits**, **280 nits**, **320 nits**, **400 nits** or **480 nits**.
- **Default:** 200 nits.
- Greyed out while **HDR output** is off.

**When to change it:** match it to the system's SDR content brightness, so the 3D View's whites sit with the rest of the screen. A brighter standard white leaves less room above it for highlights.

A value of either setting written by a settings file or an earlier version that is none of these is kept, and listed among them; values are held between 200 and 10000 nits for the peak and 80 and 480 nits for white.
