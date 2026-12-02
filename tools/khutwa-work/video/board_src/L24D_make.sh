#!/bin/bash
# usage: L24D_make.sh  → build + word check + gaps
cd /home/claude/out/tools && python3 L24D_build.py && python3 L24D_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L24D.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L24D_work && node /home/claude/out/tools/L24D_err.js && node /home/claude/secondary-application-/tools/khutwa-work/video/gaps.js 3.2
