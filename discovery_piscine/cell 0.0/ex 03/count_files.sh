cd ~/discovery_piscine/cell00
mkdir ex03
cd ex03
cat << 'EOF' > count_files.sh
#!/bin/sh
find . -maxdepth 1 \( -type f -o -type d \) | wc -l | tr -d ' '
EOF
chmod +x count_files.sh
