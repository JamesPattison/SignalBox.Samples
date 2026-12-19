// Repacks @pattisoft/signalbox-web-provider from the sibling repository into vendor/, standing in for GitHub Packages
// until a remote exists (decisions P4). Run after checking out the provider version you want; then update the
// dependency line in react-app/ and angular-app/ if the version changed, and run `npm install`.
import { execFileSync } from 'node:child_process';
import { readdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const provider = resolve(import.meta.dirname, '..', '..', 'WebProvider');
const vendor = resolve(import.meta.dirname, '..', 'vendor');
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const run = (args, cwd) => execFileSync(npm, args, { cwd, stdio: 'inherit', shell: process.platform === 'win32' });

for (const file of readdirSync(vendor).filter((name) => name.endsWith('.tgz'))) {
  rmSync(resolve(vendor, file));
}

run(['ci'], provider);
run(['run', 'build'], provider);
run(['pack', '--pack-destination', vendor], provider);
console.log(`Packed into vendor/: ${readdirSync(vendor).filter((name) => name.endsWith('.tgz')).join(', ')}`);
