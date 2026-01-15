@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul

echo ==========================================
echo 正在为 React 项目生成目录结构及 index.tsx...
echo ==========================================

:: 1. 创建基础目录 src
if not exist "src" md "src"

:: 2. 创建一级目录
if not exist "src\components" md "src\components"
if not exist "src\layouts" md "src\layouts"
if not exist "src\models" md "src\models"
if not exist "src\services" md "src\services"
if not exist "src\utils" md "src\utils"
if not exist "src\pages" md "src\pages"

:: 3. 使用函数批量创建页面 (包含 index.tsx)
:: 格式: call :CreatePage "目录路径" "组件名称"

:: Dashboard
call :CreatePage "src\pages\Dashboard\Analysis" "Analysis"
call :CreatePage "src\pages\Dashboard\Workbench" "Workbench"

:: Device
call :CreatePage "src\pages\Device\List" "DeviceList"
call :CreatePage "src\pages\Device\Category" "DeviceCategory"

:: Automation
call :CreatePage "src\pages\Automation\SceneList" "SceneList"
call :CreatePage "src\pages\Automation\FlowEditor" "FlowEditor"

:: Monitor
call :CreatePage "src\pages\Monitor\Logs" "SystemLogs"
call :CreatePage "src\pages\Monitor\System" "SystemMonitor"

:: System & User
call :CreatePage "src\pages\System\User" "UserManagement"
call :CreatePage "src\pages\User\Login" "Login"

:: 4. 创建指定的 TS 文件 (Models & Services)

:: Models
if not exist "src\models\global.ts" (
    echo export interface GlobalState { > "src\models\global.ts"
    echo   theme: 'light' ^| 'dark'; >> "src\models\global.ts"
    echo } >> "src\models\global.ts"
    echo Created src\models\global.ts
)
if not exist "src\models\user.ts" (
    echo export interface UserState { > "src\models\user.ts"
    echo   name: string; >> "src\models\user.ts"
    echo   avatar?: string; >> "src\models\user.ts"
    echo } >> "src\models\user.ts"
    echo Created src\models\user.ts
)

:: Services
if not exist "src\services\device.ts" (
    echo // Device API services > "src\services\device.ts"
    echo export const getDeviceList = async ^(^) =^> { >> "src\services\device.ts"
    echo   return []; >> "src\services\device.ts"
    echo }; >> "src\services\device.ts"
    echo Created src\services\device.ts
)
if not exist "src\services\automation.ts" (
    echo // Automation API services > "src\services\automation.ts"
    echo Created src\services\automation.ts
)

echo.
echo ==========================================
echo ✅ 目录结构与页面文件生成完毕！
echo ==========================================
pause
goto :eof


:: ---------------------------------------------------------
:: 函数定义区域
:: ---------------------------------------------------------

:CreatePage
set "targetDir=%~1"
set "compName=%~2"

:: 创建目录
if not exist "%targetDir%" md "%targetDir%"

:: 写入 index.tsx
:: 注意: 批处理中写入特殊符号如 < > ( ) 需要用 ^ 转义
(
    echo import React from 'react';
    echo.
    echo interface %compName%Props {}
    echo.
    echo const %compName%: React.FC^<%compName%Props^> = ^(^) =^> {
    echo   return ^(
    echo     ^<div style={{ padding: '24px', background: '#f0f2f5', minHeight: '100%%' }}^>
    echo       ^<div style={{ background: '#fff', padding: '24px', borderRadius: '8px' }}^>
    echo         ^<h1^>页面名称: %compName%^</h1^>
    echo         ^<p^>文件路径: %targetDir%\index.tsx^</p^>
    echo         ^<p^>这里显示当前的菜单内容...^</p^>
    echo       ^</div^>
    echo     ^</div^>
    echo   ^);
    echo };
    echo.
    echo export default %compName%;
) > "%targetDir%\index.tsx"

echo [Created] %targetDir%\index.tsx
goto :eof