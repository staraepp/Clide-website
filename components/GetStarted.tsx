import { BUILD_COMMAND, CLONE_COMMAND, LEGACY, RELEASE, RELEASES_URL } from "@/lib/site";
import { CopyButton } from "./CopyButton";
import { DownloadIcon } from "./Icons";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";
import styles from "./GetStarted.module.css";

const INSTALLERS = [
  {
    name: "macOS",
    requirements: `v${RELEASE.version} · Apple Silicon · macOS ${RELEASE.minMacOS}+`,
    description: "Open the signed, notarized disk image and drag clide into Applications.",
    asset: RELEASE.dmg,
  },
  {
    name: "Windows",
    requirements: `v${RELEASE.windowsVersion} · Windows x64 · WebView2`,
    description: "Run the setup file and choose a local Whisper or Parakeet model. This installer is unsigned.",
    asset: RELEASE.windows,
  },
  {
    name: "Windows with CUDA",
    requirements: `v${RELEASE.cudaVersion} · Windows x64 · WebView2`,
    description: "Includes the launch crash fix. CUDA 13 for Tesla T4 and RTX 20/30/40/50, including RTX 5050. Requires NVIDIA driver 580 or newer. Unsigned installer. SmartScreen may warn. Models download only when selected.",
    asset: RELEASE.cuda,
  },
  {
    name: "Linux",
    requirements: `v${RELEASE.linuxVersion} · Ubuntu 24.04 · x86-64`,
    description: "Install the .deb package and download a local Whisper or Parakeet model. Paste finished dictations from the clipboard.",
    asset: RELEASE.linux,
  },
];

export function GetStarted() {
  return (
    <section className={`container ${styles.section}`} id="get-started" aria-labelledby="start-title">
      <SectionHead
        index="04"
        label="Download"
        titleId="start-title"
        title={<>Get clide <span className="serif">for your device.</span></>}
      />

      <div className={styles.grid}>
        {INSTALLERS.map(({ name, requirements, description, asset }) => (
          <Reveal key={name} className={styles.download}>
            <div className={styles.downloadHead}>
              <span className="eyebrow">{requirements}</span>
              <h3>{name}</h3>
              <p>{description}</p>
            </div>
            <a className="btn btn-primary" href={asset.url} aria-label={`Download clide for ${name}`}>
              <DownloadIcon />
              Download · {asset.size}
            </a>
            <details className={styles.checksum}>
              <summary>SHA-256 checksum</summary>
              <div>
                <code>{asset.sha256}</code>
                <CopyButton text={asset.sha256} label={`Copy ${name} checksum`} />
              </div>
            </details>
          </Reveal>
        ))}
      </div>

      <div className={styles.secondary}>
        <div className={styles.command}>
          <h3>Build for macOS</h3>
          <code>{BUILD_COMMAND}</code>
          <CopyButton text={BUILD_COMMAND} label="Copy build command" />
        </div>
        <div className={styles.command}>
          <h3>Clone the source</h3>
          <code>{CLONE_COMMAND}</code>
          <CopyButton text={CLONE_COMMAND} label="Copy clone command" />
        </div>
      </div>
      <p className={styles.legacy}>
        <a href={RELEASES_URL}>All releases on GitHub</a>
        {" · "}
        <a href={LEGACY.url} download>macOS {LEGACY.version} preview</a>
      </p>
    </section>
  );
}
