#!/bin/bash
# Script to push all files with history to html-to-design-plugin repository

echo "=== Pushing Personal-Website to html-to-design-plugin ==="

cd /home/user/Personal-Website

# Add the new repository as a remote
git remote add plugin-repo https://github.com/aymantaher0/html-to-design-plugin.git

# Push the current branch to the new repository's main branch
git push plugin-repo claude/design-to-code-conversion-l2i8l:main

# If you also want to push tags
git push plugin-repo --tags

echo "=== Push complete! ==="
echo "All files with full Git history have been pushed to html-to-design-plugin"
echo "Repository URL: https://github.com/aymantaher0/html-to-design-plugin"
