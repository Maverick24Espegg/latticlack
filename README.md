# 玄数之源｜THE ORIGIN OF MYSTIC NUMBERS

独立静态网站项目，可部署到 GitHub Pages。旧项目 `latticlack` 不在本仓库中，也不会被修改。

## 本地预览

在项目根目录运行：

```bash
python -m http.server 8000
```

访问 http://localhost:8000。页面内部链接统一指向明确的 `index.html` 文件，避免部分静态托管环境对目录首页解析不一致。图片、CSS、JS 使用相对路径，可部署到 GitHub Pages 项目子路径。

## 部署

1. 在 GitHub 新建仓库 `xuanshu-origin`。
2. 解压下载包后，选中里面的全部文件和文件夹（不要把外层文件夹本身再套一层）上传至仓库根目录。仓库根目录应直接看到 `index.html`、`assets/`、`nature/`、`crystal/` 等。
3. Settings → Pages → Deploy from a branch → `main` / `/root`。
4. 等待 GitHub Pages 构建完成。

## 目录

- `index.html`：首页
- `nature/`：自然数理
- `crystal/`：晶体维度
- `eastern/`：东方数理
- `384/`：384 数学隧道
- `iching/`：周易六爻交互演示
- `bazi/`：历法准确性说明与后续排盘规范
- `blog/`：研究手记
- `assets/`：共享 CSS、JavaScript 与视觉资源

## 重要说明

- 六爻工具为演示级随机起卦与爻象映射界面；正式发布前仍需对64卦编码表进行完整校验，并补齐经过校勘的卦辞、爻辞文本。
- 八字模块暂不输出排盘结果，避免使用未经验证的节气、时区与日柱算法冒充精准计算。
- 晶体示意图是教学视觉，不替代晶体学空间群数据或专业可视化。
- 研究内容区分数学事实、历史事实、类比与待验证假设。

## 下一轮开发建议

1. 对64卦 King Wen 卦序和卦象编码建立独立测试集。
2. 为晶体专题增加真实晶胞参数与3D交互模型。
3. 增加分形 Canvas 参数实验。
4. 为八字模块接入经验证的节气数据源与历法测试集。
5. 为文章增加来源注释与版本记录。
