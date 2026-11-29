import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { reveal, countup, assemble } from './composables/reveal'
import { applyDocumentLocale } from './i18n'
import './style.css'

// lang, <title> и description — под язык посетителя на любой странице,
// а не только на главной (приглашение и политика открываются по прямым ссылкам).
applyDocumentLocale()

createApp(App)
  .use(router)
  .directive('reveal', reveal)
  .directive('countup', countup)
  .directive('assemble', assemble)
  .mount('#app')
