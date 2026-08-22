# ========================================================
#   🚀 Script de Publicação GitHub - Titan Pro Smartwatch
# ========================================================

$RemoteUrl = "https://github.com/bernardoaoliveora/vendas-relogio.git"

Write-Host "========================================================" -ForegroundColor Cyan
Write-Host "  🚀 Conectando e Publicando no GitHub: vendas-relogio" -ForegroundColor Cyan
Write-Host "========================================================" -ForegroundColor Cyan
Write-Host ""

# 1. Inicializar git se necessário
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

# 4. Status e Commit
Write-Host "[4/4] Adicionando arquivos ao stage..." -ForegroundColor Yellow
git add .
git status

Write-Host ""
Write-Host "Executando push para o GitHub..." -ForegroundColor Cyan
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✅ Projeto publicado com sucesso no GitHub!" -ForegroundColor Green
    Write-Host "👉 https://github.com/bernardoaoliveora/vendas-relogio" -ForegroundColor Green
} else {
    Write-Host ""
    Write-Host "⚠️ Atenção: Se o GitHub exigir autenticação ou se houver conflitos iniciais, execute:" -ForegroundColor Red
    Write-Host "   git pull origin main --allow-unrelated-histories --rebase" -ForegroundColor Yellow
    Write-Host "   git push -u origin main" -ForegroundColor Yellow
}
