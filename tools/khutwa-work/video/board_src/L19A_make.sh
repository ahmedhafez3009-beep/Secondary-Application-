#!/bin/bash
# usage: L19A_make.sh  → build + word check + gaps
cd /home/claude/out/tools && python3 L19A_build.py && python3 L19A_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L19A.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L19A_work && node /home/claude/out/tools/L19A_err.js && node /home/claude/secondary-application-/tools/khutwa-work/video/gaps.js 3.2
