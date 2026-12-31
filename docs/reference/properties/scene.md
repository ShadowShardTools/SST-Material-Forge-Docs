---
title: Scene
description: A scene in Properties — its name, and how the 3D Views draw it — Map limit, Stream maps, Compress maps, Shadow atlas, Cookie atlas, Reflection probe atlas and Occlusion culling — with their defaults, their choices, what they cost and when to change them.
sidebar_position: 9
---

A scene's own settings say how the 3D Views draw it: how large they show its materials' maps and how they hold them, how much its lights' and probes' pictures may take, and whether what is hidden is left out. Click a scene under **Scenes** in the Explorer — or its **Cameras**, **Environments**, **Objects** or **Lights** heading, or a folder under one — and Properties shows them, under the scene's name. What is in the scene has pages of its own: its [cameras](./camera.md), [environments](./environment.md), [models](./model.md), [lights](./light.md), [light probes](./light-probes.md) and [reflection probes](./reflection-probes.md).

![Properties showing a scene: its name, then the Maps section with Map limit, Stream maps and Compress maps, the Lighting section with the three atlases, and Performance](/img/guide/properties/scene.png)

**Name** is the scene's name, as the Explorer and the scene list at the foot of a 3D View show it.

The settings are the scene's, saved in the project: each scene has its own, two 3D Views showing two scenes each follow their own, and a project opened on another machine is drawn the same way. **Duplicate** copies them with the scene, and **Reset** puts them back with the rest of it. A setting changed from its default shows a reset arrow beside its name, and every change is a step of undo. They apply at once, in every 3D View showing the scene and in **Render Image** of its cameras; a view that shows no scene is drawn as a new scene is. None of them changes a material, an export or a bake.

