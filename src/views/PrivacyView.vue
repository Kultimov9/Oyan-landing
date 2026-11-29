<template>
  <div class="privacy">
    <header class="p-nav">
      <div class="wrap p-nav-inner">
        <router-link to="/" class="p-brand">
          <img :src="eye" alt="" class="p-eye" />
          <span class="p-name">OYAN</span>
        </router-link>
        <div class="lang" role="group" aria-label="Язык / Language">
          <button
            class="lang-btn"
            :class="{ on: lang === 'ru' }"
            :aria-pressed="lang === 'ru'"
            @click="lang = 'ru'"
          >
            РУС
          </button>
          <button
            class="lang-btn"
            :class="{ on: lang === 'en' }"
            :aria-pressed="lang === 'en'"
            @click="lang = 'en'"
          >
            ENG
          </button>
        </div>
      </div>
    </header>

    <main class="wrap p-body">
      <!-- РУССКАЯ ВЕРСИЯ -->
      <article v-if="lang === 'ru'">
        <h1>Политика конфиденциальности</h1>
        <p class="updated">Обновлено: 16 сентября 2026</p>

        <p>
          Oyan — приложение для привычек и продуктивности. Мы собираем только те данные,
          которые нужны для работы приложения, и бережно к ним относимся.
        </p>

        <h2>Какие данные мы собираем</h2>
        <ul>
          <li><strong>Email</strong> — для создания аккаунта и входа в приложение.</li>
          <li>
            <strong>Данные привычек и задач</strong> — привычки, задачи, цели и рефлексии,
            которые вы создаёте в приложении, а также отметки об их выполнении.
          </li>
          <li>
            <strong>События входа</strong> — дата и время открытия приложения, чтобы понимать,
            как используется продукт, и делать его лучше.
          </li>
          <li>
            <strong>Уведомления</strong> — приложение отправляет напоминания. Часть из них
            локальные (планируются на устройстве), часть приходит с сервера. Для доставки
            серверных уведомлений мы храним идентификатор push-подписки вашего устройства и
            удаляем его при выходе из аккаунта.
          </li>
          <li>
            <strong>Друзья</strong> — если вы добавляете друзей, мы храним связь между вашими
            аккаунтами. Поиск других пользователей идёт по нику или по точному совпадению
            почты; сама почта другим пользователям не показывается.
          </li>
          <li>
            <strong>Совместные привычки</strong> — если вы ведёте привычку вдвоём, обоим
            участникам видны отметки о выполнении по этой привычке.
          </li>
          <li>
            <strong>Открытые привычки</strong> — каждую привычку можно открыть друзьям. По
            умолчанию все привычки закрыты; открытые видны только тем, кто у вас в друзьях.
          </li>
          <li>
            <strong>Язык интерфейса</strong> — сохраняется в профиле, чтобы уведомления
            приходили на выбранном языке.
          </li>
        </ul>

        <h2>Где хранятся данные</h2>
        <p>
          Все данные хранятся в защищённой облачной базе данных
          <a href="https://supabase.com" target="_blank" rel="noopener">Supabase</a>.
          Доступ к вашим данным есть только у вас — через ваш аккаунт. Исключение вы задаёте
          сами: привычки, которые вы открыли друзьям, и совместные привычки видны участникам.
        </p>

        <h2>AI-функции</h2>
        <p>
          AI-функции работают на стороннем сервисе — <strong>Anthropic (Claude API)</strong>,
          расположенном в США. Приложение запрашивает ваше явное разрешение до первой отправки
          данных; без него AI-коуч и умные напоминания не работают. Разрешение можно отозвать в
          любой момент в профиле, в разделе «Данные для AI».
        </p>
        <p>
          <strong>Что отправляется:</strong> названия привычек и отметки о выполнении, тексты
          задач и целей, тексты рефлексий и настроение.
        </p>
        <p>
          <strong>Что не отправляется:</strong> email, пароль, идентификатор аккаунта, аватар и
          данные ваших друзей. Контекст не привязан к вашей личности.
        </p>
        <p>
          <strong>Зачем:</strong> только для формирования ответа коуча, приветствия или текста
          напоминания. Anthropic не использует эти данные для обучения моделей и обеспечивает
          уровень защиты данных, сопоставимый с описанным в этой политике — см.
          <a href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noopener">политику конфиденциальности Anthropic</a>.
        </p>

        <h2>Мы не продаём ваши данные</h2>
        <p>
          Мы не продаём и не передаём ваши персональные данные третьим лицам. Данные не
          используются для рекламы.
        </p>

        <h2>Удаление данных</h2>
        <p>
          Удалить аккаунт можно прямо в приложении: «Профиль» → «Удалить аккаунт». Вместе с
          аккаунтом безвозвратно удаляются привычки, задачи, цели, рефлексии, дружбы, общие
          привычки, аватар и идентификаторы push-подписок. Действие необратимо и не требует
          обращения в поддержку.
        </p>

        <h2>Контакт</h2>
        <p>
          По любым вопросам о данных и приватности:
          <a href="mailto:kultimov@mail.kz">kultimov@mail.kz</a>
        </p>
      </article>

      <!-- ENGLISH VERSION -->
      <article v-else>
        <h1>Privacy Policy</h1>
        <p class="updated">Last updated: September 16, 2026</p>

        <p>
          Oyan is a habit and productivity app. We collect only the data required for the app
          to work, and we treat it with care.
        </p>

        <h2>What data we collect</h2>
        <ul>
          <li><strong>Email</strong> — to create your account and sign you in.</li>
          <li>
            <strong>Habit and task data</strong> — the habits, tasks, goals and reflections you
            create in the app, along with their completion records.
          </li>
          <li>
            <strong>Login events</strong> — the date and time the app is opened, so we can
            understand product usage and improve it.
          </li>
          <li>
            <strong>Notifications</strong> — the app sends reminders. Some are local (scheduled
            on your device), others are delivered from our server. To deliver server
            notifications we store your device's push subscription identifier and delete it when
            you sign out.
          </li>
          <li>
            <strong>Friends</strong> — if you add friends, we store the link between your
            accounts. Other users can be found by username or by an exact email match; email
            addresses are never shown to other users.
          </li>
          <li>
            <strong>Shared habits</strong> — if you keep a habit together with a friend, both
            participants can see completion records for that habit.
          </li>
          <li>
            <strong>Public habits</strong> — each habit can be made visible to friends. All
            habits are private by default; visible ones are shown only to your friends.
          </li>
          <li>
            <strong>Interface language</strong> — stored in your profile so that notifications
            are sent in the language you chose.
          </li>
        </ul>

        <h2>Where your data is stored</h2>
        <p>
          All data is stored in a secure cloud database provided by
          <a href="https://supabase.com" target="_blank" rel="noopener">Supabase</a>.
          Only you can access your data — through your account. The only exceptions are ones you
          create yourself: habits you make visible to friends, and shared habits, are visible to
          the participants.
        </p>

        <h2>AI features</h2>
        <p>
          AI features are powered by a third-party service — <strong>Anthropic (Claude API)</strong>,
          located in the United States. The app asks for your explicit permission before any data
          is sent; without it, the AI coach and smart reminders do not work. You can withdraw this
          permission at any time in your profile, under "AI data".
        </p>
        <p>
          <strong>What is sent:</strong> habit names and completion records, the text of your
          tasks and goals, and the text of your reflections along with your mood.
        </p>
        <p>
          <strong>What is not sent:</strong> your email, password, account identifier, avatar, or
          any data about your friends. The context is not tied to your identity.
        </p>
        <p>
          <strong>Why:</strong> solely to generate a coaching reply, a greeting or the text of a
          reminder. Anthropic does not use this data to train models and provides a level of data
          protection equal to the one described in this policy — see
          <a href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noopener">Anthropic's privacy policy</a>.
        </p>

        <h2>We do not sell your data</h2>
        <p>
          We do not sell or share your personal data with third parties. Your data is not used
          for advertising.
        </p>

        <h2>Data deletion</h2>
        <p>
          You can delete your account directly in the app: Profile → Delete account. Deleting the
          account permanently removes your habits, tasks, goals, reflections, friendships, shared
          habits, avatar and push subscription identifiers. The action is irreversible and does
          not require contacting support.
        </p>

        <h2>Contact</h2>
        <p>
          For any questions about data and privacy:
          <a href="mailto:kultimov@mail.kz">kultimov@mail.kz</a>
        </p>
      </article>

      <router-link to="/" class="back">← {{ lang === 'ru' ? 'На главную' : 'Back to home' }}</router-link>
    </main>

    <footer class="p-footer">
      <div class="wrap p-footer-inner">
        <span class="p-name">OYAN</span>
        <span class="p-note">© {{ year }} Oyan</span>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import eye from '../assets/eye.png'
