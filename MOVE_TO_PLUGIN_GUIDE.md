# Moving Files to html-to-design-plugin Repository

## Current Status
- **Source Repository**: Personal-Website
- **Target Repository**: https://github.com/aymantaher0/html-to-design-plugin
- **Files to Move**: Everything (all HTML, CSS, JS, and documentation)
- **Git History**: Will be preserved (5 commits)

## Option 1: Using the Automated Script (Recommended)

```bash
cd /home/user/Personal-Website
chmod +x push-to-plugin.sh
./push-to-plugin.sh
```

## Option 2: Manual Steps

### Step 1: Navigate to the repository
```bash
cd /home/user/Personal-Website
```

### Step 2: Add the new repository as a remote
```bash
git remote add plugin https://github.com/aymantaher0/html-to-design-plugin.git
```

### Step 3: Push the current branch to the new repository
```bash
# Push to main branch in the new repository
git push plugin claude/design-to-code-conversion-l2i8l:main

# Or if you want to keep the same branch name
git push plugin claude/design-to-code-conversion-l2i8l
```

### Step 4: (Optional) Push all branches
```bash
git push plugin --all
```

### Step 5: (Optional) Push tags
```bash
git push plugin --tags
```

## Option 3: Using Git Bundle (If direct push doesn't work)

### Step 1: The bundle has already been created at:
```
/tmp/website-complete.bundle
```

### Step 2: Clone the target repository
```bash
cd /home/user
git clone https://github.com/aymantaher0/html-to-design-plugin.git
cd html-to-design-plugin
```

### Step 3: Apply the bundle
```bash
git pull /tmp/website-complete.bundle claude/design-to-code-conversion-l2i8l:main
```

### Step 4: Push to GitHub
```bash
git push origin main
```

## What Will Be Moved

### All Files:
- ✅ index.html
- ✅ about.html
- ✅ services.html
- ✅ blog.html
- ✅ blog-detail.html
- ✅ contact.html
- ✅ assets/css/style.css
- ✅ assets/css/style-rtl.css
- ✅ assets/js/main.js
- ✅ assets/js/language.js
- ✅ README.md
- ✅ LANGUAGE_GUIDE.md

### Git History (5 commits):
1. a2c18ea - Implement CSS-based dynamic language switching
2. 3e64e20 - Add complete Arabic (RTL) language support
3. 4ff8401 - Complete website with blog and contact pages
4. 4701580 - Convert design to code: Implement Future Transport website
5. 0f06ae5 - Initial commit

## After Moving

### Verify the move was successful:
```bash
# Check that files are in the new repository
git remote -v

# View the commit history
git log --oneline
```

### Update remote in current directory (optional):
If you want to continue working from this directory but push to the new repository:
```bash
git remote set-url origin https://github.com/aymantaher0/html-to-design-plugin.git
```

## Troubleshooting

### If push is rejected:
```bash
# Use force push (only if the target repository is empty or you're sure)
git push plugin claude/design-to-code-conversion-l2i8l:main --force
```

### If authentication fails:
1. Make sure you're logged into GitHub
2. You may need to use a personal access token instead of password
3. Or use SSH: `git remote set-url plugin git@github.com:aymantaher0/html-to-design-plugin.git`

### Check if target repository exists:
Visit: https://github.com/aymantaher0/html-to-design-plugin

If it doesn't exist, create it first on GitHub.

## Summary

All your website files are ready to be pushed to the new repository with full Git history preserved. Choose one of the options above based on your preference and access level.

**Recommended**: Use Option 1 (automated script) for the easiest experience.
