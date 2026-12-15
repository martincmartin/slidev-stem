# Validation workers, and a time limit for each check

Covers: how many workers `tools/validate.py` uses in each mode, whether lowering
the short checks' scheduling class helps, and the time limit for each check.
Read before you change `DEFAULT_WORKERS` or `CHECK_TIMEOUT_S`.
The request, the measurements and the decisions are in [PLAN.md](PLAN.md).

## What changed

- Validation uses 5 workers (`DEFAULT_WORKERS`), in both modes: the user's
  choice.
- Each check is stopped after 300 s (`CHECK_TIMEOUT_S`), with every process
  under it (`kill_tree` in `tools/check_python.py`), and fails with a message.
- No check runs at a lowered scheduling class: it made no run faster.

`tools/time-quick.sh` is the script that timed the quick runs. It sets
`VALIDATE_UTILITY`, a switch that `tools/check_python.py` had only during the
experiment: a check whose label is in it ran under `taskpolicy -c utility`.

2026-12-15: `CHECK_TIMEOUT_S` is now 900 s. 300 s left too little margin for
print without a GPU (195 s in the cloud-validation task). The second wait for a
killed check's output now has a limit (`KILLED_OUTPUT_WAIT_S`).
