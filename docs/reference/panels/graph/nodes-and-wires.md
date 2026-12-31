---
title: Nodes, ports and wires
description: What a node in the Graph panel shows, what each port color carries, which ports connect and how values convert on the way, and the four ways wires are drawn.
sidebar_position: 2
---

A graph is nodes joined by wires. This page reads a node part by part, then its ports and the wires between them. What a particular node does is in the [node reference](https://shadowshardtools.github.io/SST-Material-Forge-Docs/nodes/) and in its help: <kbd>F1</kbd> with the pointer over the node.

## A node, part by part {#node-anatomy}

![A node in the Graph panel: its category icon and title in the header, its thumbnail, the size and bit depth under it, input ports on the left and output ports on the right](/img/guide/graph/node-anatomy.png)

| Part | What it shows |
| --- | --- |
| Header | The category's icon and the node's title, on its category's color — the color the node menu files it under. Point at the title for what the node does. A selected node is outlined in the accent color |
| Title | The node's name as the node menu calls it — or, for an **Input** node, the name of the input it reads (*Missing input* once that input is removed); for a teleport, its Send's name; for a material or subgraph used as a node, that graph's name. Nodes are not renamed one by one: a group or a comment names a part of a graph (see [Organising a graph](../../../how-to/organising-a-graph.md)) |
| Thumbnail | The node's output, as the header's thumbnail button says: flat (**Plane**), on a small lit **Sphere** or **Cube**, or none at all (**None**, which makes every node shorter). A curve is always shown flat. A **Constant** shows its value as a number (a model by name, a switch as *True* or *False*) and a color or gradient as a swatch. A structure shows every field in a grid, each named over its cell |
| Format | Under the thumbnail, what the output is held as: *2048 × 2048 · 16-bit*, or *Uniform · 16-bit* for one value everywhere, held in a single texel. Point at it for the same in words. It is what the node was last evaluated at, so it reads lower for a moment while a setting is dragged. A curve, text, a font or a drawing has no format, and nor has a node that failed |
| Setting names | The settings of the node that are shown as ports, each named beside its port (see [Setting ports](#setting-ports)) |
| Error dot | A red dot in the thumbnail's corner, and a red outline round the node: it could not be evaluated. Point at the dot for why, or select the node and read the red line in [Properties](../../properties/node.md) |
| Warning dot | An amber dot: the node was drawn, with something to say — an image it could not find, an input it could not read. Point at it for what |
| Heat strip | With the GPU cost heatmap on, a colored strip under the title with the node's GPU time, *842µs* or *3.18ms* (see [Reading a graph's cost](./performance.md#heatmap)) |
| Buttons | A **Model Bake** node has its **Bake** button on it (**Cancel** while it bakes), and its header says how its maps stand: a percentage while baking, *Waiting…* behind another bake, *Failed*, *Out of date* or *Not baked* — point at it for more |

A node of a [visual render effect](../../shader-language/visual-graphs.md#pictures) has a live picture under its ports instead of a thumbnail and a format. The arrow at the end of its title, **Hide picture** or **Show picture**, folds it away and back; a right-click on selected nodes offers **Hide pictures** and **Show pictures** for all of them.

With thumbnails set to **None**, nodes show neither thumbnail nor format; a failed node keeps its red outline and its dot moves to the end of its title, to point at for why. An amber dot goes there too.

A node whose ports are named by its settings — a **Structure Split** with a field for each map, a **Structure Combine** — lists twelve at a time. Turn the wheel over the list for the rest; the wires to the rows scrolled out of sight end at the list's edge.

### Nodes drawn differently {#special-nodes}

| Node | How it looks and works |
| --- | --- |
| **Output** | A stack of slots, one for each channel of the material, each with the number of values it takes — *Base Color (3)*, *Roughness (1)*. Its list settings, **Profile** and **Surface Type** among them, are lists on the node itself; **Add output** under the slots adds an output of your own. There is one per graph, and it cannot be deleted, copied or duplicated (see [Building a material](../../../get-started/first-material.md)). A subgraph's Output lists the results it gives instead |
| **Reroute** | A small pill on a wire, with one port each side: a bend that carries whatever runs through it. Drag it to move it; <kbd>Delete</kbd> removes it and keeps the wire (see [Reroutes](../../../how-to/organising-a-graph.md#reroutes)) |
| **Teleport Send** / **Teleport Receive** | Say *Send ⟶* or *⟶ Receive* under the Send's name; a Receive with no Send says *No Send chosen*. Select either end and the other is outlined across the graph, the link between them dashed (see [Teleports](../../../how-to/organising-a-graph.md#teleports)) |
| **Missing Subgraph** | A material or subgraph used here was deleted. The node stays where it was, with its wires, and fails until it is deleted or the graph brought back with undo |
| **Missing Shader Subgraph** | In a render effect built from nodes: a [shader subgraph](../../../how-to/subgraphs-and-structures.md#shader-subgraphs) used here was deleted. The node stays, with its wires, and gives 0 until it is deleted or the subgraph brought back with undo |

## Ports {#ports}

Inputs are on a node's left, outputs on its right. A port is a small diamond:

- **filled** when a wire reaches it, **hollow** when none does — how much of a graph is wired up reads at a glance;
- **dimmed and dashed** for a field a structure no longer has, kept while a wire still leaves it — and for a port a subgraph no longer has: an input or output removed from it while a graph using it is wired there. The wire is kept and reads nothing, *Missing* when you point at the port. Undo in the subgraph brings the port back with its wire; delete the wire if the port is gone for good.

A port that takes whatever type is wired to it — **If Greater**'s **In 1** and **In 2** and its result, a reroute's ends — is a **dashed gray circle** until a wire decides its type. Wire one of them and the node's other such ports take that type too, becoming diamonds in its color. A wire from another undecided port decides nothing, so a chain of reroutes stays open until something feeds its start.

Point at a port for its name and what it carries, *Roughness (GRAYSCALE)*, or *In 1 (ANY TYPE)* while it is undecided, with what it is for where the node says. The pointer turns to a crosshair over a port: drag from there to draw a wire.

### Port colors {#port-colors}

A port and its wires are colored by what they carry: bright for images, pale for the values a material's inputs hand to settings, deep for a whole thing on one wire. Image kinds convert into one another, but a boolean port takes only a boolean, an integer port only an integer and a color port only a color; the others connect only to their own kind.

| Color | Kind | What it carries | Connects to |
| --- | --- | --- | --- |
| Gray | Grayscale | One value a pixel | Any image port but a boolean, integer or color one |
| Green | RG | Two values a pixel | Any image port but a boolean, integer or color one |
| Yellow | RGB | Color, three values a pixel | Any image port but a boolean, integer or color one |
| Purple | RGBA | Color with alpha, four values a pixel | Any image port but a boolean, integer or color one |
| Blue | 2D SDF | One value a pixel: a signed distance to a shape's edge, negative inside | Any image port but a boolean, integer or color one; with grayscale it passes unchanged |
| Teal | Integer | One whole number a pixel | Any image port but a boolean or color one; an integer port takes only this |
| Red | Boolean | One value a pixel, 0 or 1 | Any image port but an integer or color one; a boolean port takes only this |
| Rose | Color | One color with alpha, from a **Constant** set to Color or a Color input | Any image port, as RGBA, but a boolean or integer one; a color port — a color setting shown as a port — takes only this |
| Cream | Text | A string, from a material's input to the setting it sets | Text ports only |
| Light blue | Font | A typeface, from a material's input to the setting it sets | Font ports only |
| Peach | SVG | A drawing, from a material's input to the setting it sets | Drawing ports only |
| Lime | Gradient | A ramp of colors, from a material's input to the setting it sets | Gradient ports only |
| Ice blue | Model | One of the project's models, to the settings that take one | Model ports only |
| Pale pink | Button | A press: nothing is carried, the wire says which buttons a Button input presses | Button ports only |
| Pink | Spline | Curves, not pixels | Spline ports only |
| Bronze | Matrix | One 2 × 2, 3 × 3 or 4 × 4 matrix for the whole image | Matrix ports only |
| Deep cyan | Structure | Several images on one wire, each a named field | Structure ports, and the image inputs of a node run for each field (see [Structures through any node](../../../how-to/subgraphs-and-structures.md#structures-through-nodes)) |
| Magenta | Material | A whole material: every channel of its mode and its profile's outputs | Material ports only |
| Dark green | Subgraph | A whole subgraph, chosen for a Subgraph input | Subgraph ports only |
| Olive | Buffer | Numbers a [render effect made of nodes](../../shader-language/visual-graphs.md#buffers) keeps from frame to frame | Buffer ports only |
| Orange | Write | Something done to a buffer, or a Compute that is done | Write ports only |

More on what values a port carries — negative, above 1 — is in [Ports and values](../../../concepts/ports-and-values.md).

### How image kinds convert {#conversions}

Every image kind fits every image port but a boolean, an integer or a color one; it is converted as the node reads it, and the wire keeps its own color.

- A color — RG, RGB or RGBA — wired into a grayscale port is read as its luminance.
- One value wired into a color port is read as that value in every channel: a gray.
- A 2D SDF and a grayscale value are both one number a pixel, and pass between each other unchanged.
- A boolean port — an **If** node's Condition, or a switch shown as a port — takes only a boolean: a comparing If node's yes or no (In 1 and In 2 left unwired), a **Convert** set to Boolean, a **Constant** set to Boolean, or a Boolean input.
- An integer port — a whole-number or choice setting shown as a port — takes only an integer: a **Convert** or a **Constant** set to Float with **Int** on, an Enum, a Float input in Int mode, or a **Math** node working on integers alone. Add, Subtract, Multiply, Modulo, Difference, Multiply Add, Min, Max, One Minus, Negate, Absolute Value, Sign, Floor, Ceil, Round, Truncate and Clamp give an integer when every input wired to them is one and every value they read from a setting is a whole number; a fraction, a division or any other operation gives grayscale. A **Switch** node's **Which** takes any image: an integer counts its inputs from 0, and any other value is a share of them, 0 to 1.
- A color port — a color setting shown as a port, such as a **Text** node's Color — takes only a color: a **Constant** set to Color, or a Color input. An image, a vector or a **Convert** to Color is refused: it is not one color chosen with a picker. A node that takes a color in, such as a **Blend**, gives an RGBA image, not a color.
- Any other value would have to be rounded to a yes or no, or a whole number, so its wire to either is refused, through a reroute or a teleport too: convert it first. Booleans, integers and colors go into any other image port, as their values. Wires a project was saved with are kept.

Many nodes adapt to what is wired in: their output takes the widest kind of their inputs, so two grayscale inputs give a grayscale result and a color among them gives color. To use one channel of a color alone, wire it into **Separate 2**, **3** or **4** (Channels), or **Extract** for one channel by number.

### Setting ports {#setting-ports}

Most settings of a node can be shown as a port, to be set by a wire rather than by one value: press the plug at the end of the setting's row in Properties (see [Map ports](../../properties/node.md#map-ports)). The port appears on the node's left with the setting's name beside it, and its hint says what the wire does:

- *Roughness map (sets the setting per pixel)* — an image wired here varies the setting across the texture;
- *Model (what is wired sets the setting)* — a choice set by one value: a material input, or an output made to set settings of its kind; a wire from anything that varies across the image is refused;
- *Bake (a Button input wired here presses it)* — a button pressed by a Button input.

A setting port stays shown while a wire reaches it, even if its plug is turned off; turning the plug off with a wire in takes the wire off in the same step of undo. See [Driving settings with images](../../../how-to/driving-settings-with-images.md).

## Wires {#wires}

A wire runs from an output to an input, in the color of what it carries.

- An output can feed as many inputs as you like.
- An input takes one wire: a new wire into it replaces the one it had, in one step of undo.
- A node cannot be wired to itself, and no wire can close a loop — a node feeding, however far round, a node that feeds it.
- A wire the ports refuse is not made: a message, **That wire cannot be made**, says why — the kinds do not meet, or it would close a loop.

Click a wire to select it — it turns the accent color and thickens; <kbd>Shift</kbd>- or <kbd>Ctrl</kbd>-click adds wires to the selection. <kbd>Delete</kbd> then removes it, and <kbd>Alt</kbd>-click removes a wire straight away. Double-click a wire to bend it through a new reroute. A wire being dragged is drawn dashed, in the accent color.

Right-click a wire for its menu: which of its output's channels it reads — **All channels**, **RGB, without alpha** (from an output with alpha), or **Red**, **Green**, **Blue** or **Alpha** alone, as many as the output has — and **Delete wire**. A wire reading one channel carries it as a grayscale value, and RGB as a color without alpha, with no Separate or Extract node between: it is drawn in the color of what it now carries, with the channel's letters — **R**, **G**, **B**, **A** or **RGB** — beside the port it leaves. A channel its input would refuse is greyed: one channel is grayscale, so it does not go into an integer or a boolean port. Choosing one is a step of undo, and a copied or duplicated wire keeps the channel it reads.

### Wire styles {#wire-styles}

The wire style button in the header steps through four ways of drawing every wire, in every Graph panel; **Settings → Editor** sets the same.

| Style | How a wire is drawn |
| --- | --- |
| **Curved** | A smooth curve, leaving and entering each port level (to begin with) |
| **Straight** | A straight line from port to port |
| **Angled** | Short straight ends, joined by a diagonal |
| **Orthogonal** | Right angles with rounded corners, as on a circuit diagram |

The style changes only how wires look: nothing about the graph or its results.
