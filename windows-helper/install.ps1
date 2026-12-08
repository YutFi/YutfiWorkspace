# One-time setup. Registers the yutfiworkspace:// link handler for the current user.
# No administrator rights needed. Run:  right-click > Run with PowerShell
$ErrorActionPreference = 'Stop'

$dest = Join-Path $env:LOCALAPPDATA 'YutfiWorkspace'
New-Item -ItemType Directory -Force -Path $dest | Out-Null
Copy-Item -Force (Join-Path $PSScriptRoot 'handler.ps1') (Join-Path $dest 'handler.ps1')

$key = 'HKCU:\Software\Classes\yutfiworkspace'
New-Item -Force -Path $key | Out-Null
Set-ItemProperty -Path $key -Name '(default)' -Value 'URL:YutfiWorkspace Folder Opener'
Set-ItemProperty -Path $key -Name 'URL Protocol' -Value ''
New-Item -Force -Path "$key\shell\open\command" | Out-Null
$cmd = "powershell.exe -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File `"$dest\handler.ps1`" `"%1`""
Set-ItemProperty -Path "$key\shell\open\command" -Name '(default)' -Value $cmd

Write-Host "Installed. Click 'Open Project Files' on the site. Your browser may ask once to allow opening the link."
