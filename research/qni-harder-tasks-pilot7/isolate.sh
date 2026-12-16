#!/usr/bin/env bash
set -euo pipefail
umask 077

root=$(realpath -- "$1")
bundle=$2
model=$3
[[ "$root" == "$HOME/.local/share/qni-evidence/dev-record-limit-v1"/harder-pilot7-* ]]
[[ "$bundle" =~ ^(author|audit|repair|reaudit)-A(0[1-9]|10)$ ]]
[[ "$model" == "gpt-6.2-astra" || "$model" == "gpt-6.2-sol" ]]
dest="$root/isolated/$bundle"
node="$HOME/.local/share/mise/installs/node/26.12.1/bin/node"
codex="$HOME/.local/share/mise/installs/codex/0.172.0/bin"
auth="$HOME/.codex/auth.json"
test -f "$auth" && test ! -L "$auth"
test "$(stat -c '%u %a' "$auth")" = "$(id -u) 600"
exec /usr/bin/bwrap --unshare-all --share-net --die-with-parent --new-session --clearenv \
  --ro-bind /usr /usr --symlink usr/bin /bin --symlink usr/lib /lib --symlink usr/lib /lib64 \
  --dev /dev --proc /proc --tmpfs /tmp --tmpfs /home --dir /home/author \
  --ro-bind "$(readlink -f /etc/resolv.conf)" /etc/resolv.conf \
  --ro-bind /etc/nsswitch.conf /etc/nsswitch.conf --ro-bind /etc/hosts /etc/hosts \
  --ro-bind /etc/ssl/certs /etc/ssl/certs --ro-bind-try /etc/ca-certificates /etc/ca-certificates \
  --ro-bind "$node" /opt/node/bin/node --ro-bind "$codex" /opt/codex/bin \
  --ro-bind "$root/author-brief" /handoff/author-brief \
  --ro-bind "$root/author-runtime" /handoff/runtime \
  --bind "$dest/work" /work --bind "$dest/session" /session \
  --ro-bind "$auth" /session/auth.json \
  --ro-bind "$root/author-brief/config.toml" /session/config.toml \
  --setenv HOME /home/author --setenv CODEX_HOME /session --setenv USER author \
  --setenv PATH /opt/node/bin:/opt/codex/bin:/usr/bin --setenv SHELL /usr/bin/bash \
  --setenv LANG C.UTF-8 --setenv GIT_CONFIG_NOSYSTEM 1 --setenv GIT_CONFIG_GLOBAL /dev/null \
  --chdir /work -- codex exec --json --color never --model "$model" --skip-git-repo-check -
