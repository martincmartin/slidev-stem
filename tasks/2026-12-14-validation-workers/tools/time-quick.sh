#!/bin/bash
# Quick validation of watches/, timed: each variant in turn, for ROUNDS
# rounds, each run stopped after 60 s. A variant is "workers:lowered", where
# lowered is a comma-separated list of check labels to run at utility QoS
# (VALIDATE_UTILITY, the experiment's switch in tools/check_python.py).
# Run in watches/: bash ../tasks/2026-12-14-validation-workers/tools/time-quick.sh OUT ROUNDS VARIANT...
set -u
out=$1; rounds=$2; shift 2
for round in $(seq 1 "$rounds"); do
  for variant in "$@"; do
    jobs=${variant%%:*}; lowered=${variant#*:}
    log="$out/r$round-j$jobs-$( [ -n "$lowered" ] && echo low || echo all).log"
    start=$(date +%s.%N)
    VALIDATE_UTILITY=$lowered timeout 60 uv run ../tools/validate.py --quick --jobs "$jobs" > "$log" 2>&1
    status=$?
    end=$(date +%s.%N)
    printf "round %s workers %s lowered %-3s exit %s %.1f s | %s\n" "$round" "$jobs" \
      "$( [ -n "$lowered" ] && echo yes || echo no)" "$status" "$(echo "$end - $start" | bc)" \
      "$(grep -E '^ok +(lint|handout|test|build) ' "$log" | tr -s ' ' | tr '\n' ' ')"
  done
done
