// Coffee CLI
// Prints one coffee-themed line, optionally shouted.

'use strict';

const LINE = 'Coffee.';
const KNOWN_FLAGS = new Set(['--shout', '--help']);

function renderLine(shout) {
  if (shout) {
    return LINE.toUpperCase();
  }
  return LINE;
}

function usage() {
  return 'Usage: node main.ts [--shout] [--help]';
}

function parseArgs(argv) {
  const flags = new Set();
  let optionsEnded = false;

  for (const arg of argv) {
    if (optionsEnded) {
      throw new Error(`Unexpected argument: ${arg}`);
    }
    if (arg === '--') {
      optionsEnded = true;
      continue;
    }
    if (!arg.startsWith('--')) {
      throw new Error(`Unexpected argument: ${arg}`);
    }
    if (!KNOWN_FLAGS.has(arg)) {
      throw new Error(`Unknown flag: ${arg}`);
    }
    flags.add(arg);
  }

  return flags;
}

let parsedFlags = new Set();

function hasFlag(flag) {
  return parsedFlags.has(flag);
}

function main() {
  try {
    parsedFlags = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    console.error(usage());
    process.exitCode = 1;
    return;
  }

  if (hasFlag('--help')) {
    console.error(usage());
    return;
  }

  console.log(renderLine(hasFlag('--shout')));
}

main();
