# ========================================================
#   🚀 Script de Publicação GitHub - Titan Pro Smartwatch
#   DevOps Automation - Conexão e Publicação
# ========================================================

$ErrorActionPreference = "Continue"
$RemoteUrl = "https://github.com/bernardoaoliveora/vendas-relogio.git"

Write-Host "========================================================" -ForegroundColor Cyan
Write-Host "  🚀 Conectando e Publicando no GitHub: vendas-relogio" -ForegroundColor Cyan
Write-Host "  Usuário: bnwebstudio | Repositório: $RemoteUrl" -ForegroundColor DarkGray
Write-Host "========================================================" -ForegroundColor Cyan
Write-Host ""

# 1. Inicializar Git local se necessário
if (-not (Test-Path ".git")) {
    Write-Host "[1/4] Inicializando repositório Git local..." -ForegroundColor Yellow
    git init
} else {
    Write-Host "[1/4] Repositório Git local já inicializado." -ForegroundColor Green
}

# 2. Configurar branch principal
Write-Host "[2/4] Definindo branch padrão como 'main'..." -ForegroundColor Yellow
git branch -M main

# 3. Configurar remoto
Write-Host "[3/4] Configurando remote origin: $RemoteUrl" -ForegroundColor Yellow
git remote remove origin 2>$null
git remote add origin $RemoteUrl

# 4. Adicionar arquivos e verificar status
Write-Host "[4/4] Adicionando arquivos rastreados..." -ForegroundColor Yellow
git add .
git status -s

Write-Host ""
$commitInput = Read-Host "Deseja criar um commit agora? Digite a mensagem (ou deixe vazio para prosseguir com os commits atuais)"
if (![string]::IsNullOrWhiteSpace($commitInput)) {
    git commit -m "$commitInput"
}

Write-Host ""
Write-Host "Executando push para o GitHub (origin main)..." -ForegroundColor Cyan
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✅ Projeto publicado com sucesso no GitHub!" -ForegroundColor Green
    Write-Host "👉 $RemoteUrl" -ForegroundColor Green
} else {
    Write-Host ""
    Write-Host "⚠️ Ocorreu uma pendência no push direto. Se o repositório remoto já contiver arquivos, execute:" -ForegroundColor Yellow
    Write-Host "   git pull origin main --rebase --allow-unrelated-histories" -ForegroundColor White
    Write-Host "   git push -u origin main" -ForegroundColor White
}
