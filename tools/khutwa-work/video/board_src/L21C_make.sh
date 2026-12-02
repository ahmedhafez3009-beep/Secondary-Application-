#!/bin/bash
# usage: L21C_make.sh  → build + word check + gaps
cd /home/claude/out/tools && python3 L21C_build.py && python3 L21C_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L21C.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L21C_work && node /home/claude/out/tools/L21C_err.js && node /home/claude/secondary-application-/tools/khutwa-work/video/gaps.js 3.2
