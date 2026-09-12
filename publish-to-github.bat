@echo off
chcp 65001 > nul
echo ========================================================
echo   🚀 Publicador GitHub - Titan Pro (vendas-relogio)
echo   DevOps Script - Conexão e Publicação
echo ========================================================
echo.

set REMOTE_URL=https://github.com/bernardoaoliveora/vendas-relogio.git

echo [1/4] Verificando repositório Git local...
if not exist ".git" (
    echo Inicializando novo repositório Git local...
    git init
) else (
    echo Repositório Git já inicializado.
)

echo.
echo [2/4] Definindo branch principal (main)...
git branch -M main

echo.
echo [3/4] Configurando repositório remoto (%REMOTE_URL%)...
git remote remove origin 2>nul
git remote add origin %REMOTE_URL%

echo.
echo [4/4] Adicionando arquivos ao stage...
git add .
git status -s

echo.
echo ========================================================
echo   Deseja criar um commit agora?
echo ========================================================
set /p COMMIT_MSG="Digite a mensagem do commit (ou pressione ENTER para pular): "
if not "%COMMIT_MSG%"=="" (
    git commit -m "%COMMIT_MSG%"
)

echo.
echo ========================================================
echo   Enviando commits para o GitHub (git push -u origin main)...
echo ========================================================
git push -u origin main

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ✅ Sucesso! Projeto publicado com sucesso no GitHub:
    echo 👉 %REMOTE_URL%
) else (
    echo.
    echo ⚠️ Ocorreu um problema no push direto.
    echo Se o repositório remoto já possuir commits ou README, execute:
    echo    git pull origin main --rebase --allow-unrelated-histories
    echo    git push -u origin main
)

echo.
pause
