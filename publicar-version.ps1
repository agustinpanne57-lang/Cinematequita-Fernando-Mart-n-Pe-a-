$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot

function Invoke-Git {
    param([Parameter(Mandatory = $true)][string[]]$GitArgs)
    & git @GitArgs
    if ($LASTEXITCODE -ne 0) {
        throw "Git devolvio un error al ejecutar: git $($GitArgs -join ' ')"
    }
}

function Get-GitText {
    param([Parameter(Mandatory = $true)][string[]]$GitArgs)
    $result = & git @GitArgs 2>&1
    if ($LASTEXITCODE -ne 0) {
        throw "No se pudo ejecutar: git $($GitArgs -join ' ')`n$($result | Out-String)"
    }
    return (($result | Out-String).Trim())
}

try {
    Write-Host ''
    Write-Host 'CINEMATEQUITA FERNANDO MARTIN PENA' -ForegroundColor Cyan
    Write-Host 'Publicador de versiones' -ForegroundColor Cyan
    Write-Host '-----------------------------------------------'

    if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
        throw 'No se encontro Git. Instala Git for Windows: https://git-scm.com/download/win'
    }
    if (-not (Test-Path -LiteralPath (Join-Path $PSScriptRoot '.git'))) {
        throw 'Esta carpeta no es un repositorio Git. Primero clona tu repositorio de GitHub en esta computadora y copia aqui los archivos del proyecto.'
    }

    $remoteUrl = Get-GitText -GitArgs @('remote', 'get-url', 'origin')
    if ([string]::IsNullOrWhiteSpace($remoteUrl)) {
        throw 'El repositorio no tiene configurado el remoto origin.'
    }
    $branch = Get-GitText -GitArgs @('branch', '--show-current')
    if ([string]::IsNullOrWhiteSpace($branch)) {
        throw 'No se pudo identificar la rama actual. Abri la rama principal del repositorio e intenta nuevamente.'
    }

    $packagePath = Join-Path $PSScriptRoot 'package.json'
    if (-not (Test-Path -LiteralPath $packagePath)) {
        throw 'No se encontro package.json.'
    }
    $packageText = [System.IO.File]::ReadAllText($packagePath)
    $versionPattern = '(?m)^(\s*"version"\s*:\s*")(\d+)\.(\d+)\.(\d+)(")'
    $match = [regex]::Match($packageText, $versionPattern)
    if (-not $match.Success) {
        throw 'No pude leer la version semantica de package.json.'
    }

    $major = [int]$match.Groups[2].Value
    $minor = [int]$match.Groups[3].Value
    $patch = [int]$match.Groups[4].Value
    $currentVersion = "$major.$minor.$patch"

    Write-Host "Repositorio: $remoteUrl"
    Write-Host "Rama:        $branch"
    Write-Host "Version:     $currentVersion"
    Write-Host ''
    Write-Host 'Que tipo de version queres publicar?'
    Write-Host '  P = correccion o mejora pequena (recomendado)'
    Write-Host '  M = nuevas funciones compatibles'
    Write-Host '  A = cambio importante'
    $choice = Read-Host 'Elegir [P/M/A], Enter para P'
    if ([string]::IsNullOrWhiteSpace($choice)) { $choice = 'P' }
    switch ($choice.Trim().ToUpperInvariant()) {
        'P' { $patch++ }
        'M' { $minor++; $patch = 0 }
        'A' { $major++; $minor = 0; $patch = 0 }
        default { throw 'Opcion invalida. Ejecuta el publicador y elegi P, M o A.' }
    }
    $newVersion = "$major.$minor.$patch"
    $tag = "v$newVersion"

    $localTag = Get-GitText -GitArgs @('tag', '--list', $tag)
    if (-not [string]::IsNullOrWhiteSpace($localTag)) {
        throw "La etiqueta $tag ya existe localmente. No voy a sobrescribirla."
    }
    $remoteTag = Get-GitText -GitArgs @('ls-remote', '--tags', 'origin', "refs/tags/$tag")
    if (-not [string]::IsNullOrWhiteSpace($remoteTag)) {
        throw "La etiqueta $tag ya existe en GitHub. Cambia la version antes de publicar."
    }

    Write-Host ''
    Write-Host "Se va a publicar $tag" -ForegroundColor Yellow
    Write-Host 'El proceso guardara los cambios, los subira a GitHub y creara la version.'
    Write-Host 'GitHub Actions construira el instalador de Windows automaticamente.'
    $confirm = Read-Host 'Continuar? [S/N]'
    if ($confirm.Trim().ToUpperInvariant() -notin @('S', 'SI', 'Y', 'YES')) {
        Write-Host 'Publicacion cancelada. No se modificaron archivos.' -ForegroundColor Yellow
        exit 0
    }

    $replacement = $match.Groups[1].Value + $newVersion + $match.Groups[5].Value
    $newPackageText = $packageText.Substring(0, $match.Index) + $replacement + $packageText.Substring($match.Index + $match.Length)
    [System.IO.File]::WriteAllText($packagePath, $newPackageText, [System.Text.UTF8Encoding]::new($false))

    # Mantiene actualizado el nombre del instalador mencionado en el README.
    $readmePath = Join-Path $PSScriptRoot 'README.md'
    if (Test-Path -LiteralPath $readmePath) {
        $readmeText = [System.IO.File]::ReadAllText($readmePath)
        $readmeText = [regex]::Replace($readmeText, 'Cinematequita-Setup-\d+\.\d+\.\d+\.exe', "Cinematequita-Setup-$newVersion.exe")
        [System.IO.File]::WriteAllText($readmePath, $readmeText, [System.Text.UTF8Encoding]::new($false))
    }

    Write-Host ''
    Write-Host 'Preparando archivos...' -ForegroundColor Cyan
    Invoke-Git -GitArgs @('add', '-A')

    $stagedFiles = Get-GitText -GitArgs @('diff', '--cached', '--name-only')
    $unsafeFiles = @($stagedFiles -split "`r?`n" | Where-Object {
        $_ -match '(^|/)(settings\.json|library\.json|\.env($|\.)|.*\.backup\.json)$'
    })
    if ($unsafeFiles.Count -gt 0) {
        throw "Detecte posibles archivos privados en el conjunto a publicar:`n$($unsafeFiles -join "`n")`nQuitalos del repositorio antes de continuar. No publiques tu token de TMDB ni datos personales."
    }
    if ([string]::IsNullOrWhiteSpace($stagedFiles)) {
        throw 'No hay cambios para publicar.'
    }

    Write-Host ''
    Write-Host 'Archivos que se van a subir:' -ForegroundColor Cyan
    Write-Host $stagedFiles
    Write-Host ''
    Invoke-Git -GitArgs @('commit', '-m', "Release $tag")
    Invoke-Git -GitArgs @('push', '-u', 'origin', $branch)
    Invoke-Git -GitArgs @('tag', '-a', $tag, '-m', "Cinematequita $tag")
    Invoke-Git -GitArgs @('push', 'origin', $tag)

    Write-Host ''
    Write-Host "Publicado: $tag" -ForegroundColor Green
    Write-Host 'GitHub Actions esta creando el instalador de Windows.'
    Write-Host 'Cuando termine, vas a encontrarlo en la seccion Releases de GitHub.'

    $slug = $remoteUrl -replace '^https?://github\.com/', ''
    $slug = $slug -replace '^git@github\.com:', ''
    $slug = $slug -replace '\.git$', ''
    if ($slug -match '^[^/]+/[^/]+$') {
        Start-Process "https://github.com/$slug/actions"
    }
}
catch {
    Write-Host ''
    Write-Host 'NO SE PUDO COMPLETAR LA PUBLICACION' -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    Write-Host ''
    Write-Host 'No vuelvas a ejecutar el publicador si ya se creo un commit. Revisa el estado del repositorio o consulta el error.' -ForegroundColor Yellow
    exit 1
}
