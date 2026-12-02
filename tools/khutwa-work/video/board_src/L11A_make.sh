#!/bin/bash
# usage: L11A_make.sh  → build + word check + gaps
cd /home/claude/out/tools && python3 L11A_build.py && python3 L11A_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L11A.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L11A_work && node /home/claude/out/tools/L11A_err.js && node /home/claude/secondary-application-/tools/khutwa-work/video/gaps.js 3.2
