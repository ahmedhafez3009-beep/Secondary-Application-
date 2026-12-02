#!/bin/bash
# usage: L23C_make.sh  → build + word check + gaps
cd /home/claude/out/tools && python3 L23C_build.py && python3 L23C_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L23C.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L23C_work && node /home/claude/out/tools/L23C_err.js && node /home/claude/secondary-application-/tools/khutwa-work/video/gaps.js 3.2
