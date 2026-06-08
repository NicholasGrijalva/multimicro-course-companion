#!/bin/bash
# Double-click this (or run it from iTerm) to view the course companion.
# YouTube embeds only play when the page is served over http://, NOT when you
# double-click index.html (that opens a file:// path and YouTube blocks it).
cd "$(dirname "$0")"
PORT=8080
echo "Serving Course Companion at http://localhost:$PORT  (press Ctrl+C to stop)"
( sleep 1; open "http://localhost:$PORT" ) >/dev/null 2>&1 &
python3 -m http.server $PORT
