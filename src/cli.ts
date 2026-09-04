import {
  ColorError,
  convertHex,
  normalizeHex,
  parseHex,
  rgbToHsl,
  type Target,
} from "./color.ts";

type CliOptions = {
  hex: string;
  target: Target;
  json: boolean;
  help: boolean;
};

class UsageError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "UsageError";
  }
}

const USAGE = `usage: colorconv <hex> [--to rgb|hsl] [--json]

examples:
  colorconv 3366ff --to hsl
  colorconv "#0f0" --to rgb --json`;

export function parseArgs(argv: string[]): CliOptions {
  let hex = "";
  let target: Target = "rgb";
  let json = false;
  let help = false;

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];

    if (arg === "--help" || arg === "-h") {
      help = true;
      continue;
    }

    if (arg === "--json") {
      json = true;
      continue;
    }

    if (arg === "--to") {
      const value = argv[index + 1];
      if (value !== "rgb" && value !== "hsl") {
        throw new UsageError("--to needs rgb or hsl");
      }
      target = value;
      index += 1;
      continue;
    }

    if (arg.startsWith("-")) {
      throw new UsageError(`unknown flag: ${arg}`);
    }

    if (hex !== "") {
      throw new UsageError("only one color argument is allowed");
    }

    hex = arg;
  }

  if (!help && hex === "") {
    throw new UsageError("missing hex color");
  }

  return { hex, target, json, help };
}

export function main(argv: string[]): number {
  try {
    const options = parseArgs(argv);

    if (options.help) {
      console.log(USAGE);
      return 0;
    }

    const rgb = parseHex(options.hex);

    if (options.json) {
      const payload =
        options.target === "rgb"
          ? { hex: normalizeHex(options.hex), rgb }
          : { hex: normalizeHex(options.hex), hsl: rgbToHsl(rgb) };
      console.log(JSON.stringify(payload));
    } else {
      console.log(convertHex(options.hex, options.target));
    }

    return 0;
  } catch (error) {
    if (error instanceof UsageError) {
      console.error(`colorconv: ${error.message}`);
      console.error(USAGE);
      return 2;
    }

    if (error instanceof ColorError) {
      console.error(`colorconv: ${error.message}`);
      return 1;
    }

    const message = error instanceof Error ? error.message : String(error);
    console.error(`colorconv: ${message}`);
    return 1;
  }
}

const entry = process.argv[1] ?? "";
if (entry.endsWith("cli.ts") || entry.endsWith("cli.js")) {
  process.exitCode = main(process.argv.slice(2));
}
