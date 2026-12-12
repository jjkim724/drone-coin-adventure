# 드론 코인 대모험 - 다른 컴퓨터에서 업데이트할 수 있게 준비하는 스크립트
# 사용법: 같은 폴더의 "다른컴퓨터_설정하기.cmd" 를 더블클릭하세요. (여러 번 실행해도 괜찮아요)
$ErrorActionPreference = 'Continue'
$root = $PSScriptRoot
$ok = $true

function Say($text, $color = 'White') { Write-Host $text -ForegroundColor $color }
function Has($cmd) { [bool](Get-Command $cmd -ErrorAction SilentlyContinue) }
function Refresh-Path {
  $env:Path = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' + [Environment]::GetEnvironmentVariable('Path', 'User')
  foreach ($p in @("$env:ProgramFiles\Git\cmd", "$env:ProgramFiles\GitHub CLI")) { if ((Test-Path $p) -and ($env:Path -notlike "*$p*")) { $env:Path += ";$p" } }
}
function Python-Works {
  foreach ($c in @('python', 'py')) {
    if (Has $c) { $v = & $c --version 2>$null; if ($LASTEXITCODE -eq 0 -and $v -match 'Python 3') { return $c } }
  }
  return $null
}
function Install-App($id, $label) {
  if (-not (Has 'winget')) { Say "[!] winget이 없어서 $label 을(를) 자동으로 설치할 수 없어요. 직접 설치해 주세요." Yellow; $script:ok = $false; return }
  Say "[설치 중] $label ..." Cyan
  winget install --id $id -e --source winget --accept-source-agreements --accept-package-agreements
  Refresh-Path
}

Say "=== 드론 코인 대모험: 이 컴퓨터 작업 준비 ===" Cyan
Say "게임 폴더: $root"
Refresh-Path

# 0) 시놀로지 동기화 확인
if (-not (Test-Path (Join-Path $root '.git')) -or -not (Test-Path (Join-Path $root 'game.js'))) {
  Say "[!] 게임 파일이나 .git 폴더가 아직 없어요. 시놀로지 드라이브 동기화가 끝난 뒤 다시 실행해 주세요." Red
  Read-Host "엔터를 누르면 닫혀요"; exit 1
}
Say "[OK] 게임 파일과 변경 기록(.git)이 동기화되어 있어요" Green

# 1) 프로그램 설치 (없을 때만)
if (Has 'git') { Say "[OK] Git 설치됨" Green } else { Install-App 'Git.Git' 'Git' }
if (Has 'gh') { Say "[OK] GitHub CLI 설치됨" Green } else { Install-App 'GitHub.cli' 'GitHub CLI' }
$py = Python-Works
if ($py) { Say "[OK] Python 설치됨 ($py)" Green } else { Install-App 'Python.Python.3.12' 'Python (미리보기용)'; $py = Python-Works }

if (-not (Has 'git') -or -not (Has 'gh')) {
  Say "[!] Git 또는 GitHub CLI 설치가 끝나지 않았어요. 창을 닫고 이 스크립트를 한 번 더 실행해 주세요." Yellow
  Read-Host "엔터를 누르면 닫혀요"; exit 1
}

# 2) GitHub 로그인 (이 컴퓨터에서 한 번만)
gh auth status 2>$null | Out-Null
if ($LASTEXITCODE -eq 0) {
  Say "[OK] GitHub에 로그인되어 있어요" Green
} else {
  Say ""
  Say "GitHub 로그인이 필요해요. 곧 나오는 질문에 Enter를 누르고," Yellow
  Say "화면의 8자리 코드를 브라우저(github.com/login/device)에 입력한 뒤 Authorize를 눌러 주세요." Yellow
  gh auth login --hostname github.com --git-protocol https --web
  if ($LASTEXITCODE -ne 0) { Say "[!] 로그인이 끝나지 않았어요. 다시 실행해 주세요." Red; $ok = $false }
}
gh auth setup-git 2>$null | Out-Null

# 3) 시놀로지 폴더를 git이 믿을 수 있는 폴더로 등록
$safe = ($root -replace '\\', '/')
$list = git config --global --get-all safe.directory 2>$null
if (-not ($list -contains $safe)) { git config --global --add safe.directory $safe; Say "[OK] 게임 폴더를 git 안전 폴더로 등록했어요" Green }
else { Say "[OK] 게임 폴더가 git 안전 폴더로 등록되어 있어요" Green }

# 4) 확인
Say ""
Say "--- 확인 ---" Cyan
git -C $root status -sb | Select-Object -First 1
$remote = git -C $root ls-remote origin -h refs/heads/main 2>$null
if ($LASTEXITCODE -eq 0 -and $remote) { Say "[OK] GitHub 저장소에 연결돼요 (업데이트를 올릴 수 있어요)" Green }
else { Say "[!] GitHub 저장소에 연결되지 않아요. 인터넷과 로그인을 확인해 주세요." Red; $ok = $false }
if (-not $py) { Say "[!] Python이 없어서 미리보기 서버는 못 켜요. (게임 업데이트와 올리기는 가능해요)" Yellow }

Say ""
if ($ok) {
  Say "=== 준비 완료! ===" Green
  Say "이제 Claude 데스크톱 앱 > Code 에서 이 폴더를 열고 업데이트를 요청하면 돼요:" Green
  Say "  $root"
} else {
  Say "=== 일부가 끝나지 않았어요. 위의 [!] 표시를 확인해 주세요. ===" Yellow
}
Say ""
Say "주의: 두 컴퓨터에서 동시에 게임을 고치지 마세요. 다른 컴퓨터로 옮길 때는 시놀로지 동기화가 끝난 뒤 시작해요." Yellow
Read-Host "엔터를 누르면 닫혀요"
