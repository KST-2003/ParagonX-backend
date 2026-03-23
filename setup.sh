#!/bin/bash
# ─── Exclusivr Backend Setup Script ──────────────────────────────────────────
# Run this once: bash setup.sh

echo ""
echo "🚀 Exclusivr Backend Setup"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Copy .env if it doesn't exist
if [ ! -f .env ]; then
  cp .env.example .env
  echo "✅ Created .env from .env.example"
else
  echo "ℹ️  .env already exists, skipping copy"
fi

echo ""
echo "📝 Now edit your .env file with your values:"
echo ""
echo "   Required:"
echo "   MONGODB_URI   → Your MongoDB connection string"
echo "                   Local:  mongodb://localhost:27017/exclusivr"
echo "                   Atlas:  mongodb+srv://user:pass@cluster.mongodb.net/exclusivr"
echo ""
echo "   JWT_SECRET    → Any random long string (e.g. run: openssl rand -hex 32)"
echo ""
echo "   Optional (Cloudflare R2 for media storage):"
echo "   R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME"
echo ""
echo "   Run this to generate a secure JWT secret:"
echo "   openssl rand -hex 32"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "   After filling .env, run:  npm run seed"
echo "   Then start the server:    npm run dev"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
