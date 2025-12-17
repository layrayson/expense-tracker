#!/usr/bin/env node

import { CLI } from "./cli";

const args = process.argv.slice(2);
CLI.run(args);
