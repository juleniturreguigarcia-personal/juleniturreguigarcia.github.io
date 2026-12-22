<#
  Añade (o actualiza) la versión ?v=<hash> a los archivos locales referenciados
  desde las páginas de la web (css/, js/, docs/ e images/) en TODOS los index.html
  del repositorio (raíz y subcarpetas como tiempo-libre/, desarrollo/...).
  Se ignoran cv/, .git/ y .superpowers/.

  El hash se calcula a partir del CONTENIDO del archivo, así que la URL
  solo cambia cuando el archivo cambia. Lo ejecuta el hook pre-commit
  antes de cada commit.

  Uso local (solo muestra el resultado, no escribe):
    powershell -ExecutionPolicy Bypass -File scripts/versionar-assets.ps1 -DryRun
#>

param(
  [switch]$DryRun
)

$ErrorActionPreference = 'Stop'

# Carpeta raíz del repositorio
$raiz = Split-Path -Parent $PSScriptRoot

# (-Include se ignora junto a -LiteralPath en Windows PowerShell 5.1: se filtra por nombre)
$paginas = Get-ChildItem -LiteralPath $raiz -Recurse -File |
  Where-Object { $_.Name -in 'index.html','404.html' -and $_.FullName -notmatch '[\\/](\.git|\.superpowers|taste|\.claude|cv|node_modules)[\\/]' }

# Coincide con href="..." y src="..." que apunten a css/, js/, docs/ o images/
# (con o sin ../ delante), tenga o no ya un ?v=...
$patron = '(?<attr>href|src|poster)="(?<pre>/|(?:\.\./)*)(?<ruta>(?:css|js|docs|images)/[^"?]+)(?:\?v=[^"]*)?"'

$utf8SinBom = New-Object System.Text.UTF8Encoding($false)
$total = 0

foreach ($pagina in $paginas) {
  $html = [System.IO.File]::ReadAllText($pagina.FullName, [System.Text.Encoding]::UTF8)

  $htmlNuevo = [regex]::Replace($html, $patron, {
    param($m)

    $ruta = $m.Groups['ruta'].Value
    $archivo = Join-Path $raiz $ruta

    if (-not (Test-Path -LiteralPath $archivo)) {
      throw "$($pagina.FullName) referencia un archivo que no existe: $ruta"
    }

    # Hash corto (8 caracteres) del contenido del archivo
    $hash = (Get-FileHash -LiteralPath $archivo -Algorithm SHA256).Hash.Substring(0, 8).ToLowerInvariant()

    '{0}="{1}{2}?v={3}"' -f $m.Groups['attr'].Value, $m.Groups['pre'].Value, $ruta, $hash
  })

  $n = ([regex]::Matches($htmlNuevo, '\?v=[0-9a-f]{8}')).Count
  $total += $n

  if ($DryRun) {
    Write-Host "[DryRun] $($pagina.FullName): $n referencias versionadas"
  } elseif ($htmlNuevo -ne $html) {
    # Guardar en UTF-8 sin BOM
    [System.IO.File]::WriteAllText($pagina.FullName, $htmlNuevo, $utf8SinBom)
  }
}

if ($DryRun) { Write-Host "Total: $total referencias en $($paginas.Count) paginas (no se ha escrito nada)" }
