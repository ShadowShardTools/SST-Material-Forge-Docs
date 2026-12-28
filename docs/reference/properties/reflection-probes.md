---
title: Reflection probes
description: A scene's reflection probes in Properties, when they are baked, their status and Bake now.
sidebar_position: 29
---

Reflection probes give the models' gloss in Raster what is about them: each holds a picture of the scene seen from its capture point, which the models inside its shape reflect in place of the environment alone — a room's walls in a polished floor, not the sky. The **Reflection Probes** heading under a scene in the Explorer, after its Light Probes, holds them: right-click it for **New reflection probe**, click a probe to set it up (see [Reflection probe](./reflection-probe.md)), and click the heading to say here when they are baked. The render profile's **Reflection Probes** setting decides whether a camera uses them (see [Render profile](./render-profile.md#realtime-lighting)). Changing Baking is a step of undo; a bake is not. See [Reflection probes](../../concepts/scenes/probes.md#reflection-probes).

Properties shows them under the scene's name. A setting changed from its default shows a reset arrow beside its name.

![Properties showing a scene's reflection probes: Baking, Status and Bake now](/img/guide/properties/reflection-probes.png)

## Probes {#probes}

| Setting | What it does | Default |
| --- | --- | --- |
| Baking | **Automatic**: the probes baked in the background whenever the scene changes. **Manual**: the probes baked last kept through changes until **Bake now**. | Manual |
| Status | *No probes* while the scene has none, *Not baked*, how many are baked — *2 of 3 baked*, of those that reflect the scene — *Nothing to bake: textures only* where every probe reflects a texture, or what the baker is doing while it bakes. | — |
| Bake | **Bake now** bakes every probe that reflects the scene now, for the scene as it is (with Automatic, again, though they bake by themselves as the scene changes). Refused, with a notice, while the materials are held after **Restore without materials** (see [Recovering work](../../how-to/recover-work.md)). | — |
