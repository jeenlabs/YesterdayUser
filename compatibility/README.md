# Independent compatibility runs

These are local experiments on historical versions. The projects did not participate in the tests. All input was synthetic. The [measured results](results.json) include UI values, browser errors and the TodoMVC storage counts. Open [the report](../site/compatibility.html) locally or via the product site for the 18 screenshots.

## Design

Each application starts in a fresh browser context. The first two runs reload each build against itself. The third swaps the old build for the new one at the same browser origin. Only the application files change. The comparison uses ordered visible strings. No backend, real user session or production site is involved.

| Application | Old control | New control | Upgrade and reload |
| --- | --- | --- | --- |
| TodoMVC Vanilla JS | 2 tasks | 2 tasks | 0 visible, 2 still stored |
| IT-Tools | Français | Français | Français at both checkpoints |

### TodoMVC

The [older store](https://github.com/tastejs/todomvc/blob/604a76c50a06bf9b1695db6d506aaa87bc9b0a0f/examples/vanillajs/js/store.js) initializes a wrapper object containing a todos array. The [later store](https://github.com/tastejs/todomvc/blob/25a9e31eb32db752d959df18e4d214295a2875e8/examples/vanillajs/js/store.js) expects a plain array under the same key. Across these revisions the UI raised `data.forEach is not a function` after the upgrade and reload. We separately counted the two entries in browser storage. This demonstrates a rendering compatibility problem, not permanent deletion.

### IT-Tools

The language selector was set to French. It kept its visible selection across releases [May](https://github.com/CorentinTh/it-tools/releases/tag/v2024.5.13-a0bc346) and [October](https://github.com/CorentinTh/it-tools/releases/tag/v2024.10.22-7ca5933). This check covers only the selected language.

## Repeat

Install the main project dependencies and browser as described in the [README](../README.md). Use a fresh temporary folder outside the repository. The following PowerShell commands require curl, npm and internet access. Review third-party code before running. Only use synthetic input.

```powershell
$apps = Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid())
New-Item -ItemType Directory $apps
foreach ($rev in @('604a76c50a06bf9b1695db6d506aaa87bc9b0a0f','25a9e31eb32db752d959df18e4d214295a2875e8')) {
  $dir = Join-Path $apps ('todo-' + $rev.Substring(0,7))
  New-Item -ItemType Directory -Force "$dir/js"
  foreach ($file in @('index.html','js/helpers.js','js/store.js','js/model.js','js/template.js','js/view.js','js/controller.js','js/app.js')) {
    curl.exe -fsSL "https://raw.githubusercontent.com/tastejs/todomvc/$rev/examples/vanillajs/$file" -o "$dir/$file"
    if ($LASTEXITCODE) { throw $file }
  }
  npm.cmd install --prefix $dir --ignore-scripts --no-audit --no-fund todomvc-common@1.0.5 todomvc-app-css@2.4.3
  if ($LASTEXITCODE) { throw 'Dependency setup failed' }
}
$versions = @{
  '2024.5.13-a0bc346'='9EA712C7FEC17663AD89BFEAF976477B610D0B9E1D713A6056C15069AC926493'
  '2024.10.22-7ca5933'='EEF276D675DB6053BDC65CD8482A566785561C70EED5035A0E05B0E627B0989D'
}
foreach ($v in $versions.Keys) {
  $zip = "$apps/it-tools-$v.zip"
  curl.exe -fsSL "https://github.com/CorentinTh/it-tools/releases/download/v$v/it-tools-$v.zip" -o $zip
  if ($LASTEXITCODE -or (Get-FileHash $zip).Hash -ne $versions[$v]) { throw 'Unexpected archive' }
  Expand-Archive $zip "$apps/it-$v"
}
node compatibility/run.mjs $apps
```

The runner exits successfully when it reproduces the expected failure and five passes. Find the report and results.json under artifacts/. The external applications and their dependencies are not bundled.
