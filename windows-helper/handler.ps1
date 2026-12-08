# Called by Windows when you click "Open Project Files" (yutfiworkspace://open?kind=...&path=...).
# It only ever opens File Explorer. It never runs the file it points to.
param([string]$Url)

$query = ($Url -split '\?', 2)[1]
$params = @{}
foreach ($pair in ($query -split '&')) {
    $kv = $pair -split '=', 2
    if ($kv.Count -eq 2) { $params[$kv[0]] = [System.Uri]::UnescapeDataString($kv[1]) }
}

$path = $params['path']
if (-not $path) { exit 1 }

Add-Type -AssemblyName System.Windows.Forms
if (-not (Test-Path -LiteralPath $path)) {
    [System.Windows.Forms.MessageBox]::Show("Path not found:`n$path`n`nCheck the path in data/paths.local.json and that you are on the company network.", "YutfiWorkspace") | Out-Null
    exit 1
}

if ((Get-Item -LiteralPath $path).PSIsContainer) {
    Start-Process explorer.exe -ArgumentList "`"$path`""
} else {
    # Highlight the file in its folder instead of launching it (macros stay closed).
    Start-Process explorer.exe -ArgumentList "/select,`"$path`""
}
