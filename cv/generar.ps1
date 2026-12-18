<#
  Genera los PDF de los CV a partir de cv/*.html con Edge (sin cabeceras).
  Salida:
    docs/CV_tiempo-libre_es.pdf, docs/CV_tiempo-libre_eu.pdf,
    docs/CV_desarrollo_es.pdf,   docs/CV_desarrollo_en.pdf      -> PÚBLICOS, sin teléfono
    cv/privado/*_con-telefono.pdf                                -> con teléfono (para enviar tú; ignorado por git)
  Uso: powershell -ExecutionPolicy Bypass -File cv/generar.ps1
#>
$ErrorActionPreference = 'Stop'
$raiz = Split-Path -Parent $PSScriptRoot
$cv = Join-Path $raiz 'cv'
$edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") |
  Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { throw 'No se encuentra Microsoft Edge.' }

New-Item -ItemType Directory -Force (Join-Path $cv 'privado') | Out-Null

# El teléfono vive solo en cv/privado/telefono.txt (ignorado por git) para que no quede en el repositorio público
$fTel = Join-Path $cv 'privado\telefono.txt'
$tel = if (Test-Path $fTel) { (Get-Content $fTel -Raw -Encoding UTF8).Trim() } else { $null }
if (-not $tel) { Write-Host 'AVISO: no hay cv/privado/telefono.txt; solo se generan los PDF publicos (sin telefono).' }

function Render($html, $hash, $salida) {
  $url = ([System.Uri](Join-Path $cv $html)).AbsoluteUri + $hash
  & $edge --headless=new --disable-gpu --no-pdf-header-footer --run-all-compositor-stages-before-draw `
    --virtual-time-budget=4000 "--print-to-pdf=$salida" $url | Out-Null
  Start-Sleep -Milliseconds 500
  if (-not (Test-Path $salida)) { throw "No se generó $salida" }
  Write-Host "OK  $salida"
}

# html de origen, nombre de salida
$cvs = @(
  @('tiempo-libre.html',    'tiempo-libre_es'),
  @('tiempo-libre.eu.html', 'tiempo-libre_eu'),
  @('desarrollo.html',      'desarrollo_es'),
  @('desarrollo.en.html',   'desarrollo_en')
)
foreach ($c in $cvs) {
  Render $c[0] ''               (Join-Path $raiz "docs\CV_$($c[1]).pdf")
  if ($tel) { Render $c[0] ('#tel=' + [System.Uri]::EscapeDataString($tel)) (Join-Path $cv "privado\CV_$($c[1])_con-telefono.pdf") }
}
