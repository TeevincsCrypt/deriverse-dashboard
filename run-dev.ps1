# Find and run npm (use when npm is not on PATH)
$npmPaths = @(
    "$env:ProgramFiles\nodejs\npm.cmd",
    "${env:ProgramFiles(x86)}\nodejs\npm.cmd",
    "$env:APPDATA\npm\npm.cmd",
    "$env:LOCALAPPDATA\Programs\nodejs\npm.cmd"
)

# Also check if nvm/fnm put node in PATH for current user
$nodeDir = (Get-Command node -ErrorAction SilentlyContinue).Source
if ($nodeDir) {
    $npmFromNode = Join-Path (Split-Path $nodeDir) "npm.cmd"
    if (Test-Path $npmFromNode) { $npmPaths = @($npmFromNode) + $npmPaths }
}

$npmCmd = $null
foreach ($p in $npmPaths) {
    if (Test-Path $p) {
        $npmCmd = $p
        break
    }
}

if (-not $npmCmd) {
    Write-Host "Node.js/npm was not found. Please install Node.js:" -ForegroundColor Yellow
    Write-Host "  1. Go to https://nodejs.org"
    Write-Host "  2. Download the LTS version and run the installer"
    Write-Host "  3. Leave 'Add to PATH' checked, then restart this terminal"
    exit 1
}

$argsToUse = if ($args.Count -gt 0) { $args } else { @("run", "dev") }
& $npmCmd @argsToUse
