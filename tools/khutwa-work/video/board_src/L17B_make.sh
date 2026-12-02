#!/bin/bash
# usage: L17B_make.sh  → build + word check + gaps
cd /home/claude/out/tools && python3 L17B_build.py && python3 L17B_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L17B.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L17B_work && node /home/claude/out/tools/L17B_err.js && node /home/claude/secondary-application-/tools/khutwa-work/video/gaps.js 3.2
