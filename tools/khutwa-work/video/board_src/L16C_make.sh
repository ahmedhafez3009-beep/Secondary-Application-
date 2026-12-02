#!/bin/bash
# usage: L16C_make.sh  → build + word check + err + gaps
cd /home/claude/out/tools && python3 L16C_build.py && python3 /home/claude/secondary-application-/tools/khutwa-work/video/inject_lrec.py /home/claude/out/khutwa_hist_board_L16C.html && python3 L16C_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L16C.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L16C_work && node /home/claude/out/tools/L16C_err.js && node /home/claude/secondary-application-/tools/khutwa-work/video/gaps.js 3.2
