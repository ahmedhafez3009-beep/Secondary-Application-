#!/bin/bash
# usage: L24B_make.sh  → build + word check + gaps
cd /home/claude/out/tools && python3 L24B_build.py && python3 L24B_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L24B.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L24B_work && node /home/claude/out/tools/L24B_err.js && node /home/claude/secondary-application-/tools/khutwa-work/video/gaps.js 3.2
