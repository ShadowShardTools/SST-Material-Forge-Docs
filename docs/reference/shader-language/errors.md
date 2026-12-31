---
title: Errors and warnings
description: Every message the compiler gives, what it means and how to fix the code, with the mistakes met most often worked through.
sidebar_position: 6
---

The compiler checks the whole file at each pause in typing and says everything it finds at once, each message at its line and column. An **error** stops the code from compiling; a **warning** says something is allowed but probably not meant, and the node still runs.

It gives one error for each place in the code. A mistake can still lead to others after it — a declaration it could not read is missing where it is used, so the uses say `Nothing called ‹name› is declared here` — so **fix the first message first**, and the ones after it often go with it.

In the tables, `‹name›`, `‹type›` and `‹n›` stand for the names, types and numbers from your code. `a ‹type›` is written with the article the type is read with: `an int2`, `an int[3]`, `a float3`, `a uint`.

## Where messages appear {#where-messages-appear}

- **In the Code panel**: problems are underlined in the code with a marker beside the line, and listed in the line under it — click one to go there. The line also says how the compile went:

| Status line | Means |
| --- | --- |
| **Compiling…** | The code changed and is being checked. |
| **Compiled — ‹n› passes, ‹n› outputs** | The node runs this code. A Structure output counts as one output, however many functions draw its fields. |
| **Compiled with ‹n› warnings — …** | It runs this code; read the warnings. |
| **‹n› errors — the node keeps running the last version that compiled** | Graphs using the node show its last good version until the errors are fixed. |
| **‹n› errors — the node cannot run until they are fixed** | The code has never compiled: the node shows its first error in place of an image. |

