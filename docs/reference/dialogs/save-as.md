---
title: Save as
description: The Save as dialog of the Node View, which renders one node's output at a resolution of its own to a file, the asset library or a package.
sidebar_position: 2
---

**Save as** — the download button at the end of the Node View's footer — renders the node the view shows on its own, at a resolution of its own, and saves it: to a file, into your asset library, or into a package of the project as a texture. Its title names the node: **Save Blur as**. On a structure it saves the field opened alone, or the first field while all are shown (see [Node View](../panels/node-view/index.md#save-as)).

The node is rendered with every channel, whatever the view shows, and with the material's settings as they are, as in the view. A node whose output is not an image — a curve, a number, text — has nothing to save, and the dialog says so.

## Fields {#fields}

| Field | What it does | Default |
| --- | --- | --- |
| **Name** | The file's name, without its extension, which is shown after it. Until you type one it follows the resolution: *material*\_*node*\_*size*, lower case with spaces as hyphens | `wall_blur_2048` |
| **Resolution** | 64, 128, 256, 512, 1024, 2048, 4096 or 8192 pixels square | 2048 × 2048 |
| **Format** | File type and depth (or block format for DDS and KTX2), as in the bake's table (see [Bake](./bake.md#the-map-table)) | PNG 8-bit |
| **Quality** | For JPEG, WebP and JPEG XL lossy: how finely the picture is kept, 50% to 100% | 92% |
| **Save to** | **A file…** — you choose where when you press **Save…** (a download in a browser). **Asset Library** — kept in your asset library, in the folder chosen beside it (**Library** for its top). **Package** — added to that package's Textures, in Resources, for its materials to use; an EXR or HDR too, as a texture at full precision | A file… |

Resolution, format and where it is saved are remembered on this computer for the next time; the package offered first is the one the graph is in.

## Notes {#notes}

Like a bake, the dialog says where the node reads a Model Bake node that is out of date, not baked, or holds maps smaller than the size asked for — Save as never bakes — and, past 4096, which images it would read smaller or at half precision for want of GPU memory.

## Saving {#saving}

Press **Save…** (or **Save**, for the library or a package). A bar shows how far the render has come, then the file written, with a tick; an error says what went wrong. **Cancel** stops it; **Close** closes the dialog when it is not rendering.
