#!/bin/bash
# usage: L3D_make.sh  → build + word check + err + gaps
cd /home/claude/out/tools && python3 L3D_build.py && python3 /home/claude/secondary-application-/tools/khutwa-work/video/inject_lrec.py /home/claude/out/khutwa_hist_board_L3D.html && python3 L3D_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L3D.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L3D_work && node /home/claude/out/tools/L3D_err.js && node /home/claude/secondary-application-/tools/khutwa-work/video/gaps.js 3.2
