#!/bin/zsh
cd "$(dirname "$0")" || exit 1
PORT=8788
URL="http://127.0.0.1:$PORT/"

# If already running on PORT, just open browser
if lsof -iTCP:$PORT -sTCP:LISTEN -t >/dev/null 2>&1; then
  echo "Dragon French Quest is already running at $URL"
  open "$URL"
  exit 0
fi

echo "Starting Dragon French Quest at $URL (Ctrl+C to stop)..."
(sleep 1 && open "$URL") &
python3 -m http.server "$PORT" --bind 127.0.0.1
