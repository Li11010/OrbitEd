# 学途导航后端验证脚本
Write-Host "🧪 开始测试后端服务..." -ForegroundColor Cyan

$baseUrl = "http://localhost:3000"

# 1. 测试健康检查
Write-Host "`n1️⃣ 测试健康检查..." -ForegroundColor Yellow
try {
    $health = Invoke-RestMethod -Uri "$baseUrl/" -Method GET -TimeoutSec 5
    Write-Host "✅ 健康检查通过: $($health.message)" -ForegroundColor Green
} catch {
    Write-Host "❌ 健康检查失败: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}

# 2. 测试获取课程列表
Write-Host "`n2️⃣ 测试获取课程列表..." -ForegroundColor Yellow
try {
    $courses = Invoke-RestMethod -Uri "$baseUrl/api/courses" -Method GET -TimeoutSec 5
    Write-Host "✅ 成功获取 $($courses.Count) 门课程" -ForegroundColor Green
} catch {
    Write-Host "❌ 获取课程失败: $($_.Exception.Message)" -ForegroundColor Red
}

# 3. 测试用户注册
Write-Host "`n3️⃣ 测试用户注册..." -ForegroundColor Yellow
$registerData = @{
    username = "testuser"
    password = "test123"
    nickname = "测试用户"
}
try {
    $register = Invoke-RestMethod -Uri "$baseUrl/api/auth/register" `
        -Method POST `
        -ContentType "application/json" `
        -Body ($registerData | ConvertTo-Json) `
        -TimeoutSec 5
    Write-Host "✅ 注册成功! Token: $($register.token.Substring(0, 20))..." -ForegroundColor Green
    $token = $register.token
} catch {
    # 如果用户已存在，尝试登录
    Write-Host "⚠️ 用户已存在，尝试登录..." -ForegroundColor Yellow
    $login = Invoke-RestMethod -Uri "$baseUrl/api/auth/login" `
        -Method POST `
        -ContentType "application/json" `
        -Body ($registerData | ConvertTo-Json) `
        -TimeoutSec 5
    $token = $login.token
    Write-Host "✅ 登录成功! Token: $($token.Substring(0, 20))..." -ForegroundColor Green
}

# 4. 测试获取当前用户（需要认证）
Write-Host "`n4️⃣ 测试获取当前用户（需要认证）..." -ForegroundColor Yellow
try {
    $headers = @{ Authorization = "Bearer $token" }
    $me = Invoke-RestMethod -Uri "$baseUrl/api/auth/me" -Method GET -Headers $headers -TimeoutSec 5
    Write-Host "✅ 当前用户: $($me.user.nickname) ($($me.user.username))" -ForegroundColor Green
} catch {
    Write-Host "❌ 获取用户失败: $($_.Exception.Message)" -ForegroundColor Red
}

# 5. 测试讨论区 API（公开接口）
Write-Host "`n5️⃣ 测试讨论区 API（获取帖子列表）..." -ForegroundColor Yellow
try {
    $threads = Invoke-RestMethod -Uri "$baseUrl/api/discussions/course/csintro" -Method GET -TimeoutSec 5
    Write-Host "✅ 讨论区 API 正常，返回 $($threads.Count) 个帖子" -ForegroundColor Green
} catch {
    Write-Host "❌ 讨论区 API 失败: $($_.Exception.Message)" -ForegroundColor Red
}

# 6. 测试聊天室 API（需要认证）
Write-Host "`n6️⃣ 测试聊天室 API（获取消息，需要认证）..." -ForegroundColor Yellow
try {
    $headers = @{ Authorization = "Bearer $token" }
    $messages = Invoke-RestMethod -Uri "$baseUrl/api/chat/csintro" -Method GET -Headers $headers -TimeoutSec 5
    Write-Host "✅ 聊天室 API 正常，返回 $($messages.Count) 条消息" -ForegroundColor Green
} catch {
    Write-Host "❌ 聊天室 API 失败: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host "`n🎉 测试完成!" -ForegroundColor Cyan
