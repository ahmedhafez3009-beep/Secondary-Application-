#!/bin/bash
# usage: L12C_make.sh  → build + word check + err + gaps
cd /home/claude/out/tools && python3 L12C_build.py && python3 /home/claude/secondary-application-/tools/khutwa-work/video/inject_lrec.py /home/claude/out/khutwa_hist_board_L12C.html && python3 L12C_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L12C.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L12C_work && node /home/claude/out/tools/L12C_err.js && node /home/claude/secondary-application-/tools/khutwa-work/video/gaps.js 3.2
