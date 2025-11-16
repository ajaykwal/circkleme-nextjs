#!/bin/bash
# Circkleme Next.js GCS Deployment Script

set -e  # Exit on error

echo "🏗️  Building Next.js site..."
npm run build

if [ $? -eq 0 ]; then
  echo "✅ Build successful! Deploying to Google Cloud Storage..."

  # Upload files from 'out' directory (Next.js static export)
  echo "📤 Uploading files to gs://circkleme-website/"
  gsutil -m rsync -R -d out/ gs://circkleme-website/

  echo "⚡ Setting cache headers..."
  # CSS and JS - 1 year cache
  gsutil -m setmeta -h "Cache-Control:public, max-age=31536000" 'gs://circkleme-website/**/*.css' 2>/dev/null || true
  gsutil -m setmeta -h "Cache-Control:public, max-age=31536000" 'gs://circkleme-website/**/*.js' 2>/dev/null || true
  gsutil -m setmeta -h "Cache-Control:public, max-age=31536000" 'gs://circkleme-website/images/**' 2>/dev/null || true

  # HTML files - 1 hour cache
  gsutil -m setmeta -h "Cache-Control:public, max-age=3600" 'gs://circkleme-website/**/*.html' 2>/dev/null || true

  echo ""
  echo "✅ Deployment complete!"
  echo "🌐 Website: https://www.circkleme.com"
  echo "📊 GCS URL: http://circkleme-website.storage.googleapis.com"
  echo ""
  echo "ℹ️  Note: CDN cache may take a few minutes to update globally"
else
  echo "❌ Build failed. Deployment aborted."
  exit 1
fi
