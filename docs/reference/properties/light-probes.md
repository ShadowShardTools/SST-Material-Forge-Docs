---
title: Light probes
description: A scene's light probes in Properties, when they are baked, their quality and budget, and Bake now.
sidebar_position: 27
---

Light probes light the models in Raster with the light that reaches the scene's air — the environment's, every light's and every bounce of them off the models — baked by the ray tracer at points placed about the models. A new scene has none. Click the **Light Probes** heading under a scene in the Explorer, after its Lights, to set them up here; their [probe volumes](./probe-volume.md), boxes that ask for more probes or none in a part of the scene, are listed under it. The render profile's **Light Probes** setting decides whether a camera uses them (see [Render profile](./render-profile.md#realtime-lighting)). See [Light probes](../../concepts/scenes/probes.md#light-probes).

Properties shows them under the scene's name. A setting changed from its default shows a reset arrow beside its name, and every change is a step of undo; a bake is not.

![Properties showing a scene's light probes: Baking set to Manual, with Quality, Budget, Status and Bake now set in under it](/img/guide/properties/light-probes.png)

## Probes {#probes}

| Setting | What it does | Default |
| --- | --- | --- |
| Baking | **Off**: no light probes, the scene lit by its environment and lights alone. **Automatic**: baked in the background whenever the scene changes. **Manual**: the probes baked last kept through changes, marked out of date, until **Bake now**. | Off |
| Quality | How closely the probes follow the light: **Low**, **Medium** or **High**, higher placing more of them where the light changes fast — at a shadow's edge, near a bright wall — and baking longer. Shown when Baking is not Off, as are the rows below, set in under it. | Medium |
| Budget | The most probes placed, however much the light changes across the scene. 1,000 to 200,000. Shown when Baking is not Off. | 30,000 probes |
| Status | What was baked — *Not baked*, or how many probes, such as *30,016 probes* — or what the baker is doing while it bakes. Shown when Baking is not Off. | — |
| Bake | **Bake now** places and bakes the probes now, for the scene as it is (with Automatic, again, though they bake by themselves as the scene changes). Refused, with a notice, while the materials are held after **Restore without materials** (see [Recovering work](../../how-to/recover-work.md)). Shown when Baking is not Off. | — |
