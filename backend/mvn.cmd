@echo off
setlocal

if exist "C:\Program Files\Java\jdk-17" (
    set "JAVA_HOME=C:\Program Files\Java\jdk-17"
    set "PATH=C:\Program Files\Java\jdk-17\bin;%PATH%"
)

set "MAVEN_BIN="
if exist "C:\Program Files\JetBrains\IntelliJ IDEA 2025.3.2\plugins\maven\lib\maven3\bin\mvn.cmd" (
    set "MAVEN_BIN=C:\Program Files\JetBrains\IntelliJ IDEA 2025.3.2\plugins\maven\lib\maven3\bin\mvn.cmd"
) else if exist "C:\Users\barou\.m2\wrapper\dists\apache-maven-3.9.12-bin\5nmfsn99br87k5d4ajlekdq10k\apache-maven-3.9.12\bin\mvn.cmd" (
    set "MAVEN_BIN=C:\Users\barou\.m2\wrapper\dists\apache-maven-3.9.12-bin\5nmfsn99br87k5d4ajlekdq10k\apache-maven-3.9.12\bin\mvn.cmd"
)

if "%MAVEN_BIN%"=="" (
    echo [ERREUR] Aucun binaire Maven trouve.
    exit /b 1
)

call "%MAVEN_BIN%" %*
exit /b %ERRORLEVEL%
