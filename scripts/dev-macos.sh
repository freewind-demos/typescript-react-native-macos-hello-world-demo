#!/usr/bin/env bash
# 先确保 Metro 在跑，再编译并启动 macOS 应用（避免 Unable to load script）
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../" && pwd)"
cd "$ROOT"

metro_ready() {
  curl -sf "http://localhost:8081/status" >/dev/null 2>&1
}

if ! metro_ready; then
  echo "Starting Metro on http://localhost:8081 ..."
  pnpm start &
  METRO_PID=$!
  for _ in $(seq 1 45); do
    if metro_ready; then
      break
    fi
    sleep 1
  done
  if ! metro_ready; then
    echo "error: Metro did not start on :8081" >&2
    kill "$METRO_PID" 2>/dev/null || true
    exit 1
  fi
else
  echo "Metro already running on http://localhost:8081"
fi

pnpm exec react-native run-macos --no-packager
