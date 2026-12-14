// GitHub Pages serves 404.html for unknown paths. Copying the built app there means
// unknown URLs load the SPA, which renders the custom NotFound page.
import { copyFileSync } from 'node:fs'
copyFileSync('dist/index.html', 'dist/404.html')
console.log('Copied dist/index.html -> dist/404.html')
