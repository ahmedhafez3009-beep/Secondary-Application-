#!/bin/bash
# duplicate top-level names across the template + L8B_p*.js
cd /home/claude/out/tools
cat /home/claude/secondary-application-/tools/khutwa-work/video/board_template.html L8B_p[0-9].js | grep -oE "^ ?(const|function|let) [A-Za-z_0-9]+|^(const|let) [A-Za-z_0-9]+(='[^']*')?(,[A-Za-z_0-9]+=)" | awk '{print $2}' | sed 's/=.*//' | sort | uniq -d
