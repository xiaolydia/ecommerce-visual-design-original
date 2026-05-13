# 开源审查记录

审查对象：`ecommerce-visual-design-original`

审查日期：2026-05-12

## 结论

可以开源。当前目录内没有发现明显的私人信息、密钥、账号、真实客户资料、个人联系方式、个人路径或不可公开的二进制素材。

## 已检查范围

```text
SKILL.md
roles/*.md
templates/*.html
templates/style.css
scripts/download.js
scripts/启动预览.command
```

## 敏感信息检查结果

未发现：

- API key、token、secret、password、cookie、session
- 邮箱、手机号、身份证号、微信号
- `/Users/...`、公司内网路径、私有服务器地址
- 真实客户名称、客户素材、未授权图片文件
- 私有仓库链接或内部工具地址

## 已处理项

- 将 `scripts/download.js` 中示例目录名从具体产品示例改为通用的 `[产品名]_视觉设计包`。
- 新增 `README.md`，补充项目定位、使用方式、输出内容、开源注意事项。
- 新增 `.gitignore`，避免提交系统文件、临时文件和生成产物。

## 保留但需要注意的公开内容

- `Nano Banana` 被作为图片生成工具示例出现。它不是私人信息，但如果希望降低对特定工具的绑定，可以改成“图片生成工具，如 Nano Banana / Midjourney / Stable Diffusion / Flux”。
- 模板和角色文档中使用“鲜甜胡萝卜”等虚构示例。这类内容不是隐私，但公开仓库中建议保持为通用示例或虚构案例。
- `scripts/启动预览.command` 是 macOS 友好的启动脚本。跨平台开源时可再补充 Windows/Linux 的启动说明。

## 发布建议

1. 在仓库根目录补充明确的 `LICENSE`。
2. 如果要放示例图，请使用虚构产品或确认素材授权。
3. 发布前从仓库根目录再运行一次敏感词扫描，避免父目录中的 `.DS_Store`、临时预览文件或真实案例被一起提交。
4. 如果把此目录改名为正式包名，记得同步修改 README 标题和示例路径。

