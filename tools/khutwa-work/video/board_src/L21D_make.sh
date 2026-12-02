#!/bin/bash
# usage: L21D_make.sh  → build + word check + gaps
cd /home/claude/out/tools && python3 L21D_build.py && python3 L21D_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L21D.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L21D_work && node /home/claude/out/tools/L21D_err.js && node /home/claude/secondary-application-/tools/khutwa-work/video/gaps.js 3.2
