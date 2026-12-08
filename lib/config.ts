// Where your files live. Edit these, or override them privately in
// data/paths.local.json (that file is git-ignored, see README).

export type RootKey = "network" | "onedrive";

export const PROTOCOL = "yutfiworkspace"; // custom Windows link handler, see windows-helper/

export const roots: Record<RootKey, string> = {
  // Company shared network folder (UNC path). PLACEHOLDER: replace with your real one.
  // A mapped drive letter such as "S:" also works on your own PC.
  network: "\\\\YOUR-COMPANY-SERVER\\YOUR-SHARE",
  // Personal OneDrive folder on your PC. PLACEHOLDER.
  onedrive: "C:\\Users\\YOUR-WINDOWS-USER\\OneDrive - YOUR-COMPANY",
};

export const site = {
  name: "YutfiWorkspace",
  github: "https://github.com/YutFi",
};
