#!/bin/bash
# usage: L5E_make.sh  → build + word check + err + gaps
cd /home/claude/out/tools && python3 L5E_build.py && python3 /home/claude/secondary-application-/tools/khutwa-work/video/inject_lrec.py /home/claude/out/khutwa_hist_board_L5E.html && python3 L5E_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L5E.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L5D_work && node /home/claude/out/tools/L5E_err.js && node /home/claude/secondary-application-/tools/khutwa-work/video/gaps.js 3.2
