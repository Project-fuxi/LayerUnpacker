# 叠解 LayerUnpacker

叠解是 Windows 压缩包管理工具，支持批量解压和递归解压，与语钥 LexKey 同属 L 系列。

[官网](https://project-fuxi.github.io/LayerUnpacker/) · [在线体验](https://project-fuxi.github.io/LayerUnpacker/#lab) · [正式版实录](https://project-fuxi.github.io/LayerUnpacker/#movies) · [下载与校验](https://project-fuxi.github.io/LayerUnpacker/#release) · [更新中心](https://project-fuxi.github.io/LayerUnpacker/#updates) · [产品文档](https://project-fuxi.github.io/LayerUnpacker/#docs) · [常见问题](https://project-fuxi.github.io/LayerUnpacker/#faq)

## 第一次使用

- 如果只需要打开最外层，请参考[普通解压](https://project-fuxi.github.io/LayerUnpacker/#doc-start)。
- 对于多层嵌套，可以[用内置的三层 ZIP 比较两种解压方式](https://project-fuxi.github.io/LayerUnpacker/#lab)。网页会实际解开样例，输出目录只做演示。
- 有多个独立压缩包时，请参考[批量解压](https://project-fuxi.github.io/LayerUnpacker/#doc-batch)。

## 正式版 1.0.0

适用于 Windows 10 / 11 x64，需要 Microsoft Visual C++ v14 x64 运行库。安装包未签名。请对照 [GitHub Releases](https://github.com/Project-fuxi/LayerUnpacker/releases/tag/v1.0.0) 中的 SHA256SUMS.txt 校验文件。若校验不符或安全软件报告威胁，请勿运行。

## 网站维护

GitHub Pages 使用 main 分支的 docs 目录，无需构建。index.html 包含发行信息和手册，site.css 管理外观，site.js 负责交互和浏览器端校验。assets 存放界面截图、主题和演示样例，media 存放正式版实录。在线体验仅解压固定样例。安装包校验使用 Web Crypto，在本机完成。

更新正式版时同步核对页面中的版本、日期、链接、文件大小与摘要，并在 site.js 中更新校验文件大小。在更新中心保留旧版记录及其固定链接。先校验 Release 清单，再检查下载、目录锚点、日夜外观、手机导航、两种解压流程与视频。页面通过锚点组织首页、体验、下载和帮助。更新时保留既有章节标识和直接访问链接，同时更新样式、脚本的缓存版本号。

自研客户端闭源。此仓库仅托管公开网页及发行资料。第三方许可、对应源码与库替换说明见发行页。
