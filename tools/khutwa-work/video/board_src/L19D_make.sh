#!/bin/bash
# usage: L19D_make.sh  → build + word check + gaps
cd /home/claude/out/tools && python3 L19D_build.py && python3 L19D_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L19D.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L19D_work && node /home/claude/out/tools/L19D_err.js && node /home/claude/secondary-application-/tools/khutwa-work/video/gaps.js 3.2
