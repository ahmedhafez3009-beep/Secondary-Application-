#!/bin/bash
# usage: L11C_make.sh  → build + word check + err + gaps
cd /home/claude/out/tools && python3 L11C_build.py && python3 /home/claude/secondary-application-/tools/khutwa-work/video/inject_lrec.py /home/claude/out/khutwa_hist_board_L11C.html && python3 L11C_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L11C.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L11C_work && node /home/claude/out/tools/L11C_err.js && node /home/claude/secondary-application-/tools/khutwa-work/video/gaps.js 3.2
