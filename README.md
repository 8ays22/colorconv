# colorconv

Hex to RGB/HSL converter for the terminal. No deps, no config.

## Quick start

```sh
node --experimental-strip-types src/cli.ts 3366ff --to hsl
```

Output:

```text
hsl(225, 100%, 60%)
```

JSON mode:

```sh
node --experimental-strip-types src/cli.ts '#0f0' --to rgb --json
```

```json
{"hex":"00ff00","rgb":{"r":0,"g":255,"b":0}}
```

## Flags

| Flag | Value | Default | Notes |
| --- | --- | --- | --- |
| `--to` | `rgb` or `hsl` | `rgb` | Output format. |
| `--json` | none | off | Machine-readable object. |
| `--help` | none | off | Print usage and exit 0. |

Input accepts `#rgb`, `rgb`, `#rrggbb`, or `rrggbb`. Case is ignored.

## Exit codes

| Code | Meaning |
| --- | --- |
| `0` | Conversion printed. |
| `1` | Invalid hex color. |
| `2` | Bad arguments. |

## Examples

```text
$ node --experimental-strip-types src/cli.ts 3366ff --to rgb
rgb(51, 102, 255)

$ node --experimental-strip-types src/cli.ts '#f80' --to hsl
hsl(32, 100%, 50%)
```

## Tests

```sh
node --experimental-strip-types --test tests/*.test.ts
```

The suite covers shorthand hex, invalid input, RGB conversion, HSL rounding, and argument parsing.
