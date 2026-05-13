/**
 * 一键下载页面所有产品图片
 *
 * 两种模式：
 * 1. 打包 zip 下载（推荐，只需一次点击）
 * 2. 逐张下载（降级方案）
 *
 * ⚠️ 如果你是双击打开的 HTML（file:// 协议），浏览器会禁止读取本地图片。
 *    解决方法：在项目目录下开个本地服务器，用 http://localhost:xxx 打开。
 *    macOS 终端里 cd 到 "[产品名]_视觉设计包/" 然后运行：
 *        python3 -m http.server 8000
 *    然后浏览器打开 http://localhost:8000/index.html 即可下载。
 */

// 自动按需注入 JSZip 与 FileSaver（CDN）
function injectScript(src) {
  return new Promise((resolve, reject) => {
    if ([...document.scripts].some(s => s.src === src)) {
      resolve();
      return;
    }
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = () => reject(new Error('脚本加载失败：' + src));
    document.head.appendChild(s);
  });
}

async function downloadAllImages() {
  const btn = document.querySelector('.download-btn');
  const originalText = btn ? btn.innerText : '';
  const setBtn = text => btn && (btn.innerText = text);

  // 1. 检测协议
  if (location.protocol === 'file:') {
    alert(
      '⚠️ 检测到你是用双击方式打开的 HTML（file:// 协议）\n\n' +
      '浏览器禁止从本地文件直接下载图片。\n\n' +
      '【解决方法】在终端里运行：\n' +
      '  cd "[产品名]_视觉设计包"\n' +
      '  python3 -m http.server 8000\n\n' +
      '然后浏览器访问 http://localhost:8000/index.html 再点下载。'
    );
    return;
  }

  // 2. 收集页面上所有待下载图片
  const imgs = [...document.querySelectorAll('img.download-target, img.scene-img')];
  if (imgs.length === 0) {
    alert('页面上未找到可下载的图片');
    return;
  }

  // 3. 检查图片是否真的加载成功
  const loaded = imgs.filter(img => img.complete && img.naturalWidth > 0);
  if (loaded.length === 0) {
    alert(
      '⚠️ 检测到 images/ 目录里还没有图片\n\n' +
      '请先按 prompts.md 的说明，用 Nano Banana 生成 6 张图，\n' +
      '保存到 images/ 目录，文件名对应：\n' +
      '  01_hero.jpg / 02_detail.jpg / 03_scene_a.jpg\n' +
      '  04_scene_b.jpg / 05_scene_c.jpg / 06_packaging.jpg\n\n' +
      '放好图之后刷新页面再点下载。'
    );
    return;
  }

  try {
    setBtn('📦 加载打包工具...');
    await injectScript('https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js');
    await injectScript('https://cdn.jsdelivr.net/npm/file-saver@2.0.5/dist/FileSaver.min.js');

    const zip = new JSZip();
    const folder = zip.folder('电商视觉设计包');

    for (let i = 0; i < loaded.length; i++) {
      const img = loaded[i];
      const filename = img.dataset.filename || `image_${i + 1}.jpg`;
      setBtn(`打包中 ${i + 1}/${loaded.length}...`);

      try {
        const response = await fetch(img.src);
        const blob = await response.blob();
        folder.file(filename, blob);
      } catch (e) {
        console.warn(`跳过图片 ${filename}:`, e);
      }
    }

    setBtn('💾 生成 zip...');
    const zipBlob = await zip.generateAsync({ type: 'blob' });
    saveAs(zipBlob, '电商视觉设计包.zip');

    setBtn(`✓ 已下载 ${loaded.length} 张`);
    setTimeout(() => setBtn(originalText), 2500);
  } catch (err) {
    console.error(err);
    setBtn('❌ 下载失败');
    alert('下载失败：' + err.message + '\n\n可能原因：网络问题无法加载 JSZip CDN。');
    setTimeout(() => setBtn(originalText), 2500);
  }
}
