#!/bin/bash
# usage: L20D_make.sh  → build + word check + err + gaps
cd /home/claude/out/tools && python3 L20D_build.py && python3 /home/claude/secondary-application-/tools/khutwa-work/video/inject_lrec.py /home/claude/out/khutwa_hist_board_L20D.html && python3 L20D_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L20D.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L20D_work && node /home/claude/out/tools/L20D_err.js && node /home/claude/secondary-application-/tools/khutwa-work/video/gaps.js 3.2
