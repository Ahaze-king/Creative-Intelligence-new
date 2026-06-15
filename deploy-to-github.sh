#!/bin/bash

# Creative Intelligence Studio - GitHub Deployment Script
# This script will push your project to GitHub and set up GitHub Pages

set -e

echo "🚀 Creative Intelligence Studio - GitHub Deployment"
echo "=================================================="
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this script from the project root."
    exit 1
fi

echo "✅ Project directory confirmed"
echo ""

# Check git status
echo "📋 Checking git status..."
git status --short
echo ""

# Confirm with user
echo "🔍 Repository: https://github.com/alonhaze7/Creative-Intelligence-new.git"
echo "📦 Branch: main"
echo ""
read -p "Do you want to push to GitHub? (y/n) " -n 1 -r
echo ""

if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "❌ Deployment cancelled"
    exit 0
fi

# Try to authenticate with GitHub CLI
echo "🔐 Authenticating with GitHub..."
if command -v gh &> /dev/null; then
    echo "Using GitHub CLI..."
    gh auth status || {
        echo "⚠️  GitHub CLI needs authentication"
        echo "Please run: gh auth login"
        exit 1
    }
else
    echo "⚠️  GitHub CLI not found. Will use git push with current credentials."
fi

# Push to GitHub
echo ""
echo "📤 Pushing to GitHub..."
git push -u origin main || {
    echo ""
    echo "❌ Push failed. Please check your authentication."
    echo ""
    echo "Try one of these solutions:"
    echo "  1. Run: gh auth login"
    echo "  2. Configure SSH key: https://docs.github.com/en/authentication/connecting-to-github-with-ssh"
    echo "  3. Use Personal Access Token: https://github.com/settings/tokens"
    exit 1
}

echo ""
echo "✅ Successfully pushed to GitHub!"
echo ""
echo "📝 Next Steps:"
echo "  1. Go to: https://github.com/alonhaze7/Creative-Intelligence-new"
echo "  2. Click 'Settings' → 'Pages'"
echo "  3. Under 'Source', select 'GitHub Actions'"
echo "  4. Wait 2-3 minutes for deployment"
echo ""
echo "🌐 Your site will be available at:"
echo "   https://alonhaze7.github.io/Creative-Intelligence-new/"
echo ""
echo "🎉 Deployment script completed!"
