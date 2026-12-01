# Demonstração de CI/CD

A cada `push` na `main`: testes, imagem Docker publicada no GitHub Container Registry e
publicação na VM por SSH.

## 1. Preparar a VM (uma vez)

No PowerShell, dentro desta pasta:

```powershell
scp -i "$HOME\.ssh\vm-demo_key.pem" setup-vm.sh azureuser@158.158.98.178:~
ssh -i "$HOME\.ssh\vm-demo_key.pem" azureuser@158.158.98.178 "bash setup-vm.sh"
```

Termina com `VM pronta.`

## 2. Criar o repositório

Em https://github.com/new, crie o repositório `demo-cicd`, vazio (sem README).

## 3. Cadastrar os segredos

No repositório: **Settings > Secrets and variables > Actions > New repository secret**.

| Nome | Valor |
|---|---|
| `SSH_HOST` | `158.158.98.178` |
| `SSH_USER` | `azureuser` |
| `SSH_PRIVATE_KEY` | conteúdo inteiro do `.pem` |

Para copiar a chave sem exibi-la:

```powershell
Get-Content -Raw "$HOME\.ssh\vm-demo_key.pem" | Set-Clipboard
```

## 4. Enviar o código

```powershell
git init -b main
git add .
git commit -m "feat: demonstração de CI/CD"
git remote add origin https://github.com/SamirSoaresDeMelo/demo-cicd.git
git push -u origin main
```

Acompanhe na aba **Actions**. Ao terminar, abra http://158.158.98.178

## 5. Na apresentação

1. Abra o site e mostre a versão e o commit.
2. No GitHub, edite `app/server.js`, mude o `TITULO` e faça o commit na `main`.
3. Na aba **Actions**, explique as três etapas enquanto rodam.
4. Recarregue o site: novo título e novo commit.
5. Logs ao vivo:
   `ssh -i "$HOME\.ssh\vm-demo_key.pem" azureuser@158.158.98.178 "cd /opt/demo && docker compose logs -f --tail 20"`
6. Métrica: abra http://158.158.98.178/metrics
7. Rollback: **Actions > CI/CD > Run workflow**, informando uma tag antiga
   (aparece no log da etapa "Publicar na VM").
