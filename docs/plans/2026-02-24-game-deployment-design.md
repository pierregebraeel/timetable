# Design Document: Game Deployment to GitHub and Vercel

**Date:** 2026-02-24
**Topic:** Deploying "3 Times Table Magic Adventure" to the web.

## Purpose
The user wants to publish their kids' math game on the web. The first step is setting up a GitHub account and repository, followed by deploying to Vercel for automated hosting.

## Architecture & Process Flow

1.  **Local Git Repository**:
    *   Initialize Git in `c:\PandP`.
    *   Commit `index.html`, `script.js`, `styles.css`, and `assets/`.
2.  **SSH Authentication**:
    *   Generate a new SSH key (`id_ed25519`).
    *   Provide the public key to the user for GitHub configuration.
3.  **GitHub Connection**:
    *   Link to `git@github.com:pierregebraeel/timetable.git`.
    *   Push local changes to the main branch.
4.  **Vercel Integration**:
    *   User imports the GitHub repository into Vercel.
    *   Subsequent pushes from the agent will trigger automatic redeployments.

## Future Plans (Out of Scope for Initial Deployment)
*   Selectable time tables (1-12).
*   Randomize questions.
*   Levels and scoring system.
*   Music and sound effects ("Amazing!", "Waw!").

## Success Criteria
*   Code is versioned in GitHub.
*   The game is accessible via a public Vercel URL.
*   The developer (Antigravity) can update the live site via `git push`.
