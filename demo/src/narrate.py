#!/usr/bin/env python3
"""Synthesise the demo script's §4 narration with edge-tts word timings.

The script is the single source of the words: this file never retypes narration.
Outputs (all git-ignored): audio/S1.mp3 … S6.mp3, audio/words.json, audio/durations.json.
"""

import asyncio
import json
import re
import subprocess
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
SCRIPT = ROOT.parent / "docs/demo/2026-11-28-demo-script.md"
AUDIO = ROOT / "audio"
VOICE = "en-US-AriaNeural"


def narration() -> dict[str, str]:
    text = SCRIPT.read_text(encoding="utf-8")
    section = text.split("## 4 — Narration script", 1)[1].split("## 5 — Assembly plan", 1)[0]
    found = re.findall(r"\*\*(S\d)\*\* — (.+)", section)
    if len(found) != 6:
        raise SystemExit(f"expected 6 narration scenes, found {len(found)}")
    return dict(found)


async def synthesise(scene: str, words: str) -> list[dict]:
    path = AUDIO / f"{scene}.mp3"
    # edge-tts 7.3.1 defaults to SentenceBoundary; word timings require the opt-in.
    communicate = edge_tts.Communicate(words, VOICE, boundary="WordBoundary")
    timings: list[dict] = []
    with path.open("wb") as handle:
        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                handle.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                start = chunk["offset"] / 10_000_000
                end = (chunk["offset"] + chunk["duration"]) / 10_000_000
                timings.append({"text": chunk["text"], "start": start, "end": end})
    if not timings:
        raise SystemExit(f"{scene}: no WordBoundary events — captions cannot be word-timed")
    return timings


def duration(path: Path) -> float:
    raw = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", str(path)],
        text=True,
    )
    return round(float(raw.strip()), 3)


async def main() -> None:
    AUDIO.mkdir(parents=True, exist_ok=True)
    words_by_scene: dict[str, list[dict]] = {}
    durations: dict[str, float] = {}
    for scene, words in narration().items():
        words_by_scene[scene] = await synthesise(scene, words)
        durations[scene] = duration(AUDIO / f"{scene}.mp3")
        print(f"{scene}: {durations[scene]}s · {len(words_by_scene[scene])} word timings")
    (AUDIO / "words.json").write_text(json.dumps(words_by_scene, indent=2) + "\n", encoding="utf-8")
    (AUDIO / "durations.json").write_text(json.dumps(durations, indent=2) + "\n", encoding="utf-8")
    print(f"NARRATION PASS — {len(durations)} scenes, voice {VOICE}")


if __name__ == "__main__":
    asyncio.run(main())
