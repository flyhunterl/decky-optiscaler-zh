# Decky OptiScaler 简体中文版

[![Build](https://github.com/flyhunterl/decky-optiscaler-zh/actions/workflows/build.yml/badge.svg)](https://github.com/flyhunterl/decky-optiscaler-zh/actions/workflows/build.yml)
[![Latest release](https://img.shields.io/github/v/release/flyhunterl/decky-optiscaler-zh)](https://github.com/flyhunterl/decky-optiscaler-zh/releases/latest)


**我的 Steam Deck 插件库：[sd.llingfei.com](https://sd.llingfei.com/)**

## 关于本汉化版

本项目是 [Dragonk/decky-optiscaler](https://github.com/Dragonk/decky-optiscaler) 的**简体中文汉化版本**，原插件由 [danielcamilo1/decky-optiscaler](https://github.com/danielcamilo1/decky-optiscaler) 开发。本仓库由 [flyhunterl](https://github.com/flyhunterl) 维护中文界面，原项目与 OptiScaler 的功能及版权归各自作者所有。

汉化以 UI 展示层为范围，默认显示简体中文，覆盖按钮、标题、标签页、安装清单、提示、对话框及设置说明。缺少译文时自动回退英文。OptiScaler 后端名称（XeSS、FSR、DLSS、DLSSG、XeFG、OptiFG）、INI 键值、文件名和启动命令保持原样。

高级设置中由 `src/config/generatedSchema.ts` 自动生成的选项标签及说明、在线 wiki 正文和游戏日志暂保留原文。

## 当前版本：0.0.34 汉化版

已同步上游 0.0.34，保留默认简体中文，并兼容上游英文、波兰语翻译机制。内置 OptiScaler 与实时控制模块配套回退至 2026-11-16 nightly（10.0.0-pre1，1e568bb3），以避开 12 月 4 日核心导致的游戏崩溃；内置 FidelityFX 仍提供 FSR 4.1.2。

本次修复 SD 卡和跨盘路径、启动器识别失败后误选其他游戏目录，以及 EA、Amazon、GOG、Heroic、Nexus 的发现问题。高级配置与回退后的核心一致，共 323 项，继续保留原文。FSR 4.1.1 Lite Lossy／Exact 构建登记沿用上游实现，当前界面未新增对应选择入口。

**从 0.0.30／0.0.31 升级：先退出游戏，在对应游戏页面重新安装 OptiScaler，普通游戏再执行一次“重新安装实时控制”，然后启动游戏。** 仅替换 Decky 插件不会自动更新已放入游戏文件夹的核心。

**《星球大战：亡命之徒》例外：** 保持覆盖层和实时控制关闭，在游戏内选择 XeSS，由 OptiScaler 输出 FSR 4 Lite；FSR 3.1 可作手动回退。兼容配置会在启动时修复已记录的游戏目录，并在首次应用配置修订后保留后续手动超分选择。本汉化版还限制了独立“添加／重新安装实时控制”入口，避免重新启用该游戏会崩溃的 ASI，并提供中文原因提示。

## 下载与安装汉化版

1. 前往本仓库的 [Releases](https://github.com/flyhunterl/decky-optiscaler-zh/releases/latest)，下载 **`Decky OptiScaler zh.zip`**。GitHub 自动生成的 `Source code` 压缩包是源码，不是可安装插件。
2. 在 Decky Loader 设置中开启开发者模式，使用 **Install Plugin from URL** 并填入该 ZIP 资源的下载链接；也可解压到 `~/homebrew/plugins/`，然后重启 Decky Loader。
3. 打开插件即可使用简体中文界面。插件内部名称仍为 **Decky OptiScaler**。

汉化问题请提交到 [本仓库 Issues](https://github.com/flyhunterl/decky-optiscaler-zh/issues)。原项目的使用说明、功能介绍与致谢保留在下方。

## 汉化维护与验证

```sh
pnpm install
pnpm build
pnpm test
pnpm exec tsc --noEmit
node scripts/check-i18n.mjs
```

翻译集中在 `src/i18n/zh.ts`，运行时使用上游 `src/i18n.ts`，默认简体中文；源码使用英文原文作为 key，通过 `t()` 在显示时查找译文。新增文案优先沿用上游的 `{0}`、`{1}` 占位符和数组参数；旧版命名占位符仍兼容。合并上游更新后，检查新增 UI 文案和占位符；不要翻译后端标识符或修改自动生成配置。每修改一个文件，执行构建和测试，通过后继续。

## 上游项目说明（英文）

以下说明沿用上游文档；其中的功能开发、原作者支持链接与 AI 使用声明均属于上游项目。

A [Decky Loader](https://github.com/SteamDeckHomebrew/decky-loader) plugin that installs and
configures [OptiScaler](https://github.com/optiscaler/OptiScaler) per game from Game Mode
(SteamOS, Bazzite, whatever you run). Frame generation, upscaler overrides and the rest of
OptiScaler's settings, with a gamepad. The ones OptiScaler can change on the fly apply to the
running game; the rest say plainly that they take effect on the next launch.

OptiScaler v10.0.0-pre1 (nightly 2026-11-16) is bundled, together with the FidelityFX SDK
4.1.2 upscalers it reads (`amd_fidelityfx_upscaler_dx12.dll` and
`amd_fidelityfx_upscaler_vk.dll`, carrying the FSR 4 and FSR 4 INT8-Lite models), so
installing works offline and every game gets the same build.

This repository is a fork of Daniel Camilo's
[decky-optiscaler](https://github.com/danielcamilo1/decky-optiscaler), continued independently
for the Xbox Ally X.

> **Unofficial.** I am an independent developer with no connection to the OptiScaler project.
> This plugin is not made, endorsed or supported by them — it bundles their release and drives
> it from the Steam Deck UI. Please report problems with the plugin
> [here](https://github.com/flyhunterl/decky-optiscaler-zh/issues), not to the OptiScaler
> maintainers.

## What it does

- **Finds your games and the folder to install into.** Steam libraries from
  `libraryfolders.vdf` including the SD card, non-Steam shortcuts, and any folder you add as a
  custom library. OptiScaler has to sit next to the executable that creates the D3D device, so
  the plugin scores the candidates (Unreal's `Binaries/Win64`, Cyberpunk's `bin/x64`) and lets
  you override its pick. Shortcuts added by
  [NonSteamLaunchers](https://github.com/moraroy/NonSteamLaunchers) resolve too: their EXE is
  the launcher, not the game, so the plugin follows the launcher's URL argument — Epic, Battle.net,
  Ubisoft Connect, EA App, Amazon Games, GOG Galaxy, Heroic — to the game's own folder using the
  store's own records (Epic manifests, Ubisoft's registry installs, EA and Battle.net configs,
  GOG manifests), and merges its launch options with the shortcut's instead of
  replacing them. Unknown launch schemes never fall back to `Program Files`.
  Xodus Nexus (renamed Nexus Launcher in 0.5) works too: it is a
  native Linux AppImage, not a Proton prefix, so its shortcuts name the game by id
  and the plugin reads the launcher's own `launcher-state.json` to find the exact
  folder. Encrypted games run differently: Xodus starts them out of a temporary
  chain view it materializes next to the game's root folder, mirroring it by
  symlinks, and tears it down when the game exits — so anything installed
  into the game folder before launch, OptiScaler included, is visible to the
  game, but nothing added while it runs is. Its backend also scrubs
  `WINEDLLOVERRIDES` inherited from Steam's launch options — only the options
  configured inside Xodus reach the game, and Xodus already forces the
  native `dxgi.dll` its runtime loads from the view. The live panel offers
  `Check Xodus launch views`: run it while the game is up and it reads the
  view the executable actually started from — found next to the game's root,
  which may sit several levels above the folder the panel manages — reporting
  which of OptiScaler's files were linked into it and where they point. Live
  control follows the game in there too: status, log and commands are read
  from and written to the view's copy of the game folder, so an encrypted
  game is steered live like any other. The folder managed is the one the
  launcher's own state file says the game's executable runs from — package
  installs keep that executable encrypted, invisible to any folder scan —
  and a view the game's filesystem cannot hold lands in the system's
  temporary directory, which is searched too. Install live control with
  the game closed, then start it: a view only links what existed at launch.
- **Sets the game up from the wiki, online or not.** Your game is matched against the OptiScaler
  [Compatibility List](https://github.com/optiscaler/OptiScaler/wiki/Compatibility-List), with a
  search box to pin the right entry. A copy of the list ships with the plugin and the last
  download is cached, so answers come from disk at once and the refresh runs behind them. Setup
  is then a checklist — install the DLL under the filename the entry names, write the launch
  options, apply the settings it lists — and every line says which wiki field it came from
  before anything is written. Anything the plugin couldn't place is shown to you rather than
  guessed at, including the games that need
  [REFramework](https://github.com/praydog/REFramework) installed first.
- **Basic or Advanced settings.** Basic is a handful of controls (frame generation on/off, which
  generator, 2X/3X/4X, which upscaler), each driving several INI keys at once. Advanced gives
  you all 324 settings across 37 sections, generated from the comments in `OptiScaler.ini` so
  they match the shipped build. Edits keep every comment in the file, and names are the
  overlay's own.
- **FSR 4 Lite on Steam Deck.** Every install writes the v10 switches that reach FSR 4 on
  RDNA 2 — `Fsr4GpuSupport=4` (INT8, "can enable it on unsupported GPUs") and `Fsr4Model=3`
  (INT8 Lite, the smaller model meant for APUs) — using the FidelityFX SDK upscalers shipped
  in the payload, so there is nothing to download. **FSR 4 Lite — Steam Deck** in Basic settings (re)applies
  them; **FSR 4** is the native-detection choice for RDNA 3/4. See
  [Steam Deck FSR 4](docs/steam-deck-fsr4.md) for verification, rollback, and limitations.
- **Per-game compatibility profiles where a default hook would crash.** Star Wars Outlaws
  crashes on OptiScaler's Vulkan overlay (`MenuOverlayVk::CreateSwapchain`) and on the live
  ASI, so an install next to `Outlaws.exe` turns the overlay and ASI loading off and skips the
  ASI. It keeps **FSR 4.1.2 INT8 Lite** (`Fsr4GpuSupport=4`, `Fsr4Model=3`,
  `UpscalerIndex=0`, watermark on) fed by the game's **XeSS** input; spoofing, fakenvapi and
  the Agility SDK upgrade are off too. FSR 3.1 is a manual fallback if the FSR 4 path faults.
  The profile is keyed by the executable, not the folder, and its crash-safety keys are
  re-applied when the plugin starts.
- **Changes settings while you play.** A small ASI plugin can apply frame generation, the
  FidelityFX FG version, the upscaler and the FSR 4 model immediately from the Quick Access
  panel — next to what the game actually ended up running and, with frame generation on, both
  frame rates. The ASI is built from `asi/` against the same OptiScaler release the plugin
  bundles (v10 here) and validates OptiScaler's in-memory layout before it writes anything, so
  a release it does not recognise reports live control as unavailable rather than guessing.
  See [Live in-game control](#live-in-game-control).
- **Doesn't lose your files, or your launch options.** Anything an install would overwrite is
  moved into `decky_optiscaler_backup_files/` and put back on uninstall. The launch options the
  game had beforehand are kept the same way, so removing OptiScaler can offer to restore them
  rather than clearing a field it never owned.
- **Odds and ends.** `OptiScaler.log` is parsed for the backend that got created, the GPU and
  the Proton version. [OptiPatcher](https://github.com/optiscaler/OptiPatcher) is bundled. An
  **OptiScaler Settings** entry is added to the game's Steam library context menu.

## Screenshots

<img src="assets/quick-access-live-tiles.jpg" alt="The Quick Access panel over a running game, showing base and frame-generated frame rates side by side, frame generation on, and FSR 4.1.1 as the upscaler" />

Over the running game: what it renders, what reaches the screen, and the exact
FSR version it ended up with — above the controls that change them.

| | |
|---|---|
| <img src="assets/library-context-menu.jpg" alt="The Steam library context menu with an OptiScaler Settings entry" /> | <img src="assets/setup-checklist.jpg" alt="The setup checklist for a game matched on the OptiScaler wiki" /> |
| **OptiScaler Settings** in the game's library context menu. | Setup is a checklist, and it says what it will write before it writes it. |
| <img src="assets/quick-access-frame-generation.jpg" alt="The Quick Access panel showing the frame generation toggle, the in-game state and the frame rate" /> | <img src="assets/quick-access-upscaler.jpg" alt="The Quick Access panel showing the upscaler override and the FG method the wiki recommends" /> |
| Frame generation, the FidelityFX FG version and the live frame rate, over the running game. | The upscaler applies live too; what doesn't is under **Needs a restart**, with the wiki's recommendation under it. |

## Installing

Grab `Decky OptiScaler zh.zip` from the
[latest release of this Chinese fork](https://github.com/flyhunterl/decky-optiscaler-zh/releases/latest), then either:

- In Game Mode, open Decky's settings, turn on **Developer mode**, and use
  **Install Plugin from URL** with the zip's download link; or
- unpack the zip into `~/homebrew/plugins/` and restart Decky Loader.

Every release bundles OptiScaler itself, so there is nothing else to download.
See the [changelog](CHANGELOG.md) for what changed.

## Live in-game control

OptiScaler reads its INI once, at startup — no file watcher, no IPC — and its overlay gets away
with live changes only because it *is* the game process. So the plugin ships a small ASI plugin
that OptiScaler loads into the game and that makes the same writes the overlay makes. It is
compiled from `asi/` against the bundled OptiScaler release — v10 — and every offset it computes
into OptiScaler's `Config` and `State` is checked against what is actually there before it writes,
so an unrecognised release leaves live control reporting itself unavailable instead of writing
into the wrong object. That is what lets the Quick Access panel change, mid-game:

- **Frame generation** — `Config::FGEnabled`, read every frame.
- **Upscaler** — the backend id into `State::newBackend`, then every entry of
  `State::changeBackend` marked. The overlay's "Change Upscaler" in full. v10's ids are `ffx`
  and `ffx_12` where 0.9.4 used `fsr31` and `fsr31_12`; both spellings are accepted.
- **FidelityFX FG version** — `Config::FfxFGIndex`, then `State::fgChanged` and
  `State::scChanged`, so the generator's context is destroyed and rebuilt on the new index. The
  versions offered are the ones the SDK reported to *that* game.
- **FSR version** — `Config::FfxUpscalerIndex` plus the same feature rebuild. One backend id
  covers every FSR from 2.3.4 to 4.1.2, so the exact version comes from the list the running
  game reported — the same one its overlay names in the title bar. v10 keeps a separate list per
  graphics API, so the plugin reads the Dx12 one and falls back to Vulkan.
- **FSR 4 model** — `Config::Fsr4GpuSupport` and `Config::Fsr4Model`, the two v10 enums behind
  the FSR 4 Lite switch.

It also reads out both frame rates: what the game renders next to what reaches the screen, and
says when the generator is switched on but not actually inserting frames.

## Steam launch options

Proton loads its own `dxgi.dll` unless you tell it not to, so the proxy needs an override:

```
WINEDLLOVERRIDES="dxgi=n,b" %command%
```

Setup shows the exact string for the filename you picked and can write it for you.
`OptiScaler.asi` installs don't need it.

Whatever Steam was passing beforehand is recorded next to the install, so removing OptiScaler
asks what to do with the field: restore exactly what was there, remove only the OptiScaler
override, or leave it alone. The answer can be remembered; **Settings** on the main page lists
remembered answers and takes them back.

## Requirements

- Decky Loader
- One of `7z`, `7zz`, `7za`, `7zr` or `bsdtar` to unpack the bundled release. SteamOS has both
  p7zip and bsdtar. It runs once, on first install.

## Building

```sh
pnpm install
python3 scripts/generate_schema.py   # option metadata, from the reference INI
python3 scripts/fetch_compat_seed.py # refresh the bundled compatibility list
./asi/build.sh                       # live-control ASI -> bin/ (needs zig)
pnpm build
python3 scripts/package.py           # -> out/Decky OptiScaler.zip
```

`asi/build.sh` cross-compiles a Windows x64 DLL with `zig cc`, so you don't need MSVC or a
Windows machine; `brew install zig` is the only prerequisite. It regenerates
`asi/generated/config_mirror.h` from the OptiScaler headers in `asi/optiscaler_ref/` first, so
that mirror is always the layout the ASI was built against. Packaging without the ASI works
fine, live control just reports itself as unavailable.

Tests:

```sh
python3 scripts/selftest.py                          # backend, against a synthetic library
HARNESS=run.tsx node testharness/build-and-run.mjs    # renders the UI headlessly
HARNESS=all-options.tsx node testharness/build-and-run.mjs
```

## Credits

This is an unofficial, independently developed plugin. It is not affiliated with, endorsed by or
supported by the OptiScaler project or any of the projects below; all it does is package and
drive their work.

- [decky-optiscaler](https://github.com/danielcamilo1/decky-optiscaler) — Daniel Camilo's
  original plugin this fork builds on.
- [OptiScaler](https://github.com/optiscaler/OptiScaler) and its wiki contributors.
- [Decky Framegen](https://github.com/xXJSONDeruloXx/Decky-Framegen) — reference for how
  OptiScaler is deployed into a game folder on Linux.
- [Decky LSFG-VK](https://github.com/xXJSONDeruloXx/decky-lsfg-vk) — reference for the
  configuration-driven plugin UI.

## AI disclosure

The original plugin was built with heavy use of AI, with Claude Opus 5 as the model mainly
used for its development. Development of the Dragonk fork also leans on AI, mainly through
Mistral Vibe (Mistral AI). Design decisions, review and manual testing for that fork are
the upstream maintainer's, who reports testing on an Xbox Ally X running SteamOS.


## 赞赏汉化维护

如果这个汉化版本对你有帮助，欢迎自愿赞赏，支持后续汉化与维护。感谢支持！

<img src="assets/appreciation-code.png" alt="flynn 的赞赏码" width="320" />
