#!/usr/bin/env bash
set -euo pipefail
root=$(cd "$1" && pwd)
r=$(cd "$(dirname "$0")" && pwd)
while [[ -e "$root/running" ]]; do sleep 15; done
python3 "$r/run.py" run "$root" high medium > "$root/high-medium-resume.jsonl"
python3 "$r/run.py" retry "$root" high medium > "$root/high-medium-retry.jsonl"
python3 "$r/summarize.py" "$root" > "$root/after-high-medium.json"
# Give every missing pair the opportunity to be a baseline success.
if jq -e '.efforts.medium.groups.all |
    (.arms["no-tools"].correct + .planned - .pairs) / .planned < 0.8' "$root/after-high-medium.json" >/dev/null; then
  echo 'medium_below_80' > "$root/scope-decision"
else
  python3 "$r/run.py" run "$root" low > "$root/low.jsonl"
  python3 "$r/run.py" retry "$root" low > "$root/low-retry.jsonl"
  echo 'all_supported_efforts_through_high' > "$root/scope-decision"
fi
python3 "$r/summarize.py" "$root" --power > "$root/summary.json"
touch "$root/done"
