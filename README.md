# LEE WOOSUNG (이우성) — AX Portfolio

AX 전환을 통해 비즈니스 가치를 만들어가는 이우성(LEE WOOSUNG)의 포트폴리오 웹사이트입니다.

## 로컬 실행

```bash
npm install
npm run dev
```

## 빌드

```bash
npm run build
```

## GitHub Pages 배포 (`https://ui108807-rgb.github.io/`)

1. GitHub에서 저장소 이름을 `ui108807-rgb.github.io`로 생성합니다. (Public 권장)
2. 이 프로젝트 폴더를 `main` 브랜치로 푸시합니다.
   ```bash
   git init
   git add .
   git commit -m "feat: initial AX portfolio"
   git branch -M main
   git remote add origin https://github.com/ui108807-rgb/ui108807-rgb.github.io.git
   git push -u origin main
   ```
3. GitHub 저장소의 **Settings → Pages → Source**를 **GitHub Actions**로 선택하면 `.github/workflows/deploy.yml`이 자동 실행되어 `https://ui108807-rgb.github.io/`에 배포됩니다.