import { locale } from '../i18n'

// Политика есть на русском и английском. Английская открывается сама, если
// сайт на английском; казахскому читателю — русская, как раньше.
const lang = ref(locale.value === 'en' ? 'en' : 'ru')
const year = new Date().getFullYear()
</script>

<style scoped>
/* Сплошной фон перекрывает анимированный фон сайта (SiteBackground): на
   странице с длинным текстом движущиеся сетка и световой луч мешают читать,
   а серый текст на светлом луче теряет контраст. */
.privacy {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bg);
}

/* Хедер как на главной: закреплён сверху, полупрозрачный с размытием. */
.p-nav {
  position: sticky;
  top: 0;
  z-index: 50;
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  background: rgba(10, 10, 10, 0.72);
  border-bottom: 1px solid var(--border);
}
.p-nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
}
/* Логотип — тоже ссылка, поэтому явно снимаем стиль текстовых ссылок
   (подчёркивание и акцентный цвет), который задан ниже для абзацев. */
.p-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--text);
  text-decoration: none;
}
.p-eye {
  width: 34px;
  height: auto;
}
.p-name {
  font-family: 'Sora', sans-serif;
  font-weight: 600;
  letter-spacing: 0.14em;
  font-size: 15px;
}
/* Переключатель языка в том же виде, что LangSwitch на главной: общая
   пилюля-группа, активный вариант залит акцентом. */
