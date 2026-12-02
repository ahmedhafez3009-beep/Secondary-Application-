#!/bin/bash
# usage: L8A_make.sh  → build + word check + err + gaps
cd /home/claude/out/tools && python3 L8A_build.py && python3 /home/claude/secondary-application-/tools/khutwa-work/video/inject_lrec.py /home/claude/out/khutwa_hist_board_L8A.html && python3 L8A_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L8A.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L8A_work && node /home/claude/out/tools/L8A_err.js && node /home/claude/secondary-application-/tools/khutwa-work/video/gaps.js 3.2
