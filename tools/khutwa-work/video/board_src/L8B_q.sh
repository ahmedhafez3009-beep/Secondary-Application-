#!/bin/bash
# quick: build + chk + err only
cd /home/claude/out/tools && python3 L8B_build.py && python3 L8B_chk.py
export BOARD=/home/claude/out/khutwa_hist_board_L8B.html NODE_PATH=$(npm root -g)
cd /home/claude/out/L8B_work && node /home/claude/out/tools/L8B_err.js
