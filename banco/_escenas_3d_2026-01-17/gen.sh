#!/bin/bash
# gen.sh DIR BASE v1 v2 ...  → DIR/esc_N.js
d=$1; b=$2; shift 2; for v in "$@"; do sed "s/__V__/$v/" $d/$b > $d/esc_$v.js; done
