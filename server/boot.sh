#!/bin/sh
set -eu
umask 077
base=/workspace/release-20261226-mobile1
cd "$base/next"
unset GAME_TEST
export NODE_ENV=production PORT=8080 GAME_DATA=/workspace/game-data
export PUBLIC_ORIGIN=https://zeb2xdzs.basicdeploy.com PAGES_ORIGIN=https://lzxpan.github.io
export GAME_DEMO_HASH="$(cat "$base/play102/demo.sha256")"
# 2026-12-30 Steve Peng。重複喚醒曾同時復原歷程並爭用連接埠。由服務持有鎖，結束即釋放。
exec flock -n -E 0 -F /workspace/.banqi.lock /workspace/runtime/node_modules/node-linux-x64/bin/node server/index.ts >>"$base/service.log" 2>&1
