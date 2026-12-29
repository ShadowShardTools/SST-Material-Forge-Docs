---
title: Syntax
description: The grammar of the shader language — names, numbers, declarations, statements, operators, loops and the loop budget.
sidebar_position: 3
---

A custom node's code is one file: declarations that say what the node takes and shows, then functions that say what it draws. This page is the grammar, part by part. For a first look at the language, take [A tour of the language](tour.md); for the types and built-in functions, see [Types](types.md) and [Built-in functions](functions.md). Every example on this page compiles as it is shown.

The language follows HLSL wherever a node can use what HLSL has, so most HLSL code reads as you expect. Where it differs, this page says so.

## A file, top to bottom {#file-layout}

Everything outside a function is a declaration: the node's name, its inputs, its settings, its constants and its own `struct` types. Functions come after or between them.

- **Functions** can be called from anywhere in the file, above or below the place they are written.
- **Constants and settings** are read top to bottom: a `static const` can use one declared above it, not below.
- **Passes** — functions marked `[Pass]` or `[Output]` — are drawn in the order they are written, and each can read only the passes above it (see [Passes and outputs](#passes-and-outputs)).

## Lexical rules {#lexical-rules}

### Spaces and comments {#comments}

Spaces, tabs and line breaks separate words and are otherwise ignored. Comments are C-style:

- `//` to the end of the line.
- `/*` to the next `*/`, across lines. They do not nest: the first `*/` ends the comment. One never closed is an error.

### Lines that start with `#` {#directives}

`#if`, `#ifdef`, `#ifndef`, `#elif`, `#else` and `#endif`, each on a line of its own, leave out code by how the source's [keywords](keywords.md) are set. A `\` at the end of a line carries it on to the next. Any other `#` line is an error: use a `static const` for a value and a function for a piece of code.

### Names {#names}

A name starts with a letter or `_` and goes on with letters, digits and `_` — plain ASCII letters only. Letter case matters: `Mask` and `mask` are two names.

These words are the language's own, and a name spelt like one is read as the word where it can be — so leave them to the language: `if`, `else`, `for`, `while`, `do`, `switch`, `case`, `default`, `break`, `continue`, `return`, `discard`, `struct`, `static`, `const`, `uniform`, `in`, `out`, `inout`, `true`, `false`, and every type name (`float`, `int3`, `float4x4`, `Texture2D`, … — see [Types](types.md)).

Five names are given to every node: `Resolution`, `TexelSize`, `ImageSize`, `TexelStep` and `Iteration` (see [Built-in values](functions.md#built-in-values)). A global of one of those names is an error; a local variable may hide one inside its block.

### Numbers {#numbers}

| Written | Is | Notes |
| --- | --- | --- |
| `12`, `-7` | `int` | A whole number without a suffix is an `int`. |
| `12u`, `0xFFu` | `uint` | `u` or `U` makes it a `uint`. |
| `0x1F` | `int` (31) | Hexadecimal. One past `0x7FFFFFFF` is a `uint`. `0x` alone is an error. |
| `017` | `int` (15) | A leading `0` means octal, as in HLSL; the compiler warns where that changes the value, and `8` or `9` after the `0` is an error. |
| `1.5`, `.5`, `2.`, `1e-3`, `2.5E+4` | `float` | A point or an exponent makes a float. |
| `1.5f`, `2h`, `3F` | `float` | `f` or `h` makes a float of a whole number too. |
| `12l`, `12L` | `int` | `l` is accepted and changes nothing. |
| `true`, `false` | `bool` | |

A whole number is at most 32 bits (`4294967295`, `0xFFFFFFFF`); a float at most about `3.4e38`. A number past either, a `u` on a number with a point or an exponent, and letters running on after a number (`12abc`) are errors. A minus sign is an operator, not part of the number, so `-2147483648` is the smallest `int` as in HLSL.

How numbers written out become other types, and when the compiler warns, is in [Numbers written out](types.md#literals).

### Text {#text}

Text goes in double quotes and is used only in attributes: `[Param("Strength")]`. `\"` is a quote, `\n` a line break and `\\` a backslash. Text must close on the line it starts; text anywhere in an expression is an error.

## Declarations {#declarations}

### Attributes {#attributes}

An attribute is a name in square brackets before a declaration, with arguments in parentheses if it takes any: values in order, then named ones as `Name = value`. A declaration can have several, one after another:

```hlsl part
[Param("Radius", 1, 32, Step = 1, Group = "Shape")] float Radius = 4;
[Pass] float Seeds(float2 uv) { return step(0.99, frac(uv.x * Radius)); }
[Pass(Repeat = 8, From = Seeds)] [Output("Grown")] float Grow(float2 uv) { return Grow.Sample(uv); }
```

Attributes come first, before `static`, `const` or the type. An attribute the language does not know, or a named argument its attribute does not take, is an error naming the nearest one it does know: `[Ouput("Out")]` asks whether `Output` was meant, rather than leaving the node without its output. Attributes before a statement inside a function (`[unroll]`, `[loop]`, `[branch]`) are allowed and ignored: the GPU's compiler makes those choices itself.

| Attribute | Goes on | Arguments |
| --- | --- | --- |
| `Node` | any declaration, or on its own | Name; `Category =`, `Description =` |
| `Effect` | nothing — it heads the source of a [render effect](render-effects.md) | Name; `Over =` or `InPlaceOf =`, `Description =` |
| `Shader` | nothing — it heads the source of a [material shader](material-shaders.md) | Name; `Description =` |
| `Channel` | a `float`–`float4` global of a material shader: a [map of its own](material-shaders.md#channels) | Label; `Default =` |
| `Light` | the function of a material shader that gives what a [light adds](material-shaders.md#reading) | — |
| `Ambient` | the function of a material shader that answers the [light from all round](material-shaders.md#ambient); it can be left out | — |
| `Surface` | the function of a material shader that [changes the maps](material-shaders.md#surface) before they are lit | — |
| `Category`, `Description` | any declaration, or on its own | The text |
| `Input` | a `Texture2D` global, or a structure global | Label; `Default =` |
| `Param` | a `float`, `int`, `uint` or `float2`–`float4` global | Label, minimum, maximum; `Min =`, `Max =`, `Step =`, `Group =`, `Hidden =` |
| `Color` | a `float3` or `float4` global | Label; `Group =`, `Hidden =` |
| `Toggle` | a `bool` global | Label; `Group =`, `Hidden =` |
| `Option` | an `int` global | Label, then two or more choices; `Group =`, `Hidden =` |
| `Output` | a function taking `float2 uv`, or a structure global | Label, or a structure's field: `Output(Wear.Edges)` |
| `Pass` | a function taking `float2 uv` | `Repeat =`, `From =` |
| `Field` | a field of a structure | The name it is shown by |

`[Node("Name", Category = "…", Description = "…")]` names the node, the heading it is listed under inside **Custom** in the node menu, and the text shown when you point at it. Each part is optional, and `[Category("…")]` and `[Description("…")]` set one part alone. Without a name, the node is called by its entry in the Explorer. Put these attributes before any declaration — an input, a setting, a function, a `struct` — or alone on a line.

### Inputs {#inputs}

```hlsl part
[Input("In")] Texture2D<float4> Source;
[Input("Mask", Default = 1)] Texture2D<float> Mask;
[Input("Normal", Default = float4(0.5, 0.5, 1, 1))] Texture2D<float3> Normal;
```

An input is a `Texture2D` global: `Texture2D<float>` gives a grayscale port, `<float2>` a two-channel one, `<float3>` RGB and `<float4>` (or plain `Texture2D`) RGBA. The label is what the port shows; without one, the port shows the name in the code. The code reads the input by its name, with `.Sample(uv)` and the other image reads (see [Reading images](functions.md#reading-images)).

`Default` is what the input reads with nothing connected: a number, for every channel (alpha included), or `float4(r, g, b, a)`. A `float2` or `float3` here is an error — write all four, even for an RGB input. For a grayscale input only the first number counts. Without `Default`, an input reads black with alpha 1.

### Settings {#settings}

A global marked `[Param]`, `[Color]`, `[Toggle]`, `[Option]` or `[Keyword]` is a setting: a control in the node's Properties, read by the code as a value it cannot change. The value after `=` is the starting value; it must be a number written out, a `static const` declared above, or arithmetic on those — or, for a vector or color, a constructor of such numbers (`float3(1, 0.5, 0)`) or one number for every component.

| Attribute | Type | Control | Left out |
| --- | --- | --- | --- |
| `[Param("Label", min, max)]` | `float` | A slider over `min`…`max`; `Step =` sets its step. | Value 0; range from the smaller of 0 and the value to the larger of 1 and the value. |
| `[Param("Label", min, max)]` | `int`, `uint` | A whole-number slider. | Value 0; range from the smaller of 0 and the value to the larger of 10 and the value. |
| `[Param("Label", min, max)]` | `float2`, `float3`, `float4` | A slider per component, labelled *Label X*, *Label Y*…, grouped under the label. | Value 0 in each; range from the smaller of 0 and the smallest component to the larger of 1 and the largest. |
| `[Color("Label")]` | `float3`, `float4` | A color picker; a `float4` adds a *Label Alpha* slider from 0 to 1. | White, alpha 1. |
| `[Toggle("Label")]` | `bool` | A checkbox. | Off. |
| `[Option("Label", "First", "Second", …)]` | `int` | A dropdown. The code reads the chosen one's place, from 0. | The first choice. |
| `[Keyword("Label")]` | `bool` | A checkbox the source is compiled again for, so that `#if` can leave code out (see [Keywords](keywords.md)). | Off. |
| `[Keyword("Label", "First", "Second", …)]` | `int` | A dropdown, likewise. | The first choice. |

- `Min =` and `Max =` can stand in for the second and third arguments of `[Param]`. A range whose maximum is not above its minimum is an error.
- `Group = "Heading"` lists the setting under that heading in Properties; a vector's sliders go there too.
- `Hidden = true` keeps the setting out of Properties: the code reads its value, and changing that in the code builds nothing for the graphics card again.
- An `[Option]` needs at least two choices; a starting value past them is held to the last.
- A setting is held to its range whatever sets it: dragging, typing, or an input wired to it (any setting can be exposed and set by a material's input — see [Material settings and presets](../../how-to/material-settings-and-presets.md)). Loops counted against a setting's maximum rely on that (see [The loop budget](limits.md#loop-budget)).

Settings and ports are known by their names in the code; the labels are only what the node shows.

### Constants {#constants}

```hlsl part
static const float TAU = 6.2831853;
static const int TAPS = 5;
static const float WEIGHTS[TAPS] = { 0.06, 0.24, 0.4, 0.24, 0.06 };
static const float ROOT2 = sqrt(2.0);
```

A `static const` (or a plain `const`) global is worked out before the node runs. Its value can use numbers, constants declared above it, built-in functions and constructors — not an input, a setting or a function of your own. An array constant takes one list in braces with as many values as its size; a `struct` constant is built with its constructor, `Pair(1, 2)`. A whole-number constant can size an array, label a `case`, give a pass its `Repeat`, and bound a loop the compiler counts.

Every other global is an error: a variable shared by all pixels has no meaning on a GPU, where every pixel runs at once. `static` and `uniform` alone do not make a global a constant.

### Structs {#structs}

```hlsl part
struct Gradient
{
    float2 direction;
    float steepness, length;
};
```

A `struct` groups values under one name. Fields can be numbers, vectors, matrices, arrays and other structs — not textures; several fields of one type can share a line. The `;` after the closing brace is optional. Declare a struct above the code that uses it. A struct is used like any type: in variables, as a parameter or result of a function, and in other structs (see [Structs](types.md#structs)).

A `struct` whose fields are all `Texture2D` is a different thing, a structure: several images on one wire, for a node's inputs and outputs only. See [Structures](#structures), below.

### Functions {#functions}

```hlsl part
float bump(float x, float width) { return saturate(1 - abs(x) / width); }
float3 bump(float3 x, float width) { return saturate(1 - abs(x) / width); }
float tap(Texture2D<float> map, float2 uv, float2 offset) { return map.Sample(uv + offset * TexelSize); }
```

A function is a return type, a name, parameters in parentheses and a body in braces.

- **Parameters** are values the function gets its own copy of, which it may change. `in` before one is allowed and changes nothing. With `out` or `inout` before it, what the function sets it to is set for the caller too (see [Parameters that are set](#out)). An HLSL semantic after a parameter or after the parentheses (`: TEXCOORD0`, `: SV_Target`) is allowed and ignored. `()` and `(void)` both mean no parameters.
- **Types**: a function takes any type but a structure, and returns any but a structure and an array; a function that gives nothing back returns `void`, and is called as a statement on its own. A function reads a constant array by its name, so a table of values needs no handing over. A `Texture2D` parameter is handed an input, a pass or a structure's field of exactly its element type — a `Texture2D<float>` parameter takes a grayscale image, not an RGBA one — and reads it as they are read; a function cannot return one.
- **Every function returns a value**, unless it is `void`. A function that can reach its end without a `return` is an error, so end it with one (a `return` inside a loop, or in an `if` without an `else`, does not count).
- **Overloads**: several functions can share a name if their parameters differ. A call picks the one its arguments fit best (see [Calls](#calls)).
- **No recursion**: a function that calls itself, directly or through others, is an error.
- **Names**: a function cannot have the name of a type, `half` among them, as calling it would make a value of the type. One with the name of a built-in function is used in its place.

#### Parameters that are set {#out}

```hlsl part
void toPolar(float2 p, out float angle, out float radius)
{
    angle = atan2(p.y, p.x);
    radius = length(p);
}

float spiral(float2 uv)
{
    float angle, radius;
    toPolar(uv - 0.5, angle, radius);
    return sin(angle + radius * 40);
}
```

- **`out`** starts at zero in the function, whatever the variable held; **`inout`** starts as the variable was.
- What is given for one is something that can be assigned to: a variable, a `struct`'s field, an array's element, a component or a swizzle (`c.rg`). Another kind of number is converted on the way in and on the way out.
- One variable cannot be given to two such parameters of one call.
- In the condition of an `if` or a loop, only a whole variable of exactly the parameter's type can be given. For anything else, make the call in a statement before.
- The built-in `sincos` and `modf` set what they are given the same way.
- **What a function reads**: the node's inputs, settings, constants, the passes above the pass that calls it, and the built-in values — by name, like a pass does.
- A function of yours with the name of a built-in function is used in its place; one with a type's name (`float3`) is not, as that is a constructor.

### Passes and outputs {#passes-and-outputs}

```hlsl
[Input("In")] Texture2D<float4> Source;

[Pass] float4 Blurred(float2 uv) { return Source.Sample(uv); }
[Output("Out")] float4 Main(float2 uv) { return Blurred.Sample(uv) * 2; }
```

A function marked `[Pass]` or `[Output]` is drawn once for every pixel of the node's image. It takes `uv`, the pixel's center from 0 to 1 across the image, and returns a `float`, `float2`, `float3` or `float4`. The parameter may have another name, or be left out when the pass does not need it.

- `[Output("Label")]` makes the function an output port, its kind set by what it returns (see [Ports and settings](types.md#ports-and-settings)). Without a label, the port shows the function's name. A node needs at least one output.
- `[Pass]` makes it a step between, which later functions read by its name: `Blurred.Sample(uv)`.
- A pass or output reads the inputs and the passes **above** it. Reading one below, or itself, is an error — except a repeating pass reading itself.
- `[Pass(Repeat = 8)]` draws the pass 8 times, each round reading the last one by its own name. `Repeat` is a whole number, a constant, or the name of an `int` (or `uint`) setting — so the count is a slider; a setting of another kind, such as a `float`, is an error. Its value is rounded and held to 1–256 rounds. `From = Seeds` names a pass above that the first round reads; without it, the first round reads black, alpha 0. `Iteration` is the round being drawn, from 0 (it is 0 in a pass that does not repeat).
- `[Pass(Repeat = …)]` and `[Output("Label")]` together make a repeating output.
- A pass's name cannot be shared with another function, an input or a setting.

What is drawn: every pass something reads, every output something downstream reads, and always the first output. Passes that are not outputs are kept as 32-bit floats whatever the graph's precision, so they can carry positions and values far outside 0–1; outputs are kept at the node's precision (see [Resolution and GPU memory](../../concepts/resolution-and-gpu-memory.md)).

### Structures {#structures}

```hlsl
struct Maps
{
    Texture2D<float> Height;
    [Field("Ambient Occlusion")] Texture2D<float> Occlusion;
};

[Input("Maps")] Maps Source;
[Output("Masks")] Maps Result;

[Output(Result.Height)] float ResultHeight(float2 uv) { return Source.Height.Sample(uv); }
[Output(Result.Occlusion)] float ResultOcclusion(float2 uv) { return Source.Occlusion.Sample(uv) * 0.5; }
```

A `struct` of `Texture2D` fields only is a structure. A global of it marked `[Input("Label")]` is a Structure input, whose fields are read like inputs: `Source.Height.Sample(uv)`. One marked `[Output("Label")]` is a Structure output; each of its fields is drawn by exactly one function marked `[Output(Result.Field)]`, returning the field's element type, and is read by that function's name, as a pass is. A field's name in the code is its id; `[Field("…")]` gives it a name to be shown by. A structure global is never an array, a constant or given a value, and a structure is never kept in a variable or handed to a function — hand over one field, as a `Texture2D`. How a structure wired in is matched to the declared fields is in [Passes](../shader-language.md#passes).

## Statements {#statements}

### Variables {#variables}

```hlsl body
float a = 1, b, weights[4];
const float3 up = float3(0, 0, 1);
int2 cell = int2(floor(uv * 8));
float kernel[3] = { 0.25, 0.5, 0.25 };
```

A declaration gives a type, then one or more names, each with optional array sizes and an optional starting value. A variable with no starting value starts at zero. `const` makes it read-only, and then it needs a value. `static` on a local variable is accepted and ignored: a local starts afresh each time. Lists in braces set an array or a `struct` where it is declared, and nowhere else.

A name lasts to the end of the block it is declared in. A block can hide a name from outside it, but cannot declare one name twice; a function's parameters and the names at the top of its body are one block. A texture or a structure cannot be kept in a variable.

### Assignment {#assignment}

```hlsl body
float4 c = float4(0.2, 0.4, 0.6, 1);
c.rgb *= 0.5;            // three components at once
c.rg = c.gr;             // swap two
c.a = 1;
int count = 0;
count++;
count += 2;
uint bits = 0x0Fu;
bits <<= 4;
```

`=`, `+=`, `-=`, `*=`, `/=`, `%=`, `&=`, `|=`, `^=`, `<<=` and `>>=` assign to a variable, an array element, a `struct` field, one component (`c.r`) or a swizzle (`c.rgb`, `p.yx`). A swizzle that names a component twice (`c.rr`) cannot be assigned to, and neither can inputs, settings and constants. A matrix takes only `=`, `+=` and `-=`; multiply matrices with `mul`.

`x++;`, `x--;`, `++x;` and `--x;` add or take 1 — from each component of a vector. Assignments and `++`/`--` are statements of their own: `a = b = 1` and `y = x++` are errors.

```hlsl body error="Expected ';' here, not '='"
float a;
float b;
a = b = 1;
```

An expression alone on a line does something only if it is a call; anything else is warned about as doing nothing.

### If and switch {#if-and-switch}

```hlsl part
[Option("Mode", "Add", "Multiply", "Screen", "Keep")] int Mode = 0;

float rings(float d, float radius) {
    float value;
    if (d < radius) value = 1;
    else if (d < radius * 2) value = 0.5;
    else value = 0;
    return value;
}

float3 blend(float3 a, float3 b) {
    float3 c;
    switch (Mode) {
        case 0: c = a + b; break;
        case 1:
        case 2: c = a * b; break;
        default: c = a;
    }
    return c;
}
```

A condition is one `bool`; a number counts as true when it is not 0. A vector is an error: ask `any(…)` or `all(…)`.

`switch` chooses by a whole number (a float is cut to one). Each `case` is a whole number written out or a whole-number constant; labels written one after another share the code after them. Every case with code, but the last, must end with `break` or `return`: falling into the next case is an error. Without a `default`, a value no case matches does nothing. Each value can be a case once — a constant counts as the value it works out to — and a `switch` has one `default` at most (see [Errors and warnings](errors.md#statements)).

### Loops {#loops}

```hlsl part
[Input("In")] Texture2D<float4> Source;
[Param("Taps", 1, 16)] int Taps = 4;

float4 loops(float2 uv) {
    float4 sum = 0;
    for (int i = 0; i < Taps; i++) {
        sum += Source.Sample(uv + float2(i, 0) * TexelSize);
    }
    float h = sum.r;
    while (h > 0.5) {
        h *= 0.5;
    }
    float2 p = uv + 0.1;
    do {
        p = p * 2;
    } while (length(p) < 1);
    return sum + h + p.x;
}
```

`for (start; condition; step)` takes one declaration, assignment, `++`/`--` or call at the start and the step, and an expression as the condition; any of the three can be empty, and `for (;;)` runs until a `break` — or until the loop budget runs out. A counter declared at the start belongs to the loop. `while` asks its condition before each round, `do … while` after each.

Every pixel's loops share a budget of 4096 rounds, and the compiler refuses a node whose loops it can count past that, or whose loops could do too much work: see [Limits and performance](limits.md#loop-budget). The `for` above runs to a setting, so the compiler counts it at the setting's maximum; the `while` and the `do` end on values only known as the node runs, so they are held to the budget instead.

### Return, break and continue {#jumps}

`return value;` ends the function; `return;` ends a `void` one. `break;` leaves the innermost loop or `switch`; `continue;` goes on to the loop's next round. `discard` is an error: every pixel of a node is written, so return the value it should have.

## Expressions {#expressions}

### Operators and precedence {#precedence}

From the loosest to the tightest:

1. `c ? a : b` — the condition, then two whole expressions. Both sides are worked out, and the condition picks one; a vector condition picks component by component between two vector answers of its size.
2. `a || b`
3. `a && b`
4. `a | b`
5. `a ^ b`
6. `a & b`
7. `a == b`, `a != b`
8. `a < b`, `a > b`, `a <= b`, `a >= b`
9. `a << b`, `a >> b`
10. `a + b`, `a - b`
11. `a * b`, `a / b`, `a % b`
12. `-a`, `+a`, `!a`, `~a`, and casts: `(float3)x`, `(int)f`
13. Calls `f(x)`, fields and swizzles `v.xy`, image reads `T.Sample(uv)`, indexing `a[i]`

Operators at one level work left to right: `a - b - c` is `(a - b) - c`. There is no comma operator, and assignments and `++`/`--` are statements, not operators. As in C, `&` and `|` are looser than `==`: `(flags & 4) != 0` needs its brackets.

```hlsl body
float2 p = uv * 2 - 1;                     // (uv * 2) - 1
bool inside = p.x * p.x + p.y * p.y < 1;   // the sums first, then the comparison
float3 picked = p.x > 0 ? float3(1, 0, 0) : float3(0, 0, 1);
bool3 lit = picked > 0.5;
float3 either = lit ? picked : 0.25;       // component by component
uint flags = 6u;
bool four = (flags & 4u) != 0;             // brackets: & is looser than !=
```

### What operators do {#operators}

- **Arithmetic** (`+ - * / %`) works on numbers and vectors, component by component. Two values of different kinds meet in the higher one — `float` over `uint` over `int` over `bool` — and a scalar spreads over a vector. Whole-number division rounds toward zero; `%` keeps the sign of the left side, for floats too. Booleans in arithmetic count as 0 and 1.
- **Comparisons** give a `bool`, or a vector of them for vectors.
- `&&`, `||` and `!` work on `bool`s; numbers become true where they are not 0, and vectors work component by component. Between single `bool`s, `&&` and `||` stop once the left side decides, as in C: `i < 4 && W[i] > 0` reads `W[i]` only where `i < 4`. Between vectors, both sides are worked out.
- **Bit operators** (`& | ^ ~ << >>`) take `int` and `uint` only. A shift by a count written out uses its low 5 bits, as in HLSL, with a warning when that changes it; a shift by a constant count of 32 or more, or a left shift of a constant that loses set bits, is an error.
- **Matrices** add and subtract to one of the same shape, multiply and divide by a number, and negate. `*` between two matrices is an error: their product is `mul(a, b)`.
- Two vectors of different lengths meet at the shorter one, with a warning.

Arithmetic on whole numbers written out (`1 << 31`, `0xFF * 3`) is worked out when the node compiles, exactly as HLSL would, wrapping in 32 bits. Arithmetic on constants is worked out by the GPU before the node runs: whole numbers wrap round in 32 bits and divide cut toward zero (`7 / 2` is 3), and floats are 32-bit. Dividing a whole number by a zero known before the node runs is an error, and so is a float answer known before the node runs past the largest float (see [Errors and warnings](errors.md#types-and-values)). The full rules of conversion are in [Conversions](types.md#conversions).

### Calls {#calls}

A call names a type (a constructor: `float3(uv, 1)`), a function of yours, a built-in function, or a `struct` (its constructor), looked up in that order. Arguments are converted as an assignment would convert them. Among overloads of your own, the call takes the one its arguments fit with the fewest conversions — an exact match first, then one of another kind of number, then a scalar spread over a vector, then a vector cut short. Two that fit equally well are an error: convert an argument to say which.

```hlsl part error="More than one pick fits these arguments equally well; convert them to say which"
float pick(int x) { return 1; }
float pick(uint x) { return 2; }

[Output("Out")] float Main(float2 uv) { return pick(uv.x); }
```

A `float` fits an `int` and a `uint` equally well: `pick((int)uv.x)` says which.

## Left out {#left-out}

Each of these is an error (see [Errors and warnings](errors.md)); [Coming from HLSL](coming-from-hlsl.md) says what to write instead of each.

- Every line that starts with `#` but `#if` and its kin, `#define`, `#undef` and `#include`; and `#` and `##` in a `#define`.
- `discard` and `clip()`: every pixel of a node is written.
- `ddx`, `ddy` and `fwidth`: read the image one pixel away instead.
- `tex2D` and sampler objects: read a `Texture2D` with `.Sample(uv)`, which takes only the position.
- Global variables other than inputs, settings and constants.
- Recursion.
- Arrays as a function's result, and arrays with no size. Hand the function an `out` array instead, or return a `struct` that holds one; a missing size has a message saying what to write (see [Reading the code](errors.md#reading-the-code)).
- Matrices of whole numbers or `bool`s, such as `int3x3`: matrices hold floats.
- Texture types other than `Texture2D`, and image methods other than the four in [Reading images](functions.md#reading-images).
