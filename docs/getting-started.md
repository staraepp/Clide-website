# Getting started

clide is a native macOS app: Rust (Tauri) owns the microphone, global
shortcut, provider requests, Accessibility insertion, credentials, and SQLite.
React renders the UI only.

## Download

- **macOS 2.1.4:** [Apple Silicon DMG](https://github.com/staraepp/clide_stt/releases/download/v2.1.4/clide_2.1.4_aarch64.dmg), for macOS 13 and later. The 17,350,905-byte DMG is Developer ID signed, notarized, stapled, and Gatekeeper-verified. SHA-256: `4b49fc3475540a73c0d3f137e37bb266c10709f2b4755f52d47beadbe10b8d67`.
- **Windows 2.1.2 (standard):** [Windows x64 installer](https://github.com/staraepp/clide_stt/releases/download/v2.1.2/clide_2.1.2_x64-setup.exe). Requires WebView2.
- **Windows 2.1.4 (CUDA):** [Corrected Windows x64 CUDA installer](https://github.com/staraepp/clide_stt/releases/download/v2.1.4/clide_2.1.4_cuda_x64-setup.exe) (575,522,169 bytes). SHA-256: `2e7dd4b555d1fc0be62e771380d29c194add86133cd4100195dfcb1864c1ce4e`.

The CUDA installer requires Windows x64 with WebView2 and NVIDIA driver 580 or newer for the bundled CUDA 13 runtime. It is unsigned, so SmartScreen may warn. Models download only when selected.

The 2.1.2 CUDA build targeted Tesla T4 only and could fail on RTX 30/40/50 with “no kernel image is available”. The corrected build includes `sm_75` (Tesla T4 and RTX 20), `sm_86` (RTX 30), `sm_89` (RTX 40), and `sm_120a` (RTX 50, including RTX 5050).

Use 2.1.4 in place of the 2.1.3 Windows CUDA installer, which could crash on launch. The fix registers Clide’s app state before creating its windows. The CUDA kernels are unchanged from 2.1.3.

The [2.1.4 release](https://github.com/staraepp/clide_stt/releases/tag/v2.1.4) includes `clide.app.tar.gz`, its `.sig`, and `latest.json` for macOS in-app updates. The archive SHA-256 is `b65705690c1d6e18c3d4d0a9c58c08733efbe59c24bd7c36f2340565f1ab011d`. See the [release checksum file](https://github.com/staraepp/clide_stt/releases/download/v2.1.4/SHA256SUMS-2.1.4.txt) for the published digests.

## Build and run the bundled app on macOS

Use the bundled app rather than `npm run app` (Tauri dev) for anything
involving permissions. Releases from 2.0.0 on are Developer ID signed and notarized. The older 0.1.2
preview is not, so macOS may require an extra Gatekeeper confirmation. After a
rebuild, Accessibility may need to be granted again. clide needs macOS 13 or later.

```
npm install
npm run app:build -- --debug --bundles app
open src-tauri/target/debug/bundle/macos/clide.app
```

## Fork it

```
git clone https://github.com/staraepp/clide_stt clide
cd clide
```

## Choose an engine

clide runs entirely on your Mac. Use Apple Speech (built in, nothing to install),
or open Models and press Install on the Whisper or Parakeet models you want.
Nothing is downloaded until you do.

Cloud engines were removed in 2.0.0.
