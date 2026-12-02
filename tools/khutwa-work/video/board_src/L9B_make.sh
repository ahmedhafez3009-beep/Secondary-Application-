#!/bin/bash
# usage: L9B_make.sh  → build + word check + gaps
cd /home/claude/out/tools && python3 L9B_build.py && python3 L9B_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L9B.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L9B_work && node /home/claude/out/tools/L9B_err.js && node /home/claude/secondary-application-/tools/khutwa-work/video/gaps.js 3.2
