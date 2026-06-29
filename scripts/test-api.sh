#!/bin/bash
# API Integration Test Script
# Requires: backend running on localhost:3001 with seeded database

set -e
BASE_URL="http://localhost:3001"

echo "=== Feature Flag API Tests ==="
echo ""

# Health check
echo "1. Health Check"
curl -s "$BASE_URL/health" | jq .
echo ""

# Super Admin Login
echo "2. Super Admin Login"
SUPER_RESPONSE=$(curl -s -X POST "$BASE_URL/auth/super/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"superadmin@featureflags.com","password":"SuperAdmin@123"}')
echo "$SUPER_RESPONSE" | jq .
SUPER_TOKEN=$(echo "$SUPER_RESPONSE" | jq -r '.data.token')
echo ""

# Get Organizations
echo "3. Get Organizations"
curl -s "$BASE_URL/organizations" \
  -H "Authorization: Bearer $SUPER_TOKEN" | jq .
echo ""

# Create Organization
echo "4. Create Organization"
curl -s -X POST "$BASE_URL/organizations" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $SUPER_TOKEN" \
  -d '{"name":"Test Corp"}' | jq .
echo ""

# Org Admin Login
echo "5. Org Admin Login (Acme)"
ADMIN_RESPONSE=$(curl -s -X POST "$BASE_URL/auth/admin/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@acme.com","password":"Admin@123"}')
echo "$ADMIN_RESPONSE" | jq .
ADMIN_TOKEN=$(echo "$ADMIN_RESPONSE" | jq -r '.data.token')
echo ""

# Get Feature Flags
echo "6. Get Feature Flags (Acme)"
curl -s "$BASE_URL/features" \
  -H "Authorization: Bearer $ADMIN_TOKEN" | jq .
echo ""

# Create Feature Flag
echo "7. Create Feature Flag"
curl -s -X POST "$BASE_URL/features" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -d '{"featureKey":"test_feature","enabled":true}' | jq .
echo ""

# End User Login
echo "8. End User Login (Acme)"
USER_RESPONSE=$(curl -s -X POST "$BASE_URL/auth/user/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"user@acme.com","password":"User@123"}')
echo "$USER_RESPONSE" | jq .
USER_TOKEN=$(echo "$USER_RESPONSE" | jq -r '.data.token')
echo ""

# Check Feature - enabled
echo "9. Check Feature: dark_mode (should be enabled for Acme)"
curl -s -X POST "$BASE_URL/features/check" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $USER_TOKEN" \
  -d '{"featureKey":"dark_mode"}' | jq .
echo ""

# Check Feature - disabled
echo "10. Check Feature: beta_dashboard (should be disabled for Acme)"
curl -s -X POST "$BASE_URL/features/check" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $USER_TOKEN" \
  -d '{"featureKey":"beta_dashboard"}' | jq .
echo ""

# Unauthorized access test
echo "11. Unauthorized: End User trying to create feature flag (should fail)"
curl -s -X POST "$BASE_URL/features" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $USER_TOKEN" \
  -d '{"featureKey":"hacked","enabled":true}' | jq .
echo ""

echo "=== All tests completed ==="
