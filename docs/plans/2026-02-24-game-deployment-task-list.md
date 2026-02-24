# Game Deployment Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Deploy the "3 Times Table Magic Adventure" game to GitHub and Vercel.

**Architecture:** Initialize a local Git repository, set up SSH authentication for GitHub, push the code to a remote repository, and link it to Vercel for hosting.

**Tech Stack:** Git, SSH, GitHub, Vercel.

---

### Task 1: Initialize Git and Initial Commit

**Files:**
- Modify: `c:\PandP\.gitignore` (ensure it exists and has basic excludes)

**Step 1: Create .gitignore if not exists**
Run: `Write-Output "node_modules/`n.vercel/`n.env" | Out-File -FilePath c:\PandP\.gitignore -Encoding utf8 -Force`
Expected: File created or updated.

**Step 2: Initialize Git**
Run: `git init` in `c:\PandP`
Expected: "Initialized empty Git repository"

**Step 3: Stage and Commit Files**
Run: `git add .` then `git commit -m "feat: initial commit of 3 Times Table Magic Adventure"`
Expected: "[main (root-commit)] ..."

---

### Task 2: Generate SSH Key

**Files:**
- Create: `~/.ssh/id_ed25519` and `~/.ssh/id_ed25519.pub`

**Step 1: Check if key exists**
Run: `ls ~/.ssh/id_ed25519.pub`
Expected: Error (if not found) or file path.

**Step 2: Generate Key (if not exists)**
Run: `ssh-keygen -t ed25519 -C "pierregebraeel@example.com" -f "$HOME/.ssh/id_ed25519" -N ""`
Expected: "Your public key has been saved in..."

**Step 3: Display Public Key for User**
Run: `cat ~/.ssh/id_ed25519.pub`
Expected: String starting with `ssh-ed25519 ...`

---

### Task 3: Connect to GitHub and Push

**Files:**
- Modify: Local Git configuration

**Step 1: Add Remote**
Run: `git remote add origin git@github.com:pierregebraeel/timetable.git`
Expected: Success.

**Step 2: Push to GitHub**
Run: `git branch -M main` then `git push -u origin main`
Expected: Success (after user adds SSH key to GitHub).

---

### Task 4: Final Verification and Vercel Instructions

**Step 1: Final Success Report**
Provide the user with the direct link to the GitHub repository and instructions to import it into Vercel.
Expected: User is ready to host the game.
