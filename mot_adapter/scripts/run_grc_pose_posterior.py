#!/usr/bin/env python3
"""Run GRC-Pose recording-local posterior transport on a fixed support bank.

This public entry point names the current method and preserves the v2.4
implementation used by the locked GRC-Pose protocol.  It accepts generic
standard-video scenes; no YCB-specific data or pose annotation is read.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from mot_adapter.scripts.run_ycbineoat_amortized_geometric_posterior_mot_v24_20260718 import main as _v24_main


def _arguments() -> tuple[Path, str]:
    parser = argparse.ArgumentParser(add_help=False)
    parser.add_argument("--out_root", type=Path, required=True)
    parser.add_argument("--scene", required=True)
    args, _ = parser.parse_known_args()
    return args.out_root, str(args.scene)


def _rename_output(out_root: Path, scene: str) -> None:
    path = out_root / "raw" / scene / "sequence_predictions_all.jsonl"
    if path.is_file():
        rows = []
        for line in path.read_text(encoding="utf-8").splitlines():
            if not line.strip():
                continue
            row = json.loads(line)
            row["method"] = "GRC-Pose"
            row["posterior_adapter"] = "v2.4 recording-local posterior transport"
            rows.append(row)
        path.write_text("".join(json.dumps(row, sort_keys=True) + "\n" for row in rows), encoding="utf-8")
    summary_path = out_root / "trained" / f"{scene}.json"
    if summary_path.is_file():
        summary = json.loads(summary_path.read_text(encoding="utf-8"))
        summary["method"] = "GRC-Pose"
        summary["protocol"] = "single-recording all-frame geometric-parent posterior transport; no GT pose labels or external teacher"
        summary_path.write_text(json.dumps(summary, indent=2, sort_keys=True) + "\n", encoding="utf-8")


def main() -> None:
    if "-h" in sys.argv or "--help" in sys.argv:
        _v24_main()
        return
    out_root, scene = _arguments()
    _v24_main()
    _rename_output(out_root, scene)


if __name__ == "__main__":
    main()