What each 3D View draws over its picture is not here: each has its own gizmos, set from the **Gizmos** button on its bar (see [Gizmos](../../concepts/scenes/shading-and-gizmos.md#gizmos)), and how each shades the scene is set on its own bar too.

| Setting | Default | Section |
| --- | --- | --- |
| [Map limit](#map-limit) | Auto | Maps |
| [Stream maps](#stream-maps) | On | Maps |
| [Compress maps](#compress-maps) | On, where the graphics card can | Maps |
| [Shadow atlas](#shadow-atlas) | 4096 × 2048 | Lighting |
| [Cookie atlas](#cookie-atlas) | Up to 2048 × 2048 | Lighting |
| [Reflection probe atlas](#reflection-probe-atlas) | No limit | Lighting |
| [Occlusion culling](#occlusion-culling) | On | Performance |

## Maps {#maps}

How large the 3D Views show the maps of the scene's materials, and how they hold them on the graphics card.

| Setting | What it does | Default |
| --- | --- | --- |
| Map limit | The largest size the 3D Views of this scene show a material's maps at; larger maps are averaged down for the view alone. See [Map limit](#map-limit). | Auto |
| Stream maps | Shows each material's maps at the size the picture needs, smaller far away and larger up close. See [Stream maps](#stream-maps). | On |
| Compress maps | Holds a material's maps block-compressed once it has not changed for a moment. See [Compress maps](#compress-maps). | On |

### Map limit {#map-limit}

The largest size the 3D Views showing this scene show a material's maps at. Larger maps are averaged down to it for the 3D View alone: a material keeps its own resolution, and its exports, bakes and saved maps use it, whatever this says.

- **Choices:** **Auto**, **2048 × 2048**, **4096 × 4096** or **8192 × 8192**.
- **Default:** Auto. The list says what Auto gives on this machine, as "Auto (4096 × 4096 on this GPU)". Auto is worked out on the machine the project is open on, so one project gives 8192 × 8192 on a large card and 2048 × 2048 on a laptop.
- **Applies:** at once, in every 3D View showing the scene.

**What Auto gives:** 8192 × 8192 on GPUs likely to have 12 GB of memory or more, 4096 × 4096 on 6 GB or more, and 2048 × 2048 otherwise — and on a GPU nothing is known of, or a software renderer. A size chosen here is kept within the largest texture the graphics card makes. As for [GPU memory for node outputs](../settings/editor.md#gpu-memory-for-node-outputs), the amount is estimated, as the browser engine never tells the editor how much memory a card has.

**What it costs:** the 3D View keeps a copy of every map it shows. A copy at 4096 holds four times the memory of one at 2048, and one at 8192 sixteen times; with [Compress maps](#compress-maps) on, a copy at rest takes an eighth of that, and the room it frees goes to the next material waiting for its full size. Copies above 2048 share one amount of GPU memory across every 3D View, whichever scene each shows — a third of what the card is likely to have, a quarter on integrated graphics; a GPU nothing is known of gets none, so its copies stay at 2048. That amount is the machine's, whatever a scene's limit says: a project made on a large card with a limit of 8192 × 8192 opens on a small one with its maps as large as fit there. A material whose copies do not fit is shown at the largest size that does, or 2048, until room frees; the first time that happens in a session a notice says "Some 3D View maps are shown at …". The amount also shrinks as the rest of what the editor holds on the graphics card grows: as node outputs, images or bakes fill the card, the largest copies step down by themselves — 8192 to 4096 to 2048 — rather than run it out, and step back up once room returns.

**When to change it:**

- **2048 × 2048** on integrated graphics or a card with little memory, or when a scene of many large materials is slow to draw.
- **8192 × 8192** on a large card when you need to judge 8k detail up close in the 3D View. To look at one node's image at full size instead, the Node View has a **Resolution** of its own, up to 8192 × 8192 (see [Node View](../panels/node-view/index.md)).
- Auto suits most machines, and is the choice for a project opened on more than one.

See [Resolution and GPU memory](../../concepts/resolution-and-gpu-memory.md).

### Stream maps {#stream-maps}

Each material's maps are shown at the size the picture needs, not at the material's own: about one texel a pixel, by how near each surface is, how large it shows, and how often its material repeats over it. A wall across the room is shown at 512 × 512 while the one beside the camera is at 2048 × 2048, and a material nothing in the picture shows is held at 128 × 128 (64 × 64 when the graphics card is short of memory). Sizes never go past the material's own Resolution or the [Map limit](#map-limit). Twice a second the 3D View also checks what its pixels actually read: a surface seen edge on, or mostly hidden behind another, is held at the smaller size its pixels read rather than the size its distance suggests. **Render Image** does not use this check, so its pictures are the same whenever they are taken.

- **Control:** checkbox. **Default:** on.
- **Applies:** at once, in every 3D View showing the scene. Materials are evaluated by what the cameras face while any scene of the project has it on; a 3D View showing a scene with it off holds everything it shows whole.

**How sizes change:** a surface that comes nearer is sharpened at once, the largest on screen first. One still in view that goes further away keeps its size while there is room for it; one out of view steps down a size every five seconds towards the smallest, so turning back soon finds it as it was. Saved maps keep smaller copies of themselves too, from a quarter of the material's size down to 64 × 64, so a material shown far away reads only those, never its full maps. Materials shown from their saved maps are read in turn, a few at a time and the largest on screen first, so flying through a scene of many materials keeps the editor responsive rather than reading them all at once.

**Within the graphics card's memory:** every map the 3D Views hold, whichever scene each shows, counts against the share of the graphics card's memory they are given. When they would pass it, sizes are let go one step at a time — first those kept larger than their surfaces now need, then surfaces out of view, the longest unseen first (down to 64 × 64), then the largest on screen — until everything fits. A surface on screen shown smaller than it needs is said once, in a notice; it sharpens again as soon as there is room. A height map is never made smaller: it moves the surface, and both views must put it in the same place. A material edited in tiles at 8192 is shown at its full size, as before. **Render Image** waits until every material it shows is at a size above what its pixels need before it takes its picture.

**Materials nobody has open:** once a material has been evaluated and you are not editing it — its graph is not open in a Graph panel, the Node View or Properties — it is shown from its saved maps at the size the 3D Views need, and what evaluating it held on the graphics card is let go. Walking up to it sharpens it from those maps; nothing is evaluated again until you open it or change something it uses. With [Save evaluated materials in projects](../settings/editor.md#save-evaluated-materials-in-projects) off, its maps are kept in memory for this, never in the project.

**Materials no camera faces:** a material in the scene that no 3D View's camera faces — a little wider than the picture, so one just off its edge counts — and that has no saved maps at its current settings is not evaluated until a camera turns to it. In a Ray Traced view every material counts as faced, as its rays reach them all. Those it faces are evaluated nearest first, two at a time, so the surfaces filling the picture come in first. **Render Image** evaluates and waits for the materials its own camera faces; while light or reflection probes bake, every material is held at the size their captures need — twice the largest reflection probe's **Resolution**, or 256 × 256 for light probes — never more than its own, so a bake is the same wherever the 3D View's camera stands and a scene of many materials bakes within the graphics card's memory. A bake waits for every material to come in at that size before it captures anything.

**Ray Traced:** the Ray Traced view sizes maps by what its camera sees as well, surfaces hidden behind others included, and holds every material out of its view at 256 × 256, as reflections and bounced light still read it. Small materials share the ray tracer's memory, so a scene of many materials fits where it would not have before. Materials up to 2048 take as much of the memory the 3D Views share as is free, and never less than 512 MB: a larger GPU memory budget shows more of them as sharp as their maps. Where they do not all fit, the largest few are shown at half their size and the rest stay sharp; in a scene far past what fits, every one is shown a little smaller, and all are sharp again once memory frees. While the picture is still, no size steps down, as that would start the picture again.

**Ray Traced, far away:** the ray tracer keeps smaller levels of every material's maps up to 4096 × 4096 too, made as the 3D View's are (colors averaged as light, Roughness raised for the bumps averaged away), and each ray reads the level that fits how wide a patch of the surface it covers: a camera ray by its pixel, a bounced one the wider the rougher the surface it bounced from. Finely detailed surfaces far away settle with less noise in fewer samples. The levels take a third more of the ray tracer's memory; maps of 8192 × 8192 keep their full size only, as their levels would pass what one texture may take.

**Made smaller as they look:** a map shown smaller — and every smaller level the 3D View keeps of it for surfaces further off — is averaged as it would look, not only as its numbers average. Colors are averaged as light, so fine detail keeps its brightness rather than turning darker (black and white pixels make a light gray, not a middle one). A normal map's directions are averaged, and the bumps they no longer show make Roughness rise instead, so a bumpy surface far away stays as rough as it looked rather than turning smooth and shiny (OpenPBR materials in the Raster view keep their Roughness as it is: their normals are kept as two values, which say nothing of the bumps averaged away). A material with **Alpha Clip** keeps the share of the surface its threshold kept at full size, so leaves, wires and fences do not thin out or vanish in the distance; the edge of what is kept is dithered. Streamed or not, colors in the Ray Traced and Raster pictures are as bright as with every map whole.

**What it costs:** a surface may look soft for a moment as you fly towards it. The **Map size** channel of the 3D View's **Debug** shading shows the size each part needs (see [Shading](../panels/3d-view/shading.md)).

**When to change it:** turn it off to see every map at its material's size whatever the distance, or to compare; leave it on for scenes of many materials, which otherwise hold every map whole on the graphics card.

### Compress maps {#compress-maps}

The 3D View — Raster and Ray Traced alike — holds its copies of a material's maps block-compressed once the material has rested: a byte a texel where a copy as made takes eight, so the same graphics card keeps about eight times as many maps at full size. A copy of 2048 × 2048 with its smaller levels takes about 5 MB compressed and 43 MB as made; a material of base color, normal and the packed occlusion, roughness and metallic takes 16 MB in place of 128 MB.

- **Control:** checkbox. **Default:** on.
- **Applies:** at once, in every 3D View showing the scene. Turned off, every map is shown as made again in the same moment.
- **Needs:** a graphics card with block-compressed textures (BC formats), which desktop cards have. Where it has none — a software renderer, some integrated and mobile chips — the row cannot be changed, a line under it says so, and the 3D View holds its maps as made, as with the setting off.

**Never while you edit:** a material that changes is shown from its maps as made, at once, and nothing waits for the compressor. Once it has not changed for a second and a half its maps are compressed in the background, a little at a time between frames, and the 3D View switches to them when they are whole; change it again meanwhile and the work is dropped. Compressing costs the graphics card time, not you: about a third of a second to two seconds of its work for a color map at 2048 × 2048, by how busy the map is, four times that at 4096 × 4096 and a quarter at 1024 × 1024; a normal map takes next to nothing. Spread between frames that is a few seconds a material.

**What is compressed, and how:** each map takes the format that keeps what it holds.

| Map | Held as | Why |
| --- | --- | --- |
| Base Color | BC7 | Every bit goes to the color. |
| Normal | BC5 | Its two sideways parts are kept apart, each as finely as the format allows, and the third is worked out from them where the map is read, which is exact for a normal of length 1. |
| Ambient Occlusion, Roughness, Metallic and Opacity (packed together) | BC7 | Four values in one map. |
| Other OpenPBR colors and values, in the Ray Traced view | BC7 | As above. |
| Emission and its luminance | BC7 | Only while every value is between 0 and 1. |
| Height | not compressed | It moves the surface; a height kept less finely would step. |

A map with a value below 0 or above 1 — an emission brighter than 1, a base color used as light — is not compressed at all, nor is a normal map with normals pointing into the surface, or one that is noise from texel to texel (more than an eighth of its texels turning over 50° from their neighbor): no format here keeps them well enough, so they stay as made and nothing is clipped. The same holds, in the Raster view, for the packed maps of a material in OpenPBR mode, and in both views for the full-size maps of a material edited in tiles above 2048 × 2048.

**In the Ray Traced view:** the ray tracer packs every material's maps into layers of its own, and those are compressed by the same rules — colors and values BC7, a normal BC5, with a single value packed beside a normal kept apart in BC7 — at each material's own size, whatever room the uncompressed layers had. Tangent maps stay uncompressed, as a direction lying in the surface is not kept by two parts, and so do maps of 8192 × 8192. A picture that is gathering samples is never disturbed: its materials are compressed in the background while it goes on, and the compressed maps are read from the next picture on — the next time the camera moves or anything in the scene changes — so the picture never starts again, or changes part way, because of it. Compressed layers take no room among the uncompressed ones, so a scene of many materials keeps them all at their full size where before the ray tracer had to show some smaller: what held twelve layers of 2048 × 2048 holds ninety-six.

**What it costs in the picture:** compressed maps are not exact, and a sample of a ray traced picture takes no longer from them. On an ordinary material — bricks, a polished metal with a bumpy normal map — the picture differs from the uncompressed one by about a quarter of one step of 255 on average, and a base color of pure grain, the hardest kind, by about one step; single pixels on hard edges can differ more, as in any game engine. To judge a material's finest detail, turn the setting off, or look at the node in the Node View.

**Never compressed:** the Node View, node thumbnails, exports, bakes, the maps saved in a project, and every rendered image — **Render Image**, and the command line's `render`, `thumbnails` and `contact-sheet` — always read the maps as made, whatever this says. A final picture never loses quality to it.

**When to change it:** turn it off to compare, or when you need the 3D View to show a map exactly. Leave it on otherwise: it is what lets a scene of many materials stay sharp.

## Lighting {#lighting}

How much the pictures the scene's lights and reflection probes are drawn from may take on the graphics card.

| Setting | What it does | Default |
| --- | --- | --- |
| Shadow atlas | How large the one texture every shadow map of a Raster view shares is. See [Shadow atlas](#shadow-atlas). | 4096 × 2048 |
| Cookie atlas | The most the one texture all the lights' cookies share may grow to. See [Cookie atlas](#cookie-atlas). | Up to 2048 × 2048 |
| Reflection probe atlas | The most GPU memory the reflection probes' pictures may take in each 3D View. See [Reflection probe atlas](#reflection-probe-atlas). | No limit |

### Shadow atlas {#shadow-atlas}

The one texture every shadow map of a Raster view is a part of. A larger atlas gives each light a larger map, so its shadows are sharper; the Ray Traced view uses none.

- **Choices:** eleven sizes, each square from 256 to 8192 a side and the one twice as wide between every two: **256 × 256 (320 KB)**, **512 × 256 (640 KB)**, **512 × 512 (1.3 MB)**, **1024 × 512 (2.5 MB)**, **1024 × 1024 (5.0 MB)**, **2048 × 1024 (10 MB)**, **2048 × 2048 (20 MB)**, **4096 × 2048 (40 MB)**, **4096 × 4096 (80 MB)**, **8192 × 4096 (160 MB)** or **8192 × 8192 (320 MB)**.
- **Default:** 4096 × 2048.
- **Applies:** at once, in every 3D View showing the scene. It is saved with the scene: another machine draws the same lights in the same atlas.

**How it is shared:** a light whose **Resolution** is **Auto** takes a larger part of a larger atlas by itself, the most important light the largest. One set to a size gets that size where there is room; where the lights together ask for more than fits, all of them are made smaller, down to 256 × 256, before any is left without a shadow. A sun's four cascades, and a point light's six faces, share their light's part: at 8192 × 8192 a sun alone has cascades of 4096 × 4096, at 4096 × 2048 of 1024 × 1024, and at 256 × 256 of 128 × 128.

**In a small atlas:** up to eight lights cast shadows at once, and every one of them keeps its shadow at every size. Below 1024 × 1024 there is no room for eight parts of 256 × 256, so the smallest part is smaller: 128 × 128 at 1024 × 512 and 512 × 512, and 64 × 64 at 512 × 256 and 256 × 256, where each face of a point light's shadow is 32 × 32. A light's **Resolution** larger than the atlas is as much of the atlas as there is. Shadows from so few texels are coarse: their edges are soft and blocky, fine things — a railing, a wire — cast none, and a shadow stands a little off what casts it, as each texel covers more of the scene.

**What it costs:** the GPU memory each choice names, in each 3D View whose Raster view draws shadows, and nearly half as much again in a scene with glass or see-through materials, whose colored shadows are kept at half the size. A sun's shadows are drawn again as the camera moves, so a large atlas also makes a large scene slower to move about in.

**When to change it:** raise it when the edges of a sun's shadows look coarse near the camera, or many lamps cast shadows at once. If a single light's shadow is too coarse, set that light's **Resolution** first (see [Shadows](./light.md#shadows)). Lower it — to 1024 × 1024 or less — for a scene whose shadows need not be sharp: a material shown on one model under one light, a scene seen from far off, or work on a card with little memory, where the smallest atlas takes 320 KB against the 40 MB a scene starts with.

### Cookie atlas {#cookie-atlas}

The one texture all the lights' cookies are a part of, in the Raster and Ray Traced views and in fog. The choice is the most room the cookies may take in it. The lights' tables — their IES profiles, and the one area lights are shaded by — lie beside the cookies in the same texture, in a square of 512 × 512 that is always there and is not counted in the room. The texture is only as large as the tables and the cookies of the lights shown need: a scene without cookies takes 2.7 MB whatever this says.

- **Choices:** the same eleven sizes as the shadow atlas, as room for the cookies, each with the GPU memory the whole texture takes once that room is full: **Up to 256 × 256 (5.3 MB)**, **Up to 512 × 256 (5.3 MB)**, **Up to 512 × 512 (5.3 MB)**, **Up to 1024 × 512 (11 MB)**, **Up to 1024 × 1024 (21 MB)**, **Up to 2048 × 1024 (43 MB)**, **Up to 2048 × 2048 (85 MB)**, **Up to 4096 × 2048 (171 MB)**, **Up to 4096 × 4096 (341 MB)**, **Up to 8192 × 4096 (683 MB)** or **Up to 8192 × 8192 (683 MB)**.
- **Default:** Up to 2048 × 2048.
- **Applies:** at once, in every 3D View showing the scene. It is saved with the scene.

**How large each cookie is:** as large as its image, up to 2048 × 2048, or less where the image's own **Max Size** says so (see [Imported file](./file.md#texture)). Lights that use the same image share one copy. Where all of them do not fit the room, the largest are halved until they do, so small cookies keep their size longest. A cookie is never larger than the room's shorter side. At 2048 × 2048 there is room for one cookie of 2048 × 2048, or four of 1024 × 1024, or sixteen of 512 × 512; the size twice as wide holds twice as many. No light is left without its cookie: the smallest any is held at is 16 × 16, and a room of 256 × 256 holds 256 of those.

**Why some choices take the same memory:** the texture is as wide as it is high, or twice as wide, and never smaller than the tables with one more square of their size beside them. The three smallest rooms all fit in that one square, so each makes a texture of 1024 × 512 at most; they differ in how large, and how many, the cookies in it may be. The largest room, 8192 × 8192, is as large as a texture may be: the tables take a corner of it.

**What it costs:** the GPU memory each choice names, in each 3D View, once the cookies fill their room; less while they do not. Smaller copies of each cookie are part of it: a cookie seen from far off is read from those, so its detail does not shimmer.

**When to change it:** raise it when a window frame or a leaf pattern thrown across a wall looks soft up close and its image is larger than it is shown, or when many lights each have a large cookie of their own. Lower it for a scene with one or two small cookies — a gobo on a single spot — or to be sure a scene never takes more than a few megabytes for them: at 512 × 512 or less the texture is 5.3 MB at most. On a card with little memory, setting a smaller **Max Size** on the images does as much for one cookie.

### Reflection probe atlas {#reflection-probe-atlas}

The most GPU memory the pictures of a scene's reflection probes may take together, in each 3D View. All of them are parts of one texture, which grows and shrinks with the probes.

- **Choices:** **No limit**, **Up to 128 MB**, **Up to 256 MB**, **Up to 512 MB**, **Up to 1 GB** or **Up to 2 GB**.
- **Default:** No limit: every probe is shown at its own **Resolution**.
- **Applies:** at once, in every 3D View showing the scene. The limit is saved with the scene; the bakes are not changed by it: the project keeps every one at the probe's own Resolution.

**What happens where they do not fit:** the largest pictures are halved until all of them fit, down to 64 × 64. Of two as large, the one with the lower **Priority** is halved first, then the one whose probe reaches over more space. It does not depend on where the camera is, so nothing changes as you move about. No probe is left out.

**What it costs:** a probe of 1024 × 1024 takes 64 MB, one of 2048 × 2048 takes 256 MB, and the **Resolution** list names what each size takes. While a probe is baked again, its old picture stays shown beside the new one, so the atlas may pass its limit until the bake is done.

**When to change it:** set a limit on a card with little memory, or when a scene has many large probes. To keep one probe sharp under a limit, raise its **Priority**, or lower the **Resolution** of the others (see [Reflection probe](./reflection-probe.md#capture)).

## Performance {#performance}

| Setting | What it does | Default |
| --- | --- | --- |
| Occlusion culling | Skips the models, and the parts of them, hidden behind others. See [Occlusion culling](#occlusion-culling). | On |

### Occlusion culling {#occlusion-culling}

The scene's Raster cameras and every reflection probe capture skip the models, and the parts of them, hidden behind others. The picture is the same, and a scene of many models — a room of rooms — draws faster. Shadows still come from everything, and the Ray Traced view is not affected.

- **Control:** checkbox. **Default:** on.
- **Applies:** at once, in every 3D View showing the scene.

**What it costs:** what hides what is read from the frames just drawn, so as the camera moves fast, a model coming out from behind another can, rarely, appear a frame late.

**When to change it:** turn it off if a model ever pops in late as you orbit, or to compare speeds; leave it on otherwise — a scene of a few models loses nothing by it.
