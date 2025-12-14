#!/bin/bash

# Script to replace unauthorized colors with approved palette colors
# Approved: #003049 (primary-900), #2A9D8F (primary-500), #7CD6C9 (accent-500)
# #F5F5F5 (neutral-50), #BABABA (neutral-200), #4A4A4A (neutral-500), #2D2D2D (neutral-700)

cd /home/user/webapp/EduHub-Pro-NextJS/src/pages

# Replace unauthorized blue colors
sed -i 's/blue-50/neutral-50/g' *.tsx
sed -i 's/blue-100/accent-50/g' *.tsx
sed -i 's/blue-500/primary-500/g' *.tsx
sed -i 's/blue-600/primary-500/g' *.tsx
sed -i 's/blue-700/primary-900/g' *.tsx
sed -i 's/blue-800/primary-900/g' *.tsx
sed -i 's/blue-900/primary-900/g' *.tsx

# Replace unauthorized purple colors
sed -i 's/purple-50/accent-50/g' *.tsx
sed -i 's/purple-100/accent-50/g' *.tsx
sed -i 's/purple-500/primary-500/g' *.tsx
sed -i 's/purple-600/accent-500/g' *.tsx
sed -i 's/purple-700/primary-900/g' *.tsx
sed -i 's/purple-800/primary-900/g' *.tsx
sed -i 's/purple-900/primary-900/g' *.tsx

# Replace unauthorized pink colors
sed -i 's/pink-50/accent-50/g' *.tsx
sed -i 's/pink-100/accent-50/g' *.tsx
sed -i 's/pink-500/accent-500/g' *.tsx
sed -i 's/pink-600/accent-500/g' *.tsx
sed -i 's/pink-700/primary-500/g' *.tsx
sed -i 's/pink-800/primary-900/g' *.tsx
sed -i 's/pink-900/primary-900/g' *.tsx

# Replace unauthorized green colors
sed -i 's/green-50/accent-50/g' *.tsx
sed -i 's/green-100/accent-50/g' *.tsx
sed -i 's/green-500/primary-500/g' *.tsx
sed -i 's/green-600/accent-500/g' *.tsx
sed -i 's/green-700/primary-900/g' *.tsx

# Replace unauthorized orange colors
sed -i 's/orange-50/accent-50/g' *.tsx
sed -i 's/orange-100/accent-50/g' *.tsx
sed -i 's/orange-500/accent-500/g' *.tsx
sed -i 's/orange-600/primary-500/g' *.tsx
sed -i 's/orange-700/primary-900/g' *.tsx

# Replace unauthorized indigo colors
sed -i 's/indigo-50/accent-50/g' *.tsx
sed -i 's/indigo-100/accent-50/g' *.tsx
sed -i 's/indigo-500/primary-500/g' *.tsx
sed -i 's/indigo-600/primary-500/g' *.tsx
sed -i 's/indigo-700/primary-900/g' *.tsx
sed -i 's/indigo-800/primary-900/g' *.tsx
sed -i 's/indigo-900/primary-900/g' *.tsx

# Replace unauthorized teal colors (keep teal as primary)
sed -i 's/teal-50/accent-50/g' *.tsx
sed -i 's/teal-100/accent-50/g' *.tsx
sed -i 's/teal-500/primary-500/g' *.tsx
sed -i 's/teal-600/primary-500/g' *.tsx
sed -i 's/teal-700/primary-900/g' *.tsx
sed -i 's/teal-800/primary-900/g' *.tsx
sed -i 's/teal-900/primary-900/g' *.tsx

echo "Color replacement complete!"
