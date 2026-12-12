# Git Notes — sharpsharponeone

## Repo info
- Remote: https://github.com/Lamku/sharpsharponeone.git
- Branch: main
- GitHub account used for pushing: Lamku (kupuotf94@gmail.com)
- Local project path: C:\Users\USER\Downloads\sharpsharpone\project

## Daily workflow (the only 3 commands you need)
git add -A
git commit -m "describe what you changed"
git push

## Useful checks
git status              # what changed
git diff                # line-by-line changes
git log --oneline -10   # recent commits
git log origin/main -3  # what's on GitHub

## Commit history (as of 2026-12-12)
57d64ce | update title | Changed title in index.html
80bfd29 | update telegram bot token + update dashboard + remove support chat | New Telegram bot token, new Telegram group link added to dashboard, removed support chat
569ddd0 | (previous baseline) | State before the above changes

## Known issue solved: 403 "Permission denied to Solomon562"
Cause: Windows Credential Manager cached an old GitHub account (Solomon562)
that had no write access to Lamku/sharpsharponeone.

Fix:
& "$env:windir\System32\cmdkey.exe" /delete:git:https://github.com
git push    # then sign in in browser as Lamku

Note: git config user.name/user.email only affects commit authorship —
it does NOT control push permissions. Credentials live in Windows Credential Manager.

If you ever need to switch accounts again, repeat the cmdkey delete step.

## Security reminder: Telegram bot token
The Telegram bot token is currently committed in the repo.
If the repo is public, anyone can see and hijack the bot.

Recommended:
1. Make the repo private (GitHub -> Settings -> General -> Danger Zone -> Change visibility)
2. Move the token to a .env file, add .env to .gitignore,
   reference it via process.env.TELEGRAM_BOT_TOKEN
3. If the token was ever public, revoke it via @BotFather (/revoke) and use a new one

## LF/CRLF warning (harmless)
"warning: LF will be replaced by CRLF" — Windows line-ending conversion, safe to ignore.
To silence: git config --global core.autocrlf true

## VS Code alternative
Source Control panel (Ctrl+Shift+G): type message -> Commit -> Sync Changes.
