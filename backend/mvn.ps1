param(
    [Parameter(ValueFromRemainingArguments = $true)]
    [string[]]$Arguments
)

$env:JAVA_HOME = "C:\Program Files\Java\jdk-17"
$env:Path = "C:\Program Files\Java\jdk-17\bin;" + $env:Path

$mavenBin = "C:\Program Files\JetBrains\IntelliJ IDEA 2025.3.2\plugins\maven\lib\maven3\bin\mvn.cmd"
if (-not (Test-Path $mavenBin)) {
    $mavenBin = (Get-ChildItem "$HOME\.m2\wrapper\dists" -Recurse -Filter "mvn.cmd" -ErrorAction SilentlyContinue | Select-Object -First 1).FullName
}

if (-not $mavenBin) {
    Write-Error "Aucun binaire Maven trouv?."
    exit 1
}

& $mavenBin @Arguments
