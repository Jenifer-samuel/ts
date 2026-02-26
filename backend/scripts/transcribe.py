#!/usr/bin/env python3
import sys
from pathlib import Path

# pip install openai-whisper
import whisper


def main():
    if len(sys.argv) < 2:
        raise SystemExit('Usage: transcribe.py <audio_path>')

    audio_path = Path(sys.argv[1])
    model = whisper.load_model('base')
    result = model.transcribe(str(audio_path), fp16=False)
    print(result.get('text', '').strip())


if __name__ == '__main__':
    main()
