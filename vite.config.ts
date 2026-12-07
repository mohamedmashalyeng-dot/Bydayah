import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('.', import.meta.url))

// معرّف Facebook (Meta) Pixel. اتركه فارغًا لإيقاف التتبع في كل الصفحات.
const META_PIXEL_ID = '1830700691512312'

// يضيف كود Facebook Pixel الأساسي إلى كل صفحات الموقع (/، /apply/، /about/)
// عند البناء فقط، فلا تُحتسب زيارات خادم التطوير المحلي ضمن الإحصاءات.
// صفحة التحويل public/contact/ لا تمر بـVite، فلا تُحتسب الزيارة مرتين.
function metaPixel(id: string): Plugin {
  return {
    name: 'meta-pixel',
    apply: 'build',
    transformIndexHtml() {
      if (!id) return []
      return [
        {
          tag: 'script',
          injectTo: 'head',
          children: `
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window,document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${id}');
fbq('track', 'PageView');
`,
        },
        // بديل المتصفحات التي عطّلت JavaScript. يوضع أول الـbody لأن <img> لا يصح داخل الـhead.
        {
          tag: 'noscript',
          injectTo: 'body-prepend',
          children: `<img height="1" width="1" style="display:none" alt="" src="https://www.facebook.com/tr?id=${id}&amp;ev=PageView&amp;noscript=1" />`,
        },
      ]
    },
  }
}

// موقع متعدد الصفحات: لكل صفحة ملف HTML مستقل (/، /apply/، /about/)،
// فتعمل المسارات على أي استضافة ثابتة دون إعدادات إعادة توجيه.
export default defineConfig({
  plugins: [react(), metaPixel(META_PIXEL_ID)],
  build: {
    rollupOptions: {
      input: {
        main: `${root}index.html`,
        apply: `${root}apply/index.html`,
        about: `${root}about/index.html`,
      },
    },
  },
})
