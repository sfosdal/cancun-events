#!/usr/bin/env node
import './failures.mjs';
import { build } from './build.mjs';

await build({
  feedUrl: 'https://cancun.here.events/events.json',
  archiveUrl: 'https://raw.githubusercontent.com/sfosdal/cancun-events/archive/events-archive.json',
});
