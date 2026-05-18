param(
    [string]$EcommerceName = $env:VERCEL_PROJECT_NAME_ECOMMERCE,
    [string]$StorybookName = $env:VERCEL_PROJECT_NAME_STORYBOOK,
    [string]$TeamScope = $env:VERCEL_ORG_ID
)

$token = $env:VERCEL_TOKEN
if (-not $token) {
    Write-Host "VERCEL_TOKEN missing"
    exit 1
}

if (-not $EcommerceName) {
    $EcommerceName = Read-Host "Nome do projeto Vercel para o ecommerce (ex: my-ecommerce)"
}
if (-not $StorybookName) {
    $StorybookName = Read-Host "Nome do projeto Vercel para o Storybook (ex: my-storybook)"
}

Write-Host "Usando token Vercel: ******** (nÃ£o exibido)"
if ($TeamScope) { Write-Host "Escopo/Team: $TeamScope" }

Write-Host "1) Build do Storybook"
npm run build-storybook
if ($LASTEXITCODE -ne 0) { Write-Error "Falha ao gerar Storybook"; exit 1 }

Write-Host "2) Deploy do Storybook para Vercel (irÃ¡ criar o projeto se nÃ£o existir)"
$deployCmd = "npx vercel ./storybook-static --prod --token $token --confirm --name $StorybookName"
if ($TeamScope) { $deployCmd += " --scope $TeamScope" }
Write-Host $deployCmd
Invoke-Expression $deployCmd
if ($LASTEXITCODE -ne 0) { Write-Error "Falha ao deploy do Storybook"; exit 1 }

Write-Host "3) Deploy do Ecommerce (Next.js) para Vercel (irÃ¡ criar o projeto se nÃ£o existir)"
$deployCmd2 = "npx vercel --prod --token $token --confirm --name $EcommerceName"
if ($TeamScope) { $deployCmd2 += " --scope $TeamScope" }
Write-Host $deployCmd2
Invoke-Expression $deployCmd2
if ($LASTEXITCODE -ne 0) { Write-Error "Falha ao deploy do Ecommerce"; exit 1 }

Write-Host "Pronto"



