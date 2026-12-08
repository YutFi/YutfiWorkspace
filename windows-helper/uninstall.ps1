Remove-Item -Recurse -Force 'HKCU:\Software\Classes\yutfiworkspace' -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force (Join-Path $env:LOCALAPPDATA 'YutfiWorkspace') -ErrorAction SilentlyContinue
Write-Host "Removed."
