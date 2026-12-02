#!/bin/bash
# usage: L23B_make.sh  → build + word check + gaps
cd /home/claude/out/tools && python3 L23B_build.py && python3 L23B_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L23B.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L23B_work && node /home/claude/out/tools/L23B_err.js && node /home/claude/secondary-application-/tools/khutwa-work/video/gaps.js 3.2
