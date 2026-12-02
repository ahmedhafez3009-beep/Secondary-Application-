#!/bin/bash
# usage: L15D_make.sh  → build + word check + err + gaps
cd /home/claude/out/tools && python3 L15D_build.py && python3 /home/claude/secondary-application-/tools/khutwa-work/video/inject_lrec.py /home/claude/out/khutwa_hist_board_L15D.html && python3 L15D_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L15D.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L15D_work && node /home/claude/out/tools/L15D_err.js && node /home/claude/secondary-application-/tools/khutwa-work/video/gaps.js 3.2
