export const REPO_URL = "https://github.com/staraepp/clide_stt";
export const WEBSITE_REPO_URL = "https://github.com/staraepp/Clide-website";
export const ISSUES_URL = `${REPO_URL}/issues`;
export const RELEASES_URL = `${REPO_URL}/releases`;

export type Installer = {
  file: string;
  url: string;
  size: string;
  sha256: string;
};

const MAC_VERSION = "2.1.4";
const WINDOWS_VERSION = "2.1.2";
const CUDA_VERSION = "2.1.4";
const LINUX_VERSION = "2.1.4";

export const RELEASE = {
  version: MAC_VERSION,
  windowsVersion: WINDOWS_VERSION,
  cudaVersion: CUDA_VERSION,
  linuxVersion: LINUX_VERSION,
  minMacOS: "13",
  dmg: {
    file: `clide_${MAC_VERSION}_aarch64.dmg`,
    url: `${RELEASES_URL}/download/v${MAC_VERSION}/clide_${MAC_VERSION}_aarch64.dmg`,
    size: "16.6 MiB",
    sha256: "4b49fc3475540a73c0d3f137e37bb266c10709f2b4755f52d47beadbe10b8d67",
  },
  windows: {
    file: `clide_${WINDOWS_VERSION}_x64-setup.exe`,
    url: `${RELEASES_URL}/download/v${WINDOWS_VERSION}/clide_${WINDOWS_VERSION}_x64-setup.exe`,
    size: "17.1 MiB",
    sha256: "5582080bd72f79850a5252bff69fabc22d1e57ddf434b01437dc0669541627f0",
  },
  linux: {
    file: `clide_${LINUX_VERSION}_amd64.deb`,
    url: `${RELEASES_URL}/download/v${LINUX_VERSION}/clide_${LINUX_VERSION}_amd64.deb`,
    size: "14.9 MiB",
    sha256: "ba3907ebe3a26a05028bb59dae79093af8111fba62ab06f32b948b64b8cfcf2c",
  },
  cuda: {
    file: `clide_${CUDA_VERSION}_cuda_x64-setup.exe`,
    url: `${RELEASES_URL}/download/v${CUDA_VERSION}/clide_${CUDA_VERSION}_cuda_x64-setup.exe`,
    size: "548.9 MiB",
    sha256: "2e7dd4b555d1fc0be62e771380d29c194add86133cd4100195dfcb1864c1ce4e",
  },
};

/** The last published build. It still contains the removed cloud engines. */
export const LEGACY: Installer & { version: string } = {
  version: "0.1.2",
  file: "clide-0.1.2-apple-silicon.dmg",
  url: "/downloads/clide-0.1.2-apple-silicon.dmg",
  size: "13.3 MiB",
  sha256: "41f0426b2666ff670e52f966bd5a2c78139de0786d6786fe47e0961a65ec27b8",
};

export const DOWNLOAD = { href: "/#get-started", label: "Download" };

export const SHORTCUT = ["⌥", "."] as const;

export const CLONE_COMMAND = "git clone https://github.com/staraepp/clide_stt clide";
export const BUILD_COMMAND = "npm install && npm run app:build -- --debug --bundles app";
