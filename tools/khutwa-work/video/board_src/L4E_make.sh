#!/bin/bash
# usage: L4E_make.sh  → build + word check + err + gaps
cd /home/claude/out/tools && python3 L4E_build.py && python3 /home/claude/secondary-application-/tools/khutwa-work/video/inject_lrec.py /home/claude/out/khutwa_hist_board_L4E.html && python3 L4E_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L4E.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L4D_work && node /home/claude/out/tools/L4E_err.js && node /home/claude/secondary-application-/tools/khutwa-work/video/gaps.js 3.2
