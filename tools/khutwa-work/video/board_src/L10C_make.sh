#!/bin/bash
# usage: L10C_make.sh  → build + word check + err + gaps
cd /home/claude/out/tools && python3 L10C_build.py && python3 /home/claude/secondary-application-/tools/khutwa-work/video/inject_lrec.py /home/claude/out/khutwa_hist_board_L10C.html && python3 L10C_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L10C.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L10C_work && node /home/claude/out/tools/L10C_err.js && node /home/claude/secondary-application-/tools/khutwa-work/video/gaps.js 3.2
