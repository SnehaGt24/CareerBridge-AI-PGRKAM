#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
command -v node >/dev/null || { echo "Node.js is required."; exit 1; }
command -v npm >/dev/null || { echo "npm is required."; exit 1; }
command -v javac >/dev/null || { echo "Java JDK is required."; exit 1; }
if [[ ! -d frontend/node_modules ]]; then (cd frontend && npm install); fi
(cd frontend && npm run build)
rm -rf out && mkdir out
mapfile -t sources < <(find src -name '*.java' -print)
javac --add-modules jdk.httpserver -d out "${sources[@]}"
echo "Unified CareerBridge AI: http://localhost:8080"
java --add-modules jdk.httpserver -cp out com.prj301.pgrkam.Main