.lang {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border: 1px solid var(--border);
  border-radius: 999px;
  flex-shrink: 0;
}
.lang-btn {
  background: none;
  border: none;
  color: var(--muted);
  font-family: 'Sora', 'Inter', sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  padding: 5px 10px;
  border-radius: 999px;
  cursor: pointer;
  transition:
    color 0.2s,
    background 0.2s;
}
.lang-btn:hover {
  color: var(--text-2);
}
.lang-btn.on {
  background: var(--accent);
  color: var(--bg);
}

.p-body {
  flex: 1;
  max-width: 760px;
  padding-top: 56px;
  padding-bottom: 80px;
}
h1 {
  font-size: clamp(30px, 5vw, 44px);
  margin-bottom: 10px;
}
.updated {
  color: var(--muted);
  font-size: 13px;
  margin-bottom: 28px;
}
h2 {
  font-size: 20px;
  margin: 34px 0 12px;
}
p {
  color: var(--text-2);
  font-size: 16px;
  line-height: 1.7;
  margin-bottom: 12px;
}
ul {
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 12px 0;
}
li {
  color: var(--text-2);
  font-size: 16px;
  line-height: 1.7;
}
strong {
  color: var(--text);
  font-weight: 600;
}
a {
  color: var(--accent);
  text-decoration: underline;
  text-underline-offset: 3px;
}
.back {
  display: inline-block;
  margin-top: 44px;
  color: var(--text);
  text-decoration: none;
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 12px 20px;
  font-size: 14px;
  font-weight: 600;
  transition: border-color 0.2s;
}
.back:hover {
  border-color: #3a3a3a;
}

.p-footer {
  border-top: 1px solid var(--border);
  padding: 30px 0;
}
.p-footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}
.p-note {
  color: var(--muted);
  font-size: 13px;
}
</style>
