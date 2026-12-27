/**
 * Points the download buttons at the files of the latest release.
 * A file's name carries its version, so the release is asked for its own list rather than the page
 * naming one; without an answer the buttons keep their link to the release page.
 */
const LATEST_RELEASE = 'https://api.github.com/repos/j4ckk0/XsdViewer/releases/latest';

/** The package suffix for the visitor's system, or null where no archive runs (a phone, an unknown system). */
function visitorPackage() {
  const agent = navigator.userAgent;
  if (/Android|iPhone|iPad|CrOS/.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1)) return null;
  if (/Windows/.test(agent)) return '-windows.zip';
  if (/Macintosh/.test(agent)) return '-macos.tar.gz';
  if (/Linux/.test(agent)) return '-linux.tar.gz';
  return null;
}

function formatSize(bytes) {
  return bytes < 1e6 ? `${Math.round(bytes / 1e3)} KB` : `${Math.round(bytes / 1e6)} MB`;
}

function showRelease(release) {
  for (const item of document.querySelectorAll('[data-package]')) {
    const asset = release.assets.find(a => a.name.endsWith(item.dataset.package));
    if (!asset) continue;
    const button = item.querySelector('.button');
    button.href = asset.browser_download_url;
    button.append(` (${formatSize(asset.size)})`);
  }
  const version = release.tag_name.replace(/^v/, '');
  document.getElementById('releaseVersion').textContent = ` The current version is ${version}.`;
  document.querySelector('[data-release-folder]').textContent = `xsdviewer-${version}`;
}

/** The macOS archive needs Apple silicon and a command first: its visitor is led to the instructions. */
function showPrimaryDownload(item) {
  const primary = document.getElementById('primaryDownload');
  const button = item.querySelector('.button');
  primary.textContent = button.textContent;
  primary.href = item.dataset.package === '-macos.tar.gz' ? '#download' : button.href;
}

const suffix = visitorPackage();
const visitorItem = suffix && document.querySelector(`[data-package="${suffix}"]`);
visitorItem?.classList.add('current');

try {
  const response = await fetch(LATEST_RELEASE);
  if (response.ok) showRelease(await response.json());
} catch {
  // offline or refused: the links to the release page stand
}
if (visitorItem) showPrimaryDownload(visitorItem);
