#!/bin/bash
# usage: L5D_make.sh  → build + word check + err + gaps
cd /home/claude/out/tools && python3 L5D_build.py && python3 /home/claude/secondary-application-/tools/khutwa-work/video/inject_lrec.py /home/claude/out/khutwa_hist_board_L5D.html && python3 L5D_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L5D.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L5D_work && node /home/claude/out/tools/L5D_err.js && node /home/claude/secondary-application-/tools/khutwa-work/video/gaps.js 3.2
