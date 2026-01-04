# Bootstrap Admin User (Enhanced)
$payload = @{
    name = "Admin User"
    email = "admin@hrsync.com"
    username = "admin"
    password = "password123"
    role = "ADMIN"
} | ConvertTo-Json

function Try-Register ($port, $desc) {
    $url = "http://localhost:$port/auth/register"
    Write-Host "Trying $desc ($url)..." -NoNewline
    try {
        $response = Invoke-RestMethod -Uri $url -Method Post -Body $payload -ContentType "application/json"
        Write-Host " SUCCESS!" -ForegroundColor Green
        Write-Host "Response: $response"
        return $true
    } catch {
        Write-Host " FAILED." -ForegroundColor Red
        if ($_.Exception.Response) {
             # Try to read the error body
             try {
                $stream = $_.Exception.Response.GetResponseStream()
                if ($stream) {
                    $reader = New-Object System.IO.StreamReader($stream)
                    $body = $reader.ReadToEnd()
                    $json = $body | ConvertFrom-Json
                    Write-Host "  Error Message: " -NoNewline -ForegroundColor Red; Write-Host $json.message
                    if ($json.trace) {
                        Write-Host "  Stack Trace (Top 3 lines):" -ForegroundColor Yellow
                        ($json.trace -split "`n" | Select-Object -First 3) | ForEach-Object { Write-Host "    $_" -ForegroundColor Gray }
                    } else {
                        Write-Host "  Raw Body: $body" -ForegroundColor Red
                    }
                }
             } catch {}
             Write-Host "  Status: $($_.Exception.Response.StatusCode)"
        } else {
             Write-Host "  Error: $($_.Exception.Message)"
        }
        return $false
    }
}

Write-Host "--- Bootstrapping Admin User ---"

# 1. Try via Gateway
$gatewaySuccess = Try-Register 8080 "API Gateway"

if (-not $gatewaySuccess) {
    Write-Host "`nGateway failed. Trying Direct Service Port validation..." -ForegroundColor Yellow
    # 2. Try Direct Auth Service
    $directSuccess = Try-Register 8081 "Auth Service Direct"
    
    if ($directSuccess) {
        Write-Host "`n[DIAGNOSIS]: Auth Service is UP, but API Gateway routing is failing." -ForegroundColor Yellow
        Write-Host "Check Eureka (http://localhost:8761) to see if 'AUTH-SERVICE' is registered."
    } else {
        Write-Host "`n[DIAGNOSIS]: Auth Service is DOWN or unreachable." -ForegroundColor Red
        Write-Host "Please check the 'Auth Service' PowerShell window for errors."
    }
} else {
    Write-Host "`nAdmin User Successfully Created via Gateway!" -ForegroundColor Green
}
