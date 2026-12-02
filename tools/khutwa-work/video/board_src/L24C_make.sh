#!/bin/bash
# usage: L24C_make.sh  → build + word check + gaps
cd /home/claude/out/tools && python3 L24C_build.py && python3 L24C_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L24C.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L24C_work && node /home/claude/out/tools/L24C_err.js && node /home/claude/secondary-application-/tools/khutwa-work/video/gaps.js 3.2
