#!/bin/bash
# usage: L20B_make.sh  → build + word check + gaps
cd /home/claude/out/tools && python3 L20B_build.py && python3 L20B_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L20B.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L20B_work && node /home/claude/out/tools/L20B_err.js && node /home/claude/secondary-application-/tools/khutwa-work/video/gaps.js 3.2
