// Repacks the .NET server SDK (Pattisoft.Signalbox.Server, from ../DotnetSdk) and its engine
// (Pattisoft.Signalbox.Evaluation, from ../Api) into vendor/, standing in for a NuGet feed until a remote exists.
// Run after checking out the SDK version you want; if the version changed, update Directory.Packages.props in dotnet-api/.
import { execFileSync } from 'node:child_process';
import { readdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const vendor = resolve(root, 'vendor');
const run = (args, cwd) => execFileSync('dotnet', args, { cwd, stdio: 'inherit' });

for (const file of readdirSync(vendor).filter((name) => name.endsWith('.nupkg'))) {
  rmSync(resolve(vendor, file));
}

run(['pack', resolve(root, '..', 'Api', 'Signalbox.Evaluation'), '-c', 'Release', '-o', vendor], root);
run(['pack', resolve(root, '..', 'DotnetSdk', 'Pattisoft.Signalbox.Server'), '-c', 'Release', '-o', vendor], root);

// The restore cache keeps an old package under the same version: drop these two so the new ones are used.
const globalPackages = execFileSync('dotnet', ['nuget', 'locals', 'global-packages', '--list'], { encoding: 'utf8' }).replace(/^global-packages:\s*/, '').trim();
for (const id of ['pattisoft.signalbox.evaluation', 'pattisoft.signalbox.server']) {
  rmSync(resolve(globalPackages, id), { recursive: true, force: true });
}

run(['restore', 'DotnetApi.slnx'], resolve(root, 'dotnet-api'));
console.log(`Packed into vendor/: ${readdirSync(vendor).filter((name) => name.endsWith('.nupkg')).join(', ')}`);
