#!/bin/bash
# usage: L17A_make.sh  → build + word check + gaps
cd /home/claude/out/tools && python3 L17A_build.py && python3 L17A_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L17A.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L17A_work && node /home/claude/out/tools/L17A_err.js && node /home/claude/secondary-application-/tools/khutwa-work/video/gaps.js 3.2
