#!/bin/bash
cd /c/Users/Administrator/Desktop/test/quotes-shorts
git config user.email "user@example.com"
git config user.name "User"
git commit -m "feat: initial quotes youtube shorts remotion project"
git branch -M main
git remote add origin https://github.com/SongMinGyolove/youtube.git
git push -u origin main
