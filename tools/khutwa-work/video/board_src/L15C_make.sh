#!/bin/bash
# usage: L15C_make.sh  → build + word check + err + gaps
cd /home/claude/out/tools && python3 L15C_build.py && python3 /home/claude/secondary-application-/tools/khutwa-work/video/inject_lrec.py /home/claude/out/khutwa_hist_board_L15C.html && python3 L15C_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L15C.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L15C_work && node /home/claude/out/tools/L15C_err.js && node /home/claude/secondary-application-/tools/khutwa-work/video/gaps.js 3.2
