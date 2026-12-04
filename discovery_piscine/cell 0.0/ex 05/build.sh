cd ~/discovery_piscine/cell00
mkdir ex05
cd ex05
cat << 'EOF' > build.sh
#!/bin/sh
if [ "$#" -eq 0 ]; then
    echo "No arguments supplied"
else
    for arg in "$@"; do
        mkdir "ex$arg"
    done
fi
EOF
chmod +x build.sh
