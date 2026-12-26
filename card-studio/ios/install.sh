#!/bin/bash
# Builds Talon on this Mac, installs it on the iPhone connected by USB, and opens it.
# Run:  bash card-studio/ios/install.sh
# Optional: WAJH_TEAM=ABCDE12345 or WAJH_DEVICE=<udid> to choose when there is more than one.
cd "$(dirname "$0")" || exit 1
OUT="${WAJH_OUT:-$HOME/Library/Caches/wajh-build}"; LOG="$OUT/log.txt"; mkdir -p "$OUT"
say() { printf '\n%s\n' "$*"; }
stop() { say "STOPPED: $1"; shift; for line in "$@"; do echo "  $line"; done; echo; exit 1; }

[ "$(uname)" = Darwin ] || stop "This has to run on a Mac."

# 1. Xcode. The full app is needed, not only the command line tools.
if ! xcodebuild -version >/dev/null 2>&1; then
  [ -d /Applications/Xcode.app ] || stop "Xcode is not in the Applications folder." "Install it from the Mac App Store, open it once, then run this again."
  export DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer
  xcodebuild -version >/dev/null 2>&1 || stop "Xcode is not ready yet." "Open Xcode once, accept what it asks, then run this again."
fi
say "1/4 $(xcodebuild -version | head -1)"

# 2. The iPhone.
xcrun devicectl list devices --json-output "$OUT/devices.json" >/dev/null 2>"$LOG" || stop "Could not list devices. Xcode 15 or later is needed." "$(tail -2 "$LOG")"
FOUND=$(python3 - "$OUT/devices.json" "$WAJH_DEVICE" <<'PY'
import json, sys
rows = []
for d in json.load(open(sys.argv[1])).get("result", {}).get("devices", []):
    h, p, c = (d.get(k) or {} for k in ("hardwareProperties", "deviceProperties", "connectionProperties"))
    if h.get("deviceType") != "iPhone" or not h.get("udid"): continue
    if sys.argv[2] and h["udid"] != sys.argv[2]: continue
    rows.append((c.get("transportType") != "wired", c.get("pairingState") != "paired", h["udid"], c.get("pairingState") or "", p.get("developerModeStatus") or "", p.get("name") or "iPhone"))
rows.sort()
if rows: print("|".join(str(x).replace("|", " ") for x in rows[0][2:]))
PY
)
[ -n "$FOUND" ] || stop "No iPhone found." "Connect it by USB, unlock it, tap Trust on the phone, then run this again."
IFS='|' read -r UDID PAIRED DEVMODE NAME <<< "$FOUND"
say "2/4 Found $NAME"
[ "$PAIRED" = paired ] || stop "The iPhone does not trust this Mac yet." "Unlock it, unplug and reconnect the cable, tap Trust, then run this again."
[ "$DEVMODE" != disabled ] || stop "Developer Mode is off on the iPhone." "On the phone: Settings > Privacy & Security > Developer Mode. Turn it on, let it restart, then run this again."

# 3. The Apple ID team saved in Xcode.
TEAM="${WAJH_TEAM:-$(defaults export com.apple.dt.Xcode - 2>/dev/null | python3 -c '
import plistlib, sys
try: p = plistlib.loads(sys.stdin.buffer.read())
except Exception: p = {}
teams = [t for key in ("IDEProvisioningTeamByIdentifier", "IDEProvisioningTeams") for v in (p.get(key) or {}).values() for t in v if t.get("teamID")]
teams.sort(key=lambda t: bool(t.get("isFreeProvisioningTeam")))
print(teams[0]["teamID"] if teams else "")')}"
[ -n "$TEAM" ] || TEAM=$(security find-certificate -c "Apple Development" -p 2>/dev/null | openssl x509 -noout -subject 2>/dev/null | sed -nE 's/.*OU ?= ?([A-Z0-9]{10}).*/\1/p')
[ -n "$TEAM" ] || stop "No Apple ID team found in Xcode." "In Xcode: Settings > Accounts, add your Apple ID, then run this again."
BUNDLE="app.wajh.cardstudio.$(echo "$TEAM" | tr '[:upper:]' '[:lower:]')"

# 4. Build, install, open.
say "3/4 Building. The first time takes a few minutes. If the Mac asks for a password for codesign, use your Mac password and choose Always Allow."
xcodebuild -project Wajh.xcodeproj -scheme Wajh -configuration Debug -destination "id=$UDID" -derivedDataPath "$OUT/data" \
  -allowProvisioningUpdates -allowProvisioningDeviceRegistration DEVELOPMENT_TEAM="$TEAM" PRODUCT_BUNDLE_IDENTIFIER="$BUNDLE" build >"$LOG" 2>&1 ||
  stop "The build failed. Copy the lines below to Claude." "$(grep -E 'error:|errSec|requires|No Account|not available' "$LOG" | sort -u | head -15)" "Full log: $LOG"
say "4/4 Installing on $NAME. Keep it unlocked."
xcrun devicectl device install app --device "$UDID" "$OUT/data/Build/Products/Debug-iphoneos/Wajh.app" >"$LOG" 2>&1 ||
  stop "The install failed. Copy the lines below to Claude." "$(grep -vE '^ *$' "$LOG" | tail -12)"
if xcrun devicectl device process launch --device "$UDID" "$BUNDLE" >"$LOG" 2>&1; then say "DONE. Talon is open on $NAME."
else say "INSTALLED, but it could not open by itself."; echo "  On the phone: Settings > General > VPN & Device Management, tap your Apple ID, then Trust."; echo "  Then unlock the phone and tap the Talon icon."; grep -vE '^ *$' "$LOG" | tail -4; fi
