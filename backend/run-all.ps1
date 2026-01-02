$services = @(
    @{ Path = "service-registry"; Name = "Service Registry" },
    @{ Path = "configuration-server"; Name = "Config Server" },
    @{ Path = "api-gateway"; Name = "API Gateway" },
    @{ Path = "auth-service"; Name = "Auth Service" },
    @{ Path = "hrsync-service"; Name = "HR Sync Service" }
)

# Load .env variables
$envFile = Join-Path $PSScriptRoot ".env"
if (Test-Path $envFile) {
    Get-Content $envFile | ForEach-Object {
        if ($_ -match "^\s*([^#=]+)=(.*)$") {
            $name = $matches[1].Trim()
            $value = $matches[2].Trim()
            if (($value.StartsWith("'") -and $value.EndsWith("'")) -or ($value.StartsWith('"') -and $value.EndsWith('"'))) {
                $value = $value.Substring(1, $value.Length - 2)
            }
            [System.Environment]::SetEnvironmentVariable($name, $value, [System.EnvironmentVariableTarget]::Process)
            Write-Host "Loaded env var: $name" -ForegroundColor Gray
        }
    }
} else {
    Write-Host ".env file not found at $envFile" -ForegroundColor Yellow
}

Write-Host "Starting Microservices..." -ForegroundColor Green

foreach ($service in $services) {
    $path = Join-Path $PSScriptRoot $service.Path
    $name = $service.Name
    Write-Host "Launching $name..." -ForegroundColor Cyan
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$path'; mvn spring-boot:run"
    Start-Sleep -Seconds 10
}

Write-Host "All services launch commands issued." -ForegroundColor Green
Write-Host "Please wait for them to initialize."
Write-Host "Check Eureka Dashboard at http://localhost:8761"
