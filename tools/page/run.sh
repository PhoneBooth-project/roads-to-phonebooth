#!/bin/sh
# Runs one page check in ego-browser:   tools/page/run.sh arrive | engines | hands | hands phone | soak
# The browser does not see the shell's variables, so the settings go in as the first line of the script.
# PAGE=<address> checks another page than the local one; SHOTS=<folder/> says where pictures go.
cd "$(dirname "$0")"
{ echo "const URL_ = \"${PAGE:-http://127.0.0.1:4392/}\", SHOTS = \"${SHOTS:-/tmp/}\", OPTION = \"$2\";"; cat "$1.mjs"; } | ego-browser nodejs
