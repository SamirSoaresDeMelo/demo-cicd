#!/usr/bin/env bash
# Prepara a VM: instala o Docker e cria a pasta da aplicação.
set -euo pipefail
sudo apt-get update
sudo apt-get install -y ca-certificates curl
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker "$USER"
sudo mkdir -p /opt/demo
sudo chown "$USER":"$USER" /opt/demo
sudo docker --version
sudo docker compose version
echo "VM pronta."
