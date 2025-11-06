#!/bin/bash
# Helper script to push to GitHub
# This requires GitHub authentication

echo "Attempting to push to GitHub..."
echo ""
echo "If this fails, please follow these steps:"
echo "1. Go to https://github.com/settings/tokens"
echo "2. Generate a new personal access token with 'repo' scope"
echo "3. Run: git push -u origin main"
echo "4. When prompted for username, enter your GitHub username"
echo "5. When prompted for password, paste the personal access token"
echo ""

# Try to push
git push -u origin main

