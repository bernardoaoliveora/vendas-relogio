@echo off
chcp 65001 > nul
echo ========================================================
echo   🚀 Publicador GitHub - Titan Pro (vendas-relogio)
echo ========================================================
echo.

set REMOTE_URL=https://github.com/bernardoaoliveora/vendas-relogio.git

echo [1/4] Verificando repositório Git local...
if not exist ".git" (
    echo Inicializando novo repositório Git...
    git init
)

echo.
echo [2/4] Configurando branch principal (main)...
git branch -M main

echo.
echo [3/4] Vinculando repositório remoto (%REMOTE_URL%)...
git remote remove origin 2>nul
git remote add origin %REMOTE_URL%

echo.
echo [4/4] Adicionando arquivos e preparando envio...
git add .
git status

echo.
set /p COMMIT_MSG="Deseja criar um novo commit? (Deixe em branco para pular ou digite a mensagem): "
if not "%COMMIT_MSG%"=="" (
    git commit -m "%COMMIT_MSG%"
)

echo.
echo ========================================================
echo   Enviando para o GitHub (git push -u origin main)...
echo ========================================================
git push -u origin main

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ✅ Sucesso! Seu repositório foi publicado no GitHub:
    echo 👉 https://github.com/bernardoaoliveora/vendas-relogio
) else (
    echo.
    echo ⚠️ Ocorreu um erro no push. Se for o primeiro push e o repositório remoto tiver README, use:
    echo    git pull origin main --rebase
    echo    git push -u origin main
)

echo.
pause
