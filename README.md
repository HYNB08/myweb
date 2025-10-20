# 父母性别预测（仿 `https://uu.140.icu/`）

一个纯静态网页，包含多亲属的问答与“量子分析”结果展示。直接双击 `index.html` 即可本地查看。

## 部署到 GitHub Pages（PowerShell）

1) 初始化 Git 并提交：
```powershell
cd E:\cs2
git init
git add .
git commit -m "init: parent gender predictor"
```

2) 在 GitHub 创建一个新仓库（例如：`yourname/parent-gender-predictor`）。

3) 关联远程并推送：
```powershell
git branch -M main
git remote add origin https://github.com/yourname/parent-gender-predictor.git
git push -u origin main
```

4) 启用 GitHub Pages：
- 打开仓库 Settings → Pages
- Build and deployment → Source 选择 `Deploy from a branch`
- Branch 选择 `main`，Folder 选择 `/ (root)`，保存

5) 访问地址（生效需数十秒至数分钟）：
```
https://yourname.github.io/parent-gender-predictor/
```

提示：已包含 `.nojekyll`，避免 Pages 使用 Jekyll 处理。
