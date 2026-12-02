#!/bin/bash
# usage: L9C_make.sh  → build + word check + err + gaps
cd /home/claude/out/tools && python3 L9C_build.py && python3 /home/claude/secondary-application-/tools/khutwa-work/video/inject_lrec.py /home/claude/out/khutwa_hist_board_L9C.html && python3 L9C_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L9C.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L9C_work && node /home/claude/out/tools/L9C_err.js && node /home/claude/secondary-application-/tools/khutwa-work/video/gaps.js 3.2