- **In the Console**: each message is a line from **Custom node**, as `‹node›, line ‹line›:‹column›: ‹message›`, with a link to the node's code; a node whose errors are all fixed says `‹node›: compiles without problems` (see [Console](../console.md)).
- **On the node**: a node whose code has never compiled says `‹name› does not compile yet: line ‹n›: ‹message›`. A node whose code was deleted from the Explorer says `Its custom node was deleted from the project.` until you undo.
- **From the command line**: the [check](../commands/check-and-compare.md#check) command lists every custom node of a project that does not compile, as `Custom node ‹name›, line ‹n›: ‹message›`.

## Reading a message {#reading-a-message}

Most messages name what they are about first, and the same words come back across them:

| Words | What they point at |
| --- | --- |
| `The value of ‹name›` | What a variable is given where it is declared. |
| `The value returned` | What a `return` gives back. |
| `Argument ‹n› of ‹function›` | One argument of a call, counted from 1. |
| `The value for ‹field›` | One value of a `struct` built with a constructor or a list. |
| `The condition` | The test of an `if`, a loop or `?:`. |
| `What a switch chooses by` | The value in `switch (…)`. |
| `The position` / `The texel` | The argument of `.Sample(…)` / `.Load(…)`. |
| `The vector` | The vector being indexed. |
| `The value` / `This value` | Anything else: the right side of an assignment, a part of an expression. |

When the compiler meets something it did not expect, it says what it looked for: `Expected ‹what› here, not '‹token›'`, where `‹what›` is a piece of punctuation (`';'`, `')'`, `'}'` …), `a value`, `a name`, `a type`, `an attribute`, `the struct’s name`, `a field name`, `a parameter name`, `a semantic`, `a variable name` or `a field, a swizzle or a method`. The place marked is where it noticed — the mistake is usually just before it. When the file ends first, a missing piece of punctuation says `Expected ‹what› here, at the end of the file`, and a missing name just `Expected ‹what› here`.

A message ending `known before the node runs` (or `before the shader runs`) is about a value the compiler can work out itself: numbers written out, `static const` values, and arithmetic and built-in functions of them. Such a value is checked as it will be on the GPU, which refuses one it cannot hold (see [Refused when known before the node runs](functions.md#refused)). The same calculation on values only known as the node runs — an input, a setting, `uv` — is not checked, and gives whatever the GPU gives.

## Mistakes met most often {#common-mistakes}

Each block below is code with the mistake in it, followed by the message it gives.

**A missing semicolon.** The message marks the next statement: the `;` belongs at the end of the line before.

```hlsl body error="Expected ';' here, not 'return'"
float glow = uv.x * 2
return glow;
```

**A misspelt name.** Names are case-sensitive: `Uv` is not `uv`, `Smoothstep` is not `smoothstep`.

```hlsl body error="Nothing called Uv is declared here"
float r = length(Uv - 0.5);
```

**A vector where one number is wanted.** `if (uv > 0.5)` compares each component; say whether all or any must pass.

```hlsl body error="A condition is one true or false; use any(…) or all(…) for a vector"
if (uv > 0.5) return 1;
```

The fix: `if (all(uv > 0.5))`, or compare one component, `if (uv.x > 0.5)`.

**A longer vector kept in a shorter one.** Allowed, and warned of: it is usually a slip.

```hlsl body warning="The value of rgb is a float4 and only its first 3 components are used, as a float3"
float4 c = float4(uv, 0, 1);
float3 rgb = c;
```

The fix: say which components, `float3 rgb = c.rgb;`.

**A shorter vector where a longer one is wanted.**

```hlsl part error="The value returned is a float3, too short to be a float4; build it with float4(…)"
[Output("Out")] float4 Paint(float2 uv)
{
    float3 color = float3(uv, 0.5);
    return color;
}
```

The fix: `return float4(color, 1);`.

**Changing a setting.** Inputs, settings and constants are read-only; copy one into a variable to change it.

```hlsl part error="This cannot be assigned to: inputs, parameters and const values are read-only, and a swizzle cannot repeat a component"
[Param("Scale", 1, 10)] float Scale = 4;

[Output("Out")] float Bands(float2 uv)
{
    Scale = Scale * 2;
    return frac(uv.x * Scale);
}
```

**A function that does not always return.** The compiler does not follow which way an `if` will go: end the function with a `return`.

```hlsl part error="Half does not return a value on every way through it; end it with a return"
float Half(float x)
{
    if (x > 0.5) return 1;
}
```

**A missing break.** Every `case` with code but the last ends with `break` or `return`.

```hlsl body error="This case runs on into the next; end it with break, or put the labels together (case 1: case 2:)"
int band = (int)(uv.x * 3);
float v = 0;
switch (band)
{
    case 0: v = 0.2;
    case 1: v = 0.6; break;
    default: v = 1; break;
}
```

**Matrices multiplied with `*`.** `*` multiplies matrices element by element in other languages; here it is refused, and `mul` gives the matrix product.

```hlsl body error="Matrices are multiplied with mul(a, b); * between them is not the matrix product"
float2x2 turn = float2x2(0, -1, 1, 0);
float2x2 twice = turn * turn;
```

**A sum that has no answer, worked out before the node runs.**

```hlsl body error="sqrt of -1 has no answer: it takes 0 or more"
float root = sqrt(-1.0);
```

**A whole number past what an `int` holds.**

```hlsl body warning="3000000000 is past what an int holds, so as an int it becomes -1294967296; write (int)(…) if that is meant"
int seed = 3000000000;
```

The fix: `uint seed = 3000000000u;`.

**A texture read with a sampler.** A node's images carry their own edges and filtering, chosen on the node (see [Edges](how-a-node-runs.md#edges)).

```hlsl part error=".Sample takes 1 argument: .Sample(uv)"
[Input("Source")] Texture2D<float4> Source;

[Output("Out")] float4 Copy(float2 uv)
{
    return Source.Sample(uv, 0);
}
```

**A function the language does not have.** The message names the call; the [function reference](functions.md) lists what there is, and [Not available](functions.md#not-available) what to write instead.

```hlsl body error="There is no function called lerp3"
float3 mixed = lerp3(float3(1, 0, 0), float3(0, 0, 1), uv.x);
```

**Too much work in a loop.** See [Limits](limits.md) for how loops are counted.

```hlsl part error="The loops here take up to 4290 steps a pixel, past the 4096 a node may take in all; shorten them, or lower the maximum of a setting that bounds them"
[Input("Source")] Texture2D<float> Source;
[Param("Radius", 0, 32)] int Radius = 4;

[Output("Out")] float Box(float2 uv)
{
    float sum = 0;
    for (int y = -Radius; y <= Radius; y++)
        for (int x = -Radius; x <= Radius; x++)
            sum += Source.Sample(uv + float2(x, y) * TexelSize);
    return sum / ((2 * Radius + 1) * (2 * Radius + 1));
}
```

## Reading the code {#reading-the-code}

| Message | What it means and what to do |
| --- | --- |
| `This comment is never closed with */` | A `/*` comment runs to the end of the file. Close it. |
| `There is no #‹word›; did you mean #‹word›?` / `There is no #‹word›: a line that starts with # is one of ‹words›` | A `#` line other than `#if`, `#ifdef`, `#ifndef`, `#elif`, `#else`, `#endif`, `#define`, `#undef`, `#include`, `#error` and `#warning`. In an effect written in WGSL there are only the first six, and the message says so. |
| `This #if is never closed with #endif` | Close it, on a line of its own. |
| `There is no #if above for this ‹#elif or #else›` / `There is no #if above for this #endif to close` | An `#if` was taken away, or closed too early. |
| `This follows the #else of its #if, which is the last of its branches` | Put `#elif` before `#else`; there is one `#else` at most. |
| `This asks nothing: write what it is to hold for after it, as in #if RimLight` | The condition stands on the line of the `#if`. |
| `This asks of one name: #ifdef RimLight` | `#ifdef` takes a name alone; write a longer condition with `#if`. |
| `‹name› is no keyword or #define above this line; did you mean ‹name›?` | A `#if` asks of [keywords](keywords.md) and of names [defined](sharing-code.md#define) above it. A setting or a constant is not known until later. |
| `‹name› has no choice called "‹text›": it has ‹names›` | A choice is asked for by the name it was declared with. |
| `A choice's name stands beside what it is a choice of: Quality == "High"` | Text in a condition is only ever the name of a choice. |
| `A #if takes keywords, numbers, defined(Name), and ! && \|\| == != < > <= >= + - *` / `A #if has no ‹name›(); …` | Everything else, function calls included, is for the code itself. |
| `Expected the end of the line here, not '‹text›'` | Something follows the condition that is no part of it. |
| `An #include names shared code in quotes: #include "Noise"` | One name in quotes, and nothing after it on the line. |
| `There is no shared code called ‹name› in the project; did you mean ‹name›?` | The name is the one the Explorer shows, in any package of the project. Make it, import it, or fix the name. |
| `In ‹name›, line ‹n›: ‹message›` | A mistake in [shared code](sharing-code.md) that this source includes, told at the `#include`. Mend it there. |
| `Shared code has no [‹heading›]: the source that includes it says what it makes` | Take the `[Node]`, `[Effect]` or `[Shader]` away. |
| `A #define gives a name something to stand for: …` / `‹name›( is followed by the names of what it takes, each once, and a closing parenthesis: …` | See [Names that stand for something](sharing-code.md#define). |
| `A # in a #define, which would join words or make text of them, is not part of the language` | Write the name out. |
| `‹name› is defined already, as something else; #undef ‹name› first` | A name stands for one thing at a time. |
| `‹name› is a keyword, which is what it is set to; define another name` | A keyword's value is the user's to choose. |
| `‹name› takes ‹n› values, and is given ‹n›` | A name defined with values is given as many each time. |
| `This comes to more than ‹n› words once the names defined are written out` | Names that stand for others which stand for others grow fast. Make one of them a function. |
| `This takes one name: #undef SAMPLES` | `#undef` takes a name alone. |
| Any words after an `#error` or a `#warning` | Whoever wrote the code says them. |
| `This text is never closed with "` | Text in quotes must close on its line. |
| `Unexpected character '‹c›'` | A character the language has no use for, such as `@` or `$`. |
| `'‹text›' is not a number` | Letters run on after a number, as in `12abc` or `1.5x`. Put a space or an operator between, or fix the suffix (`f`, `h`, `u`, `l`). |
| `A hex number needs digits after 0x, like 0xFF` | `0x` with nothing after it. |
| `‹n› has a fraction or an exponent, so it cannot be a uint; leave out the u, or write a whole number` | `1.5u`: a `u` is for whole numbers. |
| `‹n› is too large for a float, whose largest is about 3.4e38` | Write a smaller number. |
| `‹n› is too large for 32 bits; the largest whole number is 4294967295 (0xFFFFFFFF)` | Whole numbers are 32 bits. Write it as a float (`1e10`) if a large value is meant. |
| `‹n› starts with 0, so it is read as octal, as in HLSL, and 8 and 9 are not octal digits; leave out the leading 0` | `09`: a leading 0 means octal. |
| `‹n› starts with 0, so it is read as octal, as in HLSL: it is ‹n›; leave out the leading 0 for ‹n›` (warning) | `017` is 15. Drop the 0 if you meant 17. |
| `Expected ‹what› here, not '‹token›'` | Something is missing before the place marked: most often a `;`, a `)` or a `}`. See [Reading a message](#reading-a-message) for what `‹what›` may be. |
| `Expected a value here, not '‹token›'` / `The file ends in the middle of an expression` | An expression is unfinished, as in `x = 1 + ;`. Also a list in braces given to a variable already declared: `a = { 1, 2 };`. |
| `Expected 'while' after the do loop's body` | A `do { … }` needs its `while (…);`. |
| `Expected 'case' or 'default' here` | Code inside a `switch` before its first `case`. |
| `discard has no meaning here: every pixel of a node is written; return the value it should have` | Return a value instead — `0` for nothing. Only a [material shader](material-shaders.md#holes) can cut its surface away. |
| `++ changes a variable, so it goes on a line of its own (x++;) rather than inside an expression` | Also `--`. Write `x++;` on its own, then use `x`. A `++` after a name inside an expression gives `Expected ';' here, not '++'`. |
| `This is nested more than 256 levels deep` | Brackets, blocks or operators nested past 256 levels: split the expression or the function. |
| `This is nested deeper than the GPU builds: 127 levels of blocks, ifs, loops and cases, an if or a loop counting as two. Move what is inside into a function of its own` | Blocks, `if`s, loops or `switch`es inside one another past what the GPU builds: about 40 `if`s or loops with braces, 60 `if`s without. Said at the statement that goes too deep. See [Other limits](limits.md#other-limits). |
| `This is deeper than the GPU reads: 128 levels of brackets, blocks and operators in a row, where a + b + c counts each +. Split it over several statements` | One expression too long or too deeply bracketed for the GPU: a sum of more than about 120 terms, say. Add it up over several statements: `float s = a + b; s += c + d;`. |
| `‹name› takes ‹n› parameters; the GPU takes at most 255 for a function` | Hand the function a `struct`, or fewer values. |
| `‹name› reads ‹n› settings and images, its own and those of the functions it calls; the GPU hands a pass at most 251` (or `a function of its parameters at most ‹n›`) | A pass, or a function, reading more settings and images than can be handed to it: give the node fewer, or read them in different passes. |
| `An array holds at most 65535 elements` | A larger array is not built by the GPU. |
| `‹name› would take ‹n› bytes, and the GPU keeps a value of at most 32768 in a function (8192 floats, 2048 float4): make it smaller` | A variable, a parameter or what a function returns — an array, or a `struct` — too large to keep. A `float3` takes the room of a `float4`. |
| `This array takes ‹n› bytes, and the GPU reads one by an index worked out as it runs only up to 32768 (8192 floats, 2048 float4): make it smaller` | A `static const` array of that size is read by indexes written out (`T[7]`), not by one a pixel works out (`T[i]`). |
| `This node is too large or too deeply built to read` / `This node could not be read: ‹reason›` | The file is too large or too deeply built to check. Split long expressions into variables and functions. |
| `Arrays go at most 6 deep, one inside another` | `float a[2][2][2][2][2][2][2];` has a size too many. |
| `An array holds numbers, vectors, matrices and structs, not ‹type›` | Images cannot be kept in an array: declare one input for each. |
| `An array’s size is written between its brackets: ‹name›[‹n›] for the ‹n› values given` / `An array’s size is written between its brackets, like ‹name›[4]` | `float a[] = { … }`: write the size, the number of values in the list. |

```hlsl body error="An array’s size is written between its brackets: weights[3] for the 3 values given"
float weights[] = { 0.25, 0.5, 0.25 };
float middle = weights[1];
```

The fix: `float weights[3] = { 0.25, 0.5, 0.25 };`.

## Declarations {#declarations}

| Message | What it means and what to do |
| --- | --- |
| `‹name› is a global without a role: mark it [Input], [Param], [Color], [Gradient], [Curve], [Toggle], [Option] or [Keyword], or make it static const` | Globals are inputs, settings or constants only. Move the variable into a function, or make it one of those. `static` or `uniform` alone does not make a constant. |
| `‹name› is declared twice` | Two globals — inputs, settings, constants — share a name, or one has the name of a built-in value (`Resolution`, `TexelSize`, `ImageSize`, `TexelStep`, `Iteration`, in an effect `Frame`, and in a material shader `Point`, `Object`, `Camera`, `Lights`, `Vertex` and `Time`). |
| `An [Input] is a Texture2D of float, float2, float3 or float4: Texture2D<float4> Source;` | `[Input]` goes on a texture (or a structure). |
| `A Texture2D holds float, float2, float3 or float4` | `Texture2D<int>` and the like: images hold floats. |
| `‹name› does not go on what is in the namespace ‹name›: a namespace holds functions, structs and constants for the rest of the source to use` | Declare settings, inputs, outputs and passes outside the braces of the `namespace`. |
| `There is no namespace called ‹name›` | `using namespace` of one that nothing is declared in. |
| `‹name› is a constant of two enums: write ‹name› or ‹name›` | Two enums have a constant of one name: say which, or write `enum class`. |
| `‹name› names no number: enum ‹name› { First, Second };` | An `enum` with nothing in its braces. |
| `The choices of a setting are counted from 0, and ‹name› is given a number of its own: …` | An `[Option]` of an `enum` shows its constants in their order, so none can be given another number. |
| `‹name› is a template: write ‹name›<T>, with a type for T` | Say what a template's `struct` is made for, wherever it is named. |
| `‹name› is a whole number written out, or a static const one` / `‹name› is a number, a vector, a matrix or a struct, not ‹type›` | What a template is made for is of another sort than it asks. |
| `A template is made for types and whole numbers: template<typename T, int Count>, not '‹word›'` | Write `typename` before a type's name, `int` or `uint` before a number's. |
| `[‹attribute›] does not go on a template: the function a pass calls is of one type` | Mark a function that calls the template. |
| `There is no type called ‹name›` | A misspelt type, a type the language does not have (`SamplerState`, `Texture3D`), or a `struct` used above its declaration — at the top of the file or inside a function. The variable is still declared, so its uses say nothing more. |
| `Matrices hold floats only, so there is no ‹type›; use a ‹type›, or an array of its rows, ‹type› m[‹n›]` | `int3x3`, `uint2x2`, `bool4x4`: write a `float3x3` and convert what you read from it, or keep the rows as an array, `int3 m[3]`. |
| `[‹attribute›] goes on ‹what›, and ‹name› is a ‹type›` | A setting attribute on the wrong type: `[Toggle]` on a `bool`, `[Option]` on an `int`, `[Color]` on a `float3` or `float4`, `[Param]` on a `float`, `int`, `uint` or a float vector. |
| `‹name› is a Gradient: mark it [Gradient("Label")], to be drawn in Properties` | A `Gradient` or a `Curve` is always a setting (see [Gradients and curves](syntax.md#drawn)). |
| `What a Gradient starts as is said in its attribute: …` | Write its stops, or a curve's points, after the label, and nothing after the name. |
| `A [Gradient] is given a place and a color for each of its stops, at most 12: …` / `Where a stop of the gradient is is a number written out, from 0 to 1, …` | A stop's place comes before its color: `0.5, float3(1, 0, 0)`. |
| `A [Curve] is given 2 to 16 points, each further right than the last, from 0 to 1: …` | The first point is at 0 and the last at 1. |
| `‹name› is a Gradient: read what it is somewhere along it, ‹name›.At(0.5)` / `A Gradient is read by where along it: ‹name›.At(0.5)` | It is no value by itself, and `At` is all it can be asked. |
| `A function reads a Gradient by its own name; leave out ‹name›` / `A struct cannot hold a Gradient; …` | Use the setting's name in the function: every function of the source can. |
| `There is no attribute called ‹name›; did you mean ‹name›?` | A misspelt attribute, such as `[Ouput("Out")]`. Without a near one, the message lists the attributes there are: `[numthreads]` is said as [`[Compute(Count = …)]`](material-shaders.md#compute). |
| `[‹attribute›] has no ‹name› =; did you mean ‹name› =?` / `[‹attribute›] has no ‹name› =: it takes ‹names›` / `[‹attribute›] has no ‹name› =: it takes no named arguments` | A named argument the attribute does not take, such as `Stpe =` for `Step =` (see [Attributes](syntax.md#attributes)). |
| `‹name› is no setting of this source; did you mean ‹name›?` | `When =` asks of a `[Toggle]`, an `[Option]` or a `[Keyword]` of the same source (see [Settings that show others](syntax.md#when)). |
| `‹name› is a number or a color, and When takes a [Toggle], …` / `This asks of no setting: When takes a [Toggle], …` / `When has no ‹function›(); …` | Ask of a switch or a choice, by its name and a comparison. |
| `When asks of one setting, and this asks of ‹name› and ‹name›: …` | Let the second be shown for the first, and this setting for the second: what hides one hides those under it. |
| `‹name› cannot say when it is shown itself` / `‹name› is shown by a setting that is shown by it, so neither might ever show` | Take `When =` off one of them. |
| `‹name› is Global, set by the render profile and not beside ‹name›: …` | Put the setting between `#if` and `#endif` instead. |
| `This never holds, whatever ‹name› is set to: …` / `This holds whatever ‹name› is set to: …` | Correct the condition, or leave `When =` out. |
| `[Option("Label", "First", "Second", …)] needs at least two choices` | Add choices after the label. |
| `What a keyword starts as is written out: true, false, or the number of a choice` | A keyword is known before anything else is, constants included. |
| `‹name› is Global, which a render profile sets; a custom node is drawn for no render profile, so its keywords are its own` | Take `Global = true` away. |
| `A custom node’s keywords can be set in 64 ways together at most, and these can in ‹n›: use a [Toggle] or an [Option] for what leaves nothing out` | See [What they cost](keywords.md#cost). |
| `‹name› is of one kind with some keywords and of another with others; give each a name of its own` | An input, an output or a setting declared in two branches of an `#if` is the same one, so it is of one type in both. |
| `The range ‹min›…‹max› is empty: the maximum must be above the minimum` | Swap or fix the `[Param]` range. A vector setting has one range for all its components, held to the same rule. |
| `A parameter’s starting value is a number written out` | A setting's value after `=` must be known before the node runs: a number, a constant above it, or arithmetic on them. |
| `Expected numbers written out here, like ‹example›` | A vector setting's, color's or input `Default`'s value must be numbers: one number for every component, or a constructor of as many numbers as it has — `float2(1, 0.5)`, `float3(1, 0.5, 0)` or `float4(1, 0.5, 0, 1)`, as the message shows. An input's `Default` takes one number or a `float4`, so its message says `like 0.5 or float4(1, 0.5, 0, 1)`. |
| `Expected a number written out here` | A `[Param]` minimum, maximum or `Step` must be a number or a constant. |
| `Expected text in quotes here` | A label, a choice, a category or a description must be text in quotes. |
| `‹name› is a type, so a function cannot be named it` | `half`, `float2` and the others: calling it would make a value of the type. Give the function another name. |
| `‹name› is const, so it needs a value where it is declared` | Give the constant a value with `=`. |
| `A static const is worked out before the node runs, so it cannot read an input or a parameter` | Compute the value inside the function that needs it instead. |
| `A static const can only use numbers, other static consts and built-in functions` | A constant cannot call a function of yours. |
| `‹name› is worked out as the node runs, so a static const cannot use it: call it in a function` | The editor's own functions, such as `luminance` and `noise`, and `f32tof16`; `inverse` and `f16tof32` of what is not known. |
| `An array’s size is a whole number written out, or a static const one` | Also said of a size of 0 or less, or a fraction. |

A setting, input or constant the compiler refused is still declared, as the type it was given, so the message is said where it is declared and not again at each use.

## Types and values {#types-and-values}

| Message | What it means and what to do |
| --- | --- |
| `Nothing called ‹name› is declared here` | A misspelt name, a variable used outside the block it was declared in, a constant used above its declaration, or a declaration the compiler could not read for an error above, such as a missing `;`. |
| `‹name› is a function: call it with (…)` | A function's name without parentheses. |
| `‹what› is a ‹type› and only its first ‹n› components are used, as a ‹type›` (warning) | A longer vector given where a shorter is wanted: allowed, and usually a mistake. Pick the components you mean with a swizzle (`c.rgb`) or a cast (`(float3)c`). |
| `‹what› is a ‹type›, too short to be a ‹type›; build it with ‹type›(…)` | A shorter vector where a longer is wanted: `float4(c, 1)`. |
| `‹what› is a ‹type›, and a ‹type› is needed here` | No conversion between the two: a texture, a matrix or a `struct` where something else is wanted. |
| `‹what› is a ‹type›, and a ‹type› is needed here: an array is not converted; copy it an element at a time` | An array given to one of the same length but another element type, `float a[2] = b;` for an `int b[2]`. Arrays are taken whole only as their own type: copy the elements one by one, `a[0] = b[0];`, and each converts as a number does. |
| `A ‹type› and a ‹type› cannot be used together here` | An operator or `?:` between values that do not meet, such as a `struct` and a number. |
| `A ‹type› and a ‹type› meet as ‹type›: the longer one is cut short` (warning) | Two vectors of different lengths in an operator. Make them one length. |
| `‹n› is past what an int holds, so as an int it becomes ‹n›; write (int)(…) if that is meant` (warning) | A whole number written out wraps round as an `int`. Use a `u` suffix or a float if the large value is meant. |
| `‹n› is past what 32 bits hold, so as a uint it becomes ‹n›; write (uint)(…) if that is meant` (warning) | The same, as a `uint`. |
| `A shift uses only the low 5 bits of its count, as in HLSL, so this shifts by ‹n›` (warning) | A shift by 32 or more written out. |
| `This shifts by ‹n›, and the GPU’s compiler refuses a shift by 32 or more known before the shader runs; HLSL shifts by its low 5 bits, ‹n›` | A shift by a constant (a `static const`, or arithmetic on one) of 32 or more. Shift by the smaller count the message gives if HLSL's meaning is wanted. |
| `‹n› << ‹n› shifts set bits out of the ‹type›, which the GPU’s compiler refuses when both are known before the shader runs; clear them first, (x & ‹mask›) << ‹n›` | A left shift of a constant by a constant that loses set bits (for an `int`, changes its sign). Clear the bits shifted out first, as the message shows. |
| `This divides by zero` / `This takes the remainder by zero` | A division or `%` by a zero known before the node runs — written out, a constant, or worked out from them, `sin(0.0)` too. For whole numbers it is an error whatever is divided (`i / 0`, `i %= ZERO`); for floats, when what is divided is known before the node runs too (`1.0 / 0.0`). |
| `This divides -2147483648 by -1, past what an int holds` / `This takes the remainder of -2147483648 by -1, …` | The one `int` division whose answer an `int` cannot hold, with both known before the node runs. |
| `‹n› is past what a float holds (about 3.4e38)` / `‹calculation› is past what a float holds (about 3.4e38)` | Arithmetic or a built-in function known before the node runs whose answer is past the largest float: `HUGE * 2` for a `static const float HUGE = 3e38`, `exp(100)`, `mul(M, v)` of constants. Numbers written out are worked out more precisely first, so the error comes where the answer has to become a `float` — kept in a variable, returned, handed to a function, built into a vector, matrix, `struct` or array, used as a texture's position, or multiplied with a matrix, or met with a value only known as the node runs — and `1e38 * 1e38 > 1` alone is fine, as is a call left alone (`exp(100);`). A function the GPU rounds its own way (`exp`, `pow`, `sinh`) is worked out before the node runs and judged by that answer, which is what the GPU is handed. A number of no type of its own is an error once it is past even what 64 bits hold (`exp(1000);`), without the hint. Whole numbers never overflow this way: `+`, `-` and `*` wrap round in 32 bits, and a float made a whole number is held to its range (`int(3e10)` is 2147483647), as on the GPU. |
| `‹calculation› is past what a float holds` / `‹calculation› is not a number` | Numbers written out whose sum, worked out more precisely, is infinite or has no value at all — `1e38 * 1e38 - 1e38 * 1e38` — even where it never becomes a `float`. |
| `A ‹type› has ‹n› components, and ‹n› were given` / `A ‹type› has ‹n› components, and something other than numbers was given` | A constructor given the wrong number of components: `float3(1, 2)`; or a matrix, texture or `struct` among them. A single number would spread. |
| `A ‹type› is built from ‹n› numbers or ‹n› rows of ‹n›` | A matrix constructor given neither all its numbers nor all its rows. |
| `‹struct› has ‹n› fields, and ‹n› values were given` | A `struct` constructor or list needs a value for every field, in order. |
| `The array has ‹n› elements, and ‹n› values were given` | An array's list in braces must fill it exactly. |
| `A list in braces can only set an array or struct where it is declared` | `{ … }` anywhere but a declaration's value. Use a constructor. |
| `A ‹type› cannot be built like this` | A type with no constructor, such as a texture. |
| `A ‹type› has no .‹name›: it has ‹n› components` | A swizzle names a component the vector does not have: `uv.z`. |
| `A ‹type› has no .‹name›` | Not a swizzle of `xyzw` or `rgba` (or one mixing the two), or a field of nothing: `uv.q`, `c.xg`, `M._m00`. |
| `‹struct› has no field ‹name›` | A misspelt field. |
| `A ‹type› cannot be indexed with [ ]` | Only arrays, vectors and matrices take `[i]`. |
| `Index ‹n› is outside the ‹type›: its elements are [0] to [‹n›]` | An index known before the node runs (written out, a constant, an element of a constant array, or worked out from them) past the end of an array (or a vector's components, or a matrix's rows), or below 0. |
| `A ‹type› cannot be negated` | A minus sign before a `bool` or a `struct`; use `!` for a `bool`. |
| `~ works on whole numbers (int, uint)` / `‹operator› works on whole numbers (int, uint)` | Bit operators on floats or `bool`s. Convert with `(int)` or `asuint(…)` first. |
| `‹operator› works on numbers and vectors, not a ‹type›` | Arithmetic on a texture or a `struct`. Read the texture first: `T.Sample(uv)`. |
| `Matrices are multiplied with mul(a, b); * between them is not the matrix product` | Use `mul(A, B)`. |
| `‹operator› cannot be used on a matrix here` | Matrices take `+` and `-` with a matrix of their shape, and `*` or `/` by a number. |
| `Text has no meaning in an expression; it goes in an attribute, like [Param("Label")]` | Text in quotes is for labels only. |

## Functions and calls {#functions-and-calls}

| Message | What it means and what to do |
| --- | --- |
| `There is no function called ‹name›` | A misspelt call, or an HLSL function the language does not have (see [Not available](functions.md#not-available)). Write it as a function of your own. |
| `‹name› takes ‹n› arguments, not ‹n›` | A built-in function given the wrong number of arguments. |
| `‹name› works on numbers and vectors, not a ‹type›` | A built-in function given a matrix, texture or `struct`. |
| `‹name› works on vectors, and this is a single number; …` / `‹name› works on vectors, and these are single numbers; …` | `normalize`, `dot`, `reflect` or `refract` with no vector among its arguments (for `refract`, neither the direction nor the normal is one). The message says what to write for single numbers. |
| `‹name› works on whole numbers (int, uint), not a ‹type›; …` | `countbits`, `reversebits`, `firstbithigh`, `firstbitlow` or `f16tof32` of a `float` or a `bool`. Read a float's bits with `asuint(x)`, or convert a `bool`. |
| `‹name› reads the 32 bits of an int, uint or float, and a ‹type› has none; convert it with (‹type›)x` | `asfloat`, `asint` or `asuint` of a `bool`. |
| `sign works on ints and floats, not a ‹type›: a uint is never below 0, so its sign is (x != 0)` | |
| `inverse of a matrix whose determinant is 0 has no answer: it flattens space, and nothing undoes that` | A matrix known before the node runs with a row that is made of the others, or of zeros. |
| `clamp’s low bound, ‹n›, is above its high bound, ‹n›; swap them` | Bounds known before the node runs the wrong way round, in any component of a vector. A `uint` clamp counts a negative bound as a uint, the largest there is. A bound a function the GPU rounds its own way gave is shown as `about ‹n›`. |
| `smoothstep’s edges are both ‹n›, so it divides by zero; for a hard step at ‹n›, write step(‹n›, x)` | Edges known before the node runs as one number, in any component, whatever `x` is. Edges only known as the node runs are not checked. |
| `‹name› of ‹n› has no answer: …` / `‹name› of about ‹n› has no answer: …` | `sqrt`, `rsqrt`, `log`, `log2`, `log10`, `asin`, `acos` or `rcp` of a number known before the node runs that it has no answer for — in any component of a vector, and read out of a constant array, matrix or `struct` too (`sqrt(W[0])` for a `static const float W[2] = { -1, 1 }`). `about` marks a number a function the GPU rounds its own way gave (`sqrt(sin(4.0))`, `acos(dot(a, b))`, `sqrt(determinant(M))`), as the compiler works it out and hands it to the GPU. One past the edge of `sqrt`, `asin` or `acos` only by the GPU's rounding — `acos` of a dot product of unit vectors that works out a hair above 1 — is taken as on the edge, and is no error; one past the edge of `log`, `rsqrt` or `rcp`, which have no answer at the edge itself, is. |
| `pow of ‹n› to the power ‹n› has no answer: …` | `pow` with both known before the node runs, of a base below 0, or of 0 to a power of 0 or less. For a whole power of a negative number, multiply it out; otherwise use `pow(abs(x), y)`. |
| `normalize of ‹type›(0, 0, 0) has no answer: a vector of length 0 has no direction; give it one that is not all zeros` | `normalize` of a vector known before the node runs to be all zeros. |
| `asfloat of ‹bits› is infinity, which the GPU’s compiler refuses in a value known before the shader runs; …` / `… is not a number, …` | `asfloat` of bits known before the node runs that are infinity (`0x7f800000`, `0xff800000`) or not a number (`0x7fc00000`): the GPU cannot hold either as a constant. Use the largest float, 3.4028235e38, for "infinite", and `isnan(x)` to test for not a number. |
| `No ‹name› takes (‹types›)` | No function of yours by that name takes arguments like these. Convert them, or add an overload. A `Texture2D` parameter takes images of its own element type only: a `Texture2D<float>` parameter does not take a `Texture2D<float4>` input. |
| `No ‹name› takes (‹types›): T is ‹type› by one and ‹type› by another` | Two things given to a template say its type is two types that do not meet. Convert one, or say it: `‹name›<float3>(…)`. |
| `Nothing ‹name› is given says what ‹T› is: write it, ‹name›<T>(…)` | No parameter is of that type: write it in the call. |
| `‹name› would be made for more than 256 types: …` | A template that calls itself, each time for another type. |
| `‹name›, before it, may be left out of a call, so ‹name› must have a value too: ‹name› = …` | Parameters with a value come last. |
| `What a parameter is when it is left out is of numbers and settings: it cannot call ‹name›` | Give it in the call instead. |
| `‹name› is what the function sets, so a call gives it a variable: it has no value of its own to start with` | An `out` or `inout` parameter has no `=`. |
| `‹name› is what a texture is read by; call the function something else` | A function in a `struct` named `Sample`, `Load` or another of a texture's. |
| `More than one ‹name› fits these arguments equally well; convert them to say which` | Two overloads fit as well as each other: `(int)x` or `(uint)x` decides. |
| `‹name› is already declared with these parameters` | Two functions with one name and the same parameter types. |
| `Two parameters are called ‹name›` | Rename one. |
| `‹name› is already declared in this block` | A variable declared twice in one block — or a variable with the name of one of the function's parameters. |
| `‹name› does not return a value on every way through it; end it with a return` | Some way through the function reaches its end. A `return` inside a loop, or in an `if` without an `else`, does not count: end the function with a `return`. |
| `This function returns a ‹type›; say which` | `return;` without a value. |
| `This function returns nothing (void), so return takes no value` | `return x;` in a `void` function. Write `return;`, or give the function a type. |
| `‹name› calls itself, directly or through another function; the GPU cannot recurse` | Rewrite the recursion as a loop. |
| `mul of a ‹type› by a ‹type›: the first's columns must match the second's rows` | Matrices of shapes that cannot be multiplied, in that order. |
| `transpose takes a matrix` / `determinant takes a square matrix` | |
| `A ‹type› has no methods; .‹method›(…) is for a Texture2D` | A method called on something that is not an image. |
| `A ‹texture› has no .‹method›: it has .Sample, …` | Use one of those named. A `TextureCube` is read by direction, so it has no `.Load`; `.Gather` and `.SampleCmp` are a `Texture2D`'s. |
| `.‹method› takes ‹n› argument(s): .‹method›(uv, …)` | Give it what stands in the brackets. No method takes a sampler. |
| `.GetDimensions of a ‹texture› takes (width, height) or (level, width, height, levels)` | Give it a variable for each, and the level first where you ask for one. Of a texture of slices, how many comes after the height. |
| `A Texture2D<‹type›> has no channel ‹n› to gather` | `.GatherGreen` needs a `float2` or more, `.GatherBlue` a `float3`, `.GatherAlpha` a `float4`. |
| `A Texture3D is a picture of a material shader’s own, [Texture]; the images of a node or an effect are each a Texture2D` | The same is said of a `Texture2DArray` and a `TextureCube`. |
| `ddx needs neighbouring pixels drawn at the same time, which a node does not have; sample the input one texel away instead` | Also `ddy`. Read `T.Sample(uv + float2(TexelSize, 0))` and take the difference. |
| `fwidth needs neighbouring pixels drawn at the same time, which a node does not have; sample the input one texel away instead` | The same for `fwidth`: sample the neighbours and add the differences' sizes. |
| `clip has no meaning here: every pixel of a node is written` | Return the value the pixel should have. |
| `tex2D is from an older HLSL; sample a Texture2D with its .Sample(uv)` | |

## Statements {#statements}

| Message | What it means and what to do |
| --- | --- |
| `This cannot be assigned to: inputs, parameters and const values are read-only, and a swizzle cannot repeat a component` | Copy the input, setting or constant into a variable and change that; or fix a swizzle such as `c.rr = …`. |
| `‹op› works on numbers` | `++` or `--` on a `bool` or a `struct`. |
| `Multiply matrices with mul(a, b); *= and /= on a matrix are not the matrix product` | Write `M = mul(M, N);`, or multiply by a number with `M = M * s;`. |
| `This does nothing: its value is not used` (warning) | An expression alone on a line that is not a call, such as `x + 1;`. Assign it, or remove it. |
| `A condition is one true or false; use any(…) or all(…) for a vector` | An `if` or loop condition that is a vector. A `?:` takes one between two vector answers of its size, and picks component by component; with single-number answers, it uses the vector's first component and warns. |
| `A variable cannot be void` | `void` is for functions that return nothing. |
| `A texture cannot be kept in a variable; use the input or pass by its own name` | Read the input or pass where it is needed, or hand it to a function as a `Texture2D` parameter. |
| `A structure cannot be kept in a variable; read the input’s fields where they are needed, like Input.‹field›` | |
| `This case runs on into the next; end it with break, or put the labels together (case 1: case 2:)` | Every case with code but the last ends with `break` or `return`. |
| `A case is a whole number written out, or a static const one` | A `case` label that is a variable or a setting. Use an `if` for those. |
| `This switch has a case for ‹n› already; each value can be one case only` | Two `case` labels of one value, marked at the second. A constant counts as the value it works out to, so `case 2:` and `case TWO:` of a `static const int TWO = 2` are one value; in a `switch` on a `uint`, so are `case -1:` and `case 4294967295u:`. Put the code of both under one label. |
| `This switch has a default already; it can have one only` | A second `default:`, marked there. |

```hlsl part error="This switch has a case for 2 already; each value can be one case only"
static const int TWO = 2;

[Output("Out")] float Bands(float2 uv)
{
    switch ((int)(uv.x * 4))
    {
        case 2: return 0.5;
        case TWO: return 1;
        default: return 0;
    }
}
```

## Passes and outputs {#passes-and-outputs}

| Message | What it means and what to do |
| --- | --- |
| `A node needs at least one [Output("Label")] function, giving what the node outputs` | Mark the function that draws the result `[Output("Out")]`. |
| `A pass returns float, float2, float3 or float4; ‹name› returns ‹type›` | Passes and outputs return one to four floats; convert an `int` with `float(…)`. |
| `A pass takes the pixel’s position, float2 uv, and nothing else` | A pass or output has one parameter, `float2 uv`, or none. Read settings by name instead of passing them. |
| `A pass cannot share its name with another function: ‹name›` | Passes cannot be overloaded; rename the other function. |
| `‹name› is the name of an input or parameter too` | Rename the pass or the input. |
| `‹name› reads ‹name›, which is drawn after it; passes are drawn in the order they are written` | Move the pass being read above the one reading it. Also said when a function the pass calls reads it. |
| `‹name› reads itself; only a repeating pass ([Pass(Repeat = …)]) can, to read its last round` | Add `Repeat`, or read another pass. A pass whose `Repeat` was refused is not told this as well. |
| `From = names a pass drawn before this one` | `From` must be the name of a pass above the repeating one. |
| `Repeat is a whole number of rounds, 1 or more` | |
| `Repeat is a number, or an int parameter of the node; ‹name› is neither` | `Repeat =` a number, a constant, or a setting's name: here it names an input, a pass or something else. Arithmetic on a setting says `what it is given is neither`; a name declared nowhere says `Nothing called ‹name› is declared here`. |
| `Repeat is a number, or an int parameter of the node; ‹name› is a ‹type›` | A setting that is not a whole number: make it an `int`. |
| `Size is for the passes of a render effect: those of a custom node are as large as the image it is asked for` | Remove `Size`. |
| `Repeat is for a pass that draws an image, and a material shader’s draws the mesh` / `Blend is for a material shader’s pass, which draws the mesh; here a pass draws an image` | The setting belongs to the other kind of pass. The same is said of `From` and `Size`, and of everything [a shader's pass](material-shaders.md#passes) can say. |
| `Expected the output’s name in quotes here` | `[Output(…)]` takes a label in quotes, or a structure's field such as `Wear.Edges`. |
| `‹name› reads ‹n› images in one pass: every graphics card binds 16, most bind more, and on one that binds fewer than ‹n› the node says so instead of drawing` (warning) | A pass reading more than 16 images at once — its inputs, the passes it reads, and those the functions it calls read. It runs on most cards; on a card that binds fewer, the node shows the message under [While the node runs](#while-the-node-runs). For a node that must work on every card, split the pass in two. |

```hlsl part error="Later reads Earlier, which is drawn after it; passes are drawn in the order they are written"
[Input("Source")] Texture2D<float> Source;

[Output("Out")] float Later(float2 uv)
{
    return Earlier.Sample(uv) * 2;
}

[Pass] float Earlier(float2 uv)
{
    return Source.Sample(uv);
}
```

The fix: move `Earlier` above `Later`.

## Structures {#structures}

| Message | What it means and what to do |
| --- | --- |
| `A struct with a Texture2D field is a structure, which holds Texture2D fields only; ‹name› is a ‹type›` | A `struct` mixing textures with other fields. Keep values and images in separate `struct`s. |
| `A struct cannot hold a structure; ‹name› is a ‹type›` | |
| `‹struct› has two fields called ‹name›` | |
| `A field of a structure takes [Field("Name")] only: the name it is shown by` | Any other attribute on a field, or an empty name. |
| `[‹attribute›] goes on a field of a structure, a struct of Texture2D fields only` | `[Field]` on a field of a plain `struct`. |
| `‹name› is a structure: mark it [Input("Label")] to take one, or [Output("Label")] to give one` | |
| `A structure is one wire: ‹name› cannot be an array, const, or given a value` | |
| `‹name› is a structure, not a value: read one of its fields, like ‹name›.‹field›` | A structure input used whole. |
| `‹name› is a structure, not a value: its fields are written by passes` | A structure output used as a value. |
| `‹name› is what the node outputs, written, not read: …` | A field of a structure output read as an input. Read it by the name of the function that draws it, as a pass. |
| `‹struct› has no field ‹name›; its fields are ‹fields›` | A misspelt field, in a read or in `[Output(…)]`. |
| `‹name› is a structure of images, which passes draw; it cannot be made in code` | A structure called like a constructor. |
| `A function cannot take a structure; give ‹name› one of its fields, a Texture2D, instead` | |
| `A function cannot return a structure; its fields are written by passes, [Output(Out.Field)]` | |
| `[Output(…)] is given the output’s name in quotes, or a field of a structure output: [Output(Worn.Height)]` | |
| `‹name› is not a structure the node outputs; declare one first: [Output("Label")] MyStructure ‹name›;` | `[Output(Name.Field)]` names no structure output. |
| `‹name›.‹field› is written by ‹name› already; one pass writes each field` | |
| `‹name›.‹field› is a ‹type›, so the pass writing it returns ‹type›; ‹name› returns ‹type›` | Return the field's element type: a `float` for a `Texture2D<float>`. |
| `Nothing writes ‹name›.‹field›: mark a pass for each field, like [Output(‹name›.‹field›)]` | Every field of a structure output needs a function to draw it. |

## Loops {#loops}

See [Limits](limits.md#loop-budget) for how loops are counted, and the [worked example](#common-mistakes) above.

| Message | What it means and what to do |
| --- | --- |
| `The loops here take up to ‹n› steps a pixel, past the 4096 a node may take in all; shorten them, or lower the maximum of a setting that bounds them` | The loops' known bounds allow more rounds than the budget. Lower a setting's maximum, split a square loop into two passes (see the [blur recipe](examples.md#blur)), or step further each round. |
| `The loops here do the work of up to ‹n› image reads a pixel, past the 32768 a node may do in all; shorten them, or do less each round` | The rounds fit, but what they do in all is past the work limit. Read fewer pixels a round, or fewer rounds. |
| `A round of the loops here does the work of up to ‹n› image reads, and a loop whose bound is not known before it runs may run all 4096 rounds: past the 32768 a pixel may do. Give it a bound the compiler can count, or do less each round` | A `while`, `do` or uncounted `for` with too much in each round. Turn it into a `for` up to a number, a constant or a setting. |

## What a source is {#kinds}

The folder a source is in says what it is, and so does the ending of its file. Its heading has to agree; a node may have none.

| Message | What it means and what to do |
| --- | --- |
| `A render effect starts with [Effect], which this source does not` / `A material shader starts with [Shader], which this source does not` | Head the source so, or, if it is a node, make a custom node and put the code in that. |
| `A source that starts with [Effect] is a render effect, not a custom node: it belongs in a .sstmfre file` | The same is said of a material shader in Custom Nodes. Make one of the kind it is, with **New** in the Explorer, and put the code in that; for a file, change its ending and import it again. |

## Render effects {#effects}

Said only of a source headed `[Effect]` (see [Writing your own render effects](render-effects.md)).

| Message | What it means and what to do |
| --- | --- |
| `A source is a [Node] or an [Effect], not both` | Keep the one it is: a node is used in graphs, a render effect in render profiles. |
| `An effect takes no inputs: it reads the frame, as Frame.Color, Frame.Depth and Frame.Normal` | Remove the `[Input]` and read `Frame` instead. |
| `An effect needs one [Output] function, giving what it leaves in the frame’s place` | Mark the function that gives the result `[Output]`. |
| `An effect has one [Output], and ‹name› is it; make ‹name› a [Pass]` | A frame is one image: the steps before it are passes. |
| `An effect gives one image, a float3 or a float4, not a structure` / `An effect’s output is a color, float3 or float4; ‹name› returns ‹type›` | Return a color. |
| `Over is "Light", before the camera’s exposure and the look, or "Picture", as it is shown` | `Over =` takes one of these two words, in quotes. |
| `This effect could do the work of ‹n› image reads for one pixel, and an effect may do 512, …` | An effect is drawn every frame. Shorten its loops, split a wide one into two passes, lower the top of the setting it ends on, or draw a pass [at half size](render-effects.md#pass-size). |
| `Size is how large the pass is drawn, beside the picture: "Full", "Half", "Quarter"` | `Size =` takes one of these three words, in quotes. |
| `‹name› is what the effect leaves, which is as large as the picture: make what is to be smaller a [Pass] of its own` | Take `Size` off the `[Output]`, and move its work into a pass that the output reads. |

## Material shaders {#material-shaders}

Said only of a source headed `[Shader]` (see [Writing your own material shaders](material-shaders.md)), but for the last two.

| Message | What it means and what to do |
| --- | --- |
| `A shader needs a [Fragment] function, which gives the color of each point: …` / `The pass “‹name›” has no [Fragment] function, which gives its color: …` | Write the function that draws a point: `[Fragment] float4 Draw() { … }`. |
| `The pass “‹name›” has one [Fragment], and ‹name› is it` | Take `[Fragment]` off the others and call them from it. The same is said of `[Vertex]`. |
| `A [Fragment] function takes nothing but the struct its [Vertex] gives: it reads Point, Object, Camera, Behind and Lights. Write ‹name›()` / `A [Vertex] function takes nothing: it reads Vertex, Triangle, Object and Camera. Write ‹name›()` | Remove its parameters. |
| `A [Fragment] function takes a struct its [Vertex] function gives, and reads the rest: Point, Object, Camera, Behind and Lights. ‹name› is ‹type›` | Remove the parameter, or put it in the `struct` the `[Vertex]` [hands on](material-shaders.md#handing-on). |
| `‹name› takes ‹struct›, which the [Vertex] function of its pass gives: …` | The pass has no `[Vertex]` function, or one that returns nothing or another `struct`. Have it return this one. |
| `‹name› is handed to ‹function›, which gives nothing back by it: leave out ‹out or inout›` | Remove the word. |
| `‹struct› is handed from the [Vertex] to the [Fragment], a vertex at a time, so it holds numbers and vectors: ‹field› is ‹type›` | Hand on the rows of a matrix or the items of an array as fields of their own. |
| `‹field› is ‹type›, and a triangle has nothing between two whole numbers: write nointerpolation before it, for each triangle to have that of its first corner` | Write it, or make the field a `float`. |
| `‹struct› is more than a [Vertex] hands on, which is 16 numbers, kept four together: …` | Hand on fewer, or make the fields of one kind: a lone `nointerpolation` field takes four. |
| `A [Fragment] function gives a color, float3, a color and an opacity, float4, or what the surface is made of, Layer; ‹name› returns ‹type›` | Return one of the three. |
| `‹name› gives a Layer, which each view lights: it reads no light itself. Give float4 to say what light leaves the surface` | It reads `Lights`, or calls `ambientLight`, `reflectedLight` or `simplePbrLight`. Say the surface in [layers](layers.md), or its light in a color, but not both in one pass. |
| `“‹name›” gives a Layer, which is a surface, there or not: only a color, float4, can be added to what is behind it or multiply it` | Take that `Blend` off the pass, or return a color. `"Alpha"` goes with layers. |
| `“‹name›” is of glass, which bends what is behind it, in every color: take Writes off it` | A pass whose layers have `glass` or `pane` in them is drawn into every color. |
| `‹name› may make ‹n› layers at a point, and a surface is made of 12 at most, each a gloss, a matte and so on: make fewer` / `‹name› may make ‹n› coats at a point, and a surface has 2 at most` | Make fewer. Two sides of an `if` count as the longer of them, and `#if` leaves out what is switched off. |
| `‹name› makes a layer, which a loop cannot: how many a surface is made of is known before it runs. …` | Mix the colors and roughnesses in the loop, and make one layer of them after it. |
| `film goes straight round the gloss, shine, metal or coat it is for: film(gloss(0.3), …)` | It changes how that one mirrors: write it round the call that makes it, before anything else is done with it. The same is said of `stretch`, and of `cloud` and `disperse`, which go round a `glass`. |
| `+ of a Layer takes none of what is here: …` / `* of a Layer takes one number, so much of it; color its light with tint(layer, color)` | See [Putting layers together](layers.md#together). |
| `A static const holds numbers, not a Layer: make ‹name› in a function` / `A struct cannot hold a Layer; keep ‹name› in a variable of its own` | A layer is kept in the variables of a function, one in each. |
| `A [Vertex] function gives nothing, or a struct for the [Fragment] to take: it assigns to the place of the vertex, as in Vertex.Position += Vertex.Normal * 0.1. Write void ‹name›()` | Make it `void`, and assign to `Vertex.Position` in place of the `return`. |
| `A [Vertex] function says how far it moves the mesh at most, in meters, for shadows and what is out of sight to be worked out by: [Vertex(Reach = 0.2)]` | Add `Reach`. The mesh is held to it, so make it as much as the settings can ask for. |
| `Reach is how far the mesh is moved at most, in meters: a number above 0, not ‹n›` | Write how far it can go. |
| `A [Vertex] function has no point to read: it moves the mesh, before anything of its surface is known. ‹name› does` | It reads `Point`, itself or in a function it calls. A vertex has `Vertex.UV`, `Vertex.Normal` and `Vertex.Position`, and both have `Object` and `Camera`. |
| `A [Vertex] function has nothing behind it to read: it moves the mesh, before anything is drawn. ‹name› does` | It reads `Behind`, itself or in a function it calls. Read it in the `[Fragment]`. |
| `A [Vertex] function has no scene to send a ray through: it moves the mesh a ray would meet, and traceRay is for a [Fragment] function. ‹name› does` / `A [Compute] function has no scene to send a ray through: traceRay is for a [Fragment] function. ‹name› does` | Send the [ray](material-shaders.md#rays) from the `[Fragment]`. |
| `A [Vertex] function has no light to read: it moves the mesh, before anything lights it. ‹name› does` | It reads `Lights`, or calls `ambientLight` or `reflectedLight`. What depends on light belongs in the `[Fragment]` function. |
| `A [Vertex] function moves the surface, and leaves all of it: cut it away, with discard or clip, in a [Fragment] function` | Move the `discard` or `clip` there. |
| `A [Vertex] function reads at most 8 maps, and ‹name› reads ‹n›` | Move the mesh by fewer, or put several numbers in one `float4`. |
| `“‹name›” is a map of directions, which says how the surface lies and not where it is: a [Vertex] function reads maps of colors and numbers` | Move the mesh by a map that holds a height. |
| `A [Fragment] function has no vertex to read: that is for a [Vertex] function to move. ‹name› does` | Read `Point` there. |
| `A [Fragment] function has no triangle to read: that is for a [Vertex] function to take elsewhere. ‹name› does` | It reads `Triangle`, itself or in a function it calls. Read it in the `[Vertex]`, and [hand it on](material-shaders.md#handing-on). |
| `ddx, ddy and fwidth compare a pixel with those beside it, and a [Vertex] function draws none: they are for a [Fragment] function` | Work it out in the `[Fragment]` function. |
| `ddx is of the pixel being drawn, and a static const is the same for all of them: call it in a function` | Move the call into a function. The same is said of `ddy` and `fwidth`. |
| `Only a [Vertex] function moves Vertex.Position` / `Only a [Vertex] function turns Vertex.Normal` / `Only a [Fragment] function moves Point.Position` | Move the line into that function; one it calls can return the place or the way. |
| `“‹name›” moves Point.Position, for its surface to hide what is past it from there: that is for a pass that is solid, and this one is seen through` | Take `Blend`, `Writes` or `Depth` off the pass, or leave [its place](material-shaders.md#own-depth) as it is. |
| `‹name› is a function the view calls: no other function does. Put what both need in a function of its own` | Do so, and call that from both. |
| `‹value› is as the scene has it: a shader reads it, and cannot change it` / `The lights are as the scene has them: a shader reads them, and cannot change them` | Copy it into a variable, and change that. |
| `A pass of a shader is a block with its functions inside: [Pass("Name")] { [Fragment] float4 Draw() { … } }` | A `[Pass]` stands before braces here, not before a function. See [Passes](material-shaders.md#passes). |
| `A pass has a name: [Pass("Outline")] { … }` / `Two passes are called “‹name›”` | Give each pass a name of its own. |
| `A shader has at most 8 passes: each draws the whole mesh again` | Remove one, or leave it out by a [keyword](keywords.md) while another is drawn. |
| `‹name› is of no pass: put it in the { } of the [Pass] it is of` | A shader with a `[Pass]` has each `[Fragment]` in one. A `[Vertex]` may stand outside, for the passes with none of their own. |
| `The passes have one between them, and ‹name› is it` | Two `[Vertex]` functions stand outside the passes. Put one in the pass it is of. |
| `“‹name›” would lie on the first pass, as both are the same mesh, in the same place: give it a function of its own that moves it off, …` | Add a `[Vertex]` function to the pass, or a `Depth` by which it is [seen past what hides it](material-shaders.md#depth). |
| `The first pass is the mesh itself, seen from its front or from both sides; one seen from its back goes after it` | Put the pass with `Sides = "Back"` after another. |
| `Blend is said by each [Pass] of a shader that has some, not by its [Shader]` | Move it into the pass's heading. The same is said of `Writes`, `Sides`, `Shadow`, `Depth`, `Hides`, `Marks`, `Where`, `Except`, `Subdivide`, `Smooth` and `Copies`. |
| `“‹name›” has each triangle ‹n› times in one place: give it a function that takes each elsewhere, …` | A pass with `Copies` needs a `[Vertex]` function that assigns to `Vertex.Position`, by [`Vertex.Copy`](material-shaders.md#triangles). |
| `Copies is how many times each triangle is there: a whole number from 1 to 64, not ‹n›` / `Subdivide is how many times the pass’s triangles are split in four: a whole number from 0 to 6, not ‹n›` | Write one in that range: a number, a `static const`, or a sum of them. |
| `Smooth is whether what is subdivided is rounded, and the pass subdivides nothing: say how often with Subdivide = 2` | Add `Subdivide`, or leave `Smooth` out. |
| `Writes is the colors the pass is drawn into, the letters of those of red, green and blue: "RGB", "RG", "B", or "None"` | Write the letters in that order, or `"None"` for a pass that is only in its shadow. |
| `“‹name›” is solid, and drawn before what would be behind it is known: Behind is for a pass that is seen through, by its Blend or its layers, that asks for lightBehind, or that is laid over the picture by its Depth` | The pass reads [`Behind`](material-shaders.md#behind). Give it a `Blend` such as `"Alpha"`. |
| `“‹name›” asks for the light from behind it, to stand in its place: lightBehind is for a pass that is solid, and what is behind this one shows already` | Take `Blend`, `Writes` or `Depth` off the pass; or take `lightBehind` out of it. |
| `“‹name›” is laid by Screen, which lets past what its color leaves, so its color is the same whatever lights it: read no light in it, or use Blend = "Add"` | Take what reads `Lights`, `ambientLight` or `reflectedLight` out of the pass, or lay it by `"Add"`. |
| `Blend is how the pass goes with what is behind it: "Opaque", "Dither", "Alpha", "Premultiplied", "Add", "Screen", "Multiply"` / `Sides is which sides the pass is seen from: "Both", "Front", "Back"` / `Depth is where the pass is seen: "Nearest", "Hidden", "Always"` / `Shadow is whether the pass casts one: true, false, or "Only" for a pass that is there for the shadow alone` / `Hides is whether of the see-through passes that say so the nearest alone is seen: true or false` | Write one of these after `Blend =`, `Sides =`, `Depth =` or `Shadow =` (see [How a pass is drawn](material-shaders.md#heading)). |
| `The first pass is the mesh itself, seen where nothing stands before it; one seen behind what does goes after it` | Put the pass with `Depth = "Hidden"` or `"Always"` after another. |
| `The first pass casts the shadow, and those after it are for the eye alone: Shadow = "Only" makes one the shadow in its place` | Take `Shadow` off, or put it on the first pass. |
| `The first pass is the mesh itself, and is seen; one that is there for the shadow alone goes after it` | Write the pass that is seen first, and the one with `Shadow = "Only"` after it. |
| `“‹name›” casts no shadow of its own, as another pass is there for that alone: take Shadow off it` | The first pass says nothing of its shadow where another pass is `Shadow = "Only"`. |
| `A pass that is for the shadow alone is in no picture: it has a Shadow, and may have Sides and Blend` | Take `Writes`, `Depth`, `Hides`, `Marks`, `Where` or `Except` off the pass with `Shadow = "Only"`. |
| `A pass that makes a mark is not drawn by others: all marks are made before anything is drawn by them. Give each a pass of its own` | Leave `Marks` on one pass, and put `Where` or `Except` on another. |
| `Marks is the mark the pass makes wherever it is seen, by its name in quotes: "Window"` | Write a name after `Marks =`. The same is said of `Where` and `Except`. |
| `[Map] goes on a float, float2, float3 or float4, and ‹name› is ‹type›` | Declare it as one of those. A whole number or a yes or no can be read from a `float`. |
| `A shader has at most 32 maps of one number; several can share one of more, as the parts of a float4` | Put several in one `float4`, or make those that are the same all over a surface settings, with `[Param]`. The same is said past 12 maps of a color and 8 of any other kind. |
| `Two maps are called “‹name›”: each is an output of the material’s, by its name` | Give one another name. |
| `Holds is what the numbers of the map are: "Color", "Normal", "Tangent", "Data"` | Write one of these after `Holds =`. |
| `As is which channel of OpenPBR’s or Simple PBR’s the map is, by its name on their Output, as in As = "Roughness"; none is called “‹name›”` | Write the name as it stands on the Output of one of those profiles. |
| `‹name› is one number, a float` / `‹name› is three numbers, a float3` | A map that stands for a [standard map](material-shaders.md#standard-channels) is as large as it is: declare it so, or leave `As` out. |
| `“‹name›” is the ‹name› already` | One map alone can be the material's Roughness, or any other of the standard maps. |
| `A map that holds a normal is a float3: float3 ‹name›;` (the same is said of a tangent) / `A map that holds a color is a float3, or a float4 with its opacity: float3 ‹name›;` | Declare it so, or leave `Holds` out. |
| `‹name› is there only as ‹name› is set; a map is an output of every material of the shader’s, however each sets its keywords: declare it outside the #if, and read it inside` | Move the `[Map]` out of the `#if`. |
| `[Texture] goes on a Texture2D of float, float2, float3 or float4, and ‹name› is ‹type›: Texture2D<float4> ‹name›;` | Declare it so. A single number is a setting, `[Param]`. |
| `A shader has at most 4 textures of its own; several gray ones can share one, as its red, green and blue` | Put several gray pictures in one, or let the material's nodes fill a [map](material-shaders.md#maps). |
| `A texture is chosen where the shader is used; what it is with none chosen is said as [Texture("…", Default = …)]` | Move the value after the `=` into `Default`. |
| `Holds is what the numbers of the texture are: "Color", "Data"` / `Edges is what is past the edges of the texture: "Repeat", "Hold"` / `Filter is how the texels of the texture are read: "Smooth", "Point"` | Write one of these after `Holds =`, `Edges =` or `Filter =`. |
| `The picture of a Texture3D holds its slices side by side: say how many, [Texture("…", Columns = 4, Rows = 4)]` | Count the slices across and down the picture, and say both. |
| `Columns and Rows are of a picture that holds slices, a Texture2DArray or a Texture3D, and ‹name› is a ‹texture›` | Leave them out, or declare it as one of those. |
| `Columns is how many slices the picture holds along it, a whole number from 1 to 64` | The same is said of `Rows`. |
| `A TextureCube is a picture of everything round a point, and has no edges to say anything of` | Leave `Edges` out. |
| `A shader takes no images as a node does: …` | Remove the `[Input]`. Declare a [map](material-shaders.md#maps) for the material's nodes to fill, or a [texture](material-shaders.md#textures) to choose a picture for. |
| `A shader draws no images: what a material of it gives is its [Map("Name")]s` | Remove the `[Output]`. |
| `‹name› says how many it holds: [Buffer(Count = 64)] RWStructuredBuffer<float> ‹name›;` / `Count is how many ‹name› holds: a whole number from 1, not ‹n›` | Write the count, a number or a `static const`. |
| `[Buffer] goes on a RWStructuredBuffer, and ‹name› is ‹type›: …` / `‹name› is a list already: say how many it holds, [Buffer(Count = 64)]` | Declare a [buffer](material-shaders.md#buffers) as the message has it. |
| `A buffer holds numbers, vectors, matrices and structs of those, and ‹type› is not kept: use an int, 1 for true` | Keep whole numbers in place of `bool`s. |
| `The buffers of this ‹shader or effect› take ‹n› MB together, and may take 16 MB: make one shorter` | Keep fewer places, or fewer numbers in each. |
| `A buffer is a material shader’s or a render effect’s, which keeps it from picture to picture; a node is worked out once` / `[Compute] works out what a material shader or a render effect keeps from picture to picture; a node is worked out once` | In a node, a [pass](../shader-language.md#passes) holds what is worked out before. |
| `A buffer is written by [Compute] functions, and read by the others. ‹name› writes to one` | Move what writes into a [`[Compute]` function](material-shaders.md#compute). |
| `Nothing writes to the buffers of this ‹shader or effect›: give it a function that does, …` / `‹name› has nothing to write to: declare a buffer, …` | A buffer and a `[Compute]` function go together. |
| `Which of ‹name› it is is one whole number, not an int2: of rows of 64, ‹name›[at.y * 64 + at.x]` | Work out one number from the column and the row. |
| `Count is how many places the function is run for: …` / `‹name› is run for ‹n› places, and may be for 1,048,576` | Write `Count =` as one whole number, or as an `int2` or `int3` of them, that come to no more than that. |
| `Size runs a function for every pixel of the picture a render effect is drawn over: a shader’s says how many places it is run for, Count = 64` | Write `Count =` in its place. |
| `‹name› is run for every pixel of a picture, by its Size, or for as many places as it counts, not both` | Leave one of them out. |
| `‹name› reads ‹pass›, which is drawn after it is run: each has its place as it is written, so put ‹name› below ‹pass›` | Do so: a [`[Compute]` function of an effect](render-effects.md#compute) reads the passes above it. |
| `‹name› is written after ‹pass›, the [Output], with which the effect is done: put it above` | Move the function up. |
| `A [Compute] function takes the place it is run for, and ‹name› is an int2: void ‹name›(int index)` / `A [Compute] function gives nothing, and writes to a buffer: …` | It takes an `int` for one count, and an `int2` or an `int3` for two or three. It is `void`. |
| `‹name› is run for the whole shader, not for a pass: put it outside every [Pass]` | Move the function out of the braces. |
| `A [Compute] function is run for the whole shader, and has no surface to read: it reads its settings, its textures, Camera, Time and Step. ‹name› does` | It reads `Point`, `Vertex`, `Object`, a map or a light, itself or in a function it calls. |
| `A [Fragment] function is run for a picture, not for a step: Step is for a [Compute] function. ‹name› does` (the same is said of a `[Vertex]` function) | Elsewhere there is `Time`. |
| `Steps is how many steps are run before the first picture: a whole number from 0 to 600, not ‹n›` / `Steps is how often the [Compute] functions run at each step are run before the first picture, and there are none` | Write one in that range, for a shader with a `[Compute]` function run at each step. |
| `InterlockedAdd changes a place of a buffer, as in InterlockedAdd(Hits[i], 1)` / `‹name› is added to in one go, by an Interlocked function, which is for an int or a uint: it holds ‹type›` | Hand it a place of a buffer of `int` or `uint`. A `float` can be kept as a whole number of thousandths. |
| `Another point may change this at the same time, as Interlocked functions are used on it: write InterlockedAdd in place of +=` | Do so. A plain `=` is allowed. |
| `Wave functions ask of the places a [Compute] function is run for side by side: they are for one of those` / `‹name› is for a [Compute] function, of a material shader or a render effect` | Move the call into one. A node has none. |
| `A source is a [Shader] or a [Node], not both` / `A source is a [Shader] or an [Effect], not both` | Keep the one it is. |
| `‹name› could do the work of ‹n› image reads at one point, and may do 256, …` | A shader is asked about every point in every frame. Shorten its loops, or lower the top of the setting they end on. |
| `[Fragment] is a material shader’s; head the source [Shader("Name")]` / `[Texture] is a material shader’s; a node or an effect takes an image as [Input("Name")] Texture2D<float4> Name;` | Said of a node or an effect with a `[Map]`, a `[Fragment]`, a `[Vertex]` or a `[Texture]`. |
| `A pass with a { } of its own is a material shader’s; here a pass is a function: …` | In a node or an effect, put `[Pass]` before the function. |

## While the node runs {#while-the-node-runs}

| Message | What it means and what to do |
| --- | --- |
| `Its loops ran out of their 4096 steps a pixel and stopped early, so part of the image may be unfinished. Shorten the loops, or lower the settings that bound them.` (warning, on the node and in its Properties) | A loop the compiler could not count ran the budget out at some pixel. The image is drawn, but those pixels stopped early. In a bake, nothing says so. |
| `This reads ‹n› images in one pass, and this graphics card takes ‹m› at most` | A pass reading more images at once — its inputs and the passes it reads — than the graphics card binds in one pass: 16 on every card, more on most. Nothing of the node is drawn, and a bake of it stops with the same words. Read fewer images in the pass: draw it as two passes that each read some of them, and a third that reads those two. |
| `The node's ‹name› pass could not be built for the GPU (‹reason›). This is a fault in SST Material Forge's compiler, not in your code; please report it with this function.` | The code passed every check but the GPU refused what it became. Please report it with the node's code (see [Troubleshooting](../troubleshooting.md)). Until it is fixed, writing the line the reason points at another way may get round it. |
