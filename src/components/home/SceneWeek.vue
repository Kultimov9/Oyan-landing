<template>
  <!-- Сцена 4. Итоги недели: карточка собирается из цифр, уходит в сторис,
       её видят друзья — и рядом появляются их карточки. Карточка повторяет ту,
       что рисует приложение (startupApp, src/lib/weekCard.js): те же пропорции
       9:16, те же строки и тот же порядок. -->
  <section ref="layer" class="layer week-scene">
    <div class="week-glow" />
    <div class="week-grid">
      <div class="week-copy">
        <div v-for="(c, i) in caps" :key="i" class="wcap">
          <p v-if="i === 0" class="eyebrow">{{ t('week.eyebrow') }}</p>
          <h2 class="wcap-title">{{ c.title }}</h2>
          <p class="wcap-sub">{{ c.sub }}</p>
        </div>
      </div>

      <div class="card-slot">
        <!-- Карточки друзей: до третьей части сцены спрятаны за главной. -->
        <div v-for="(f, i) in fans" :key="i" class="wcard fan" :class="i ? 'fan-r' : 'fan-l'">
          <div class="wc-ring"><OyanRing /></div>
          <p class="wc-title">{{ card.title }}</p>
          <p class="wc-range">{{ card.range }}</p>
          <div class="wc-stats">
            <div class="wdisc">
              <span class="wdisc-label">{{ card.discTitle }}</span>
              <b class="wdisc-value">{{ discValue[0] }}{{ f }}{{ discValue[1] }}</b>
              <p class="wdisc-dots"><i v-for="n in 7" :key="n" :class="{ on: n <= f }" /></p>
            </div>
          </div>
          <div class="wc-foot">
            <p class="wc-brand"><i><OyanRing /></i>oyan</p>
          </div>
        </div>

        <div class="wcard main">
          <!-- Содержимое — отдельным слоем: в конце сцены оно гаснет, и пустая
               карточка становится окном в следующую сцену. -->
          <div class="wcard-in">

            <!-- Сверху и снизу у карточки пустые поля — как раз под шапку и
                 подвал сторис. -->
            <div class="story-top">
              <i class="story-bar"><b /></i>
              <p class="story-who">
                <i class="story-ava" /><b>{{ t('week.story.you') }}</b><span>{{ t('week.story.now') }}</span>
              </p>
            </div>

            <div class="wc-ring"><OyanRing /></div>
            <p class="wc-title">{{ card.title }}</p>
            <p class="wc-range">{{ card.range }}</p>

            <!-- Главная строка — дисциплина недели: «5 из 7 дней» и семь точек. -->
            <div class="wc-stats">
              <div class="wdisc">
                <span class="wdisc-label">{{ card.discTitle }}</span>
                <b class="wdisc-value"
                  >{{ discValue[0] }}<span ref="discEl">{{ DISC_DONE }}</span>{{ discValue[1] }}</b
                >
                <p class="wdisc-dots">
                  <i v-for="(on, n) in DISC_DOTS" :key="n" :class="{ done: on }" />
                </p>
              </div>
              <div v-for="(s, i) in card.stats" :key="i" class="wstat">
                <b class="wstat-num">{{ s.value }}</b>
                <span class="wstat-label">{{ s.label }}</span>
              </div>
            </div>

            <div class="wc-foot">
              <p class="wc-brand"><i><OyanRing /></i>oyan</p>
              <p class="wc-tagline">{{ card.tagline }}</p>
              <p class="wc-site">{{ card.site }}</p>
            </div>

            <!-- Кто посмотрел: счётчик растёт вместе с прокруткой. -->
            <p class="story-views">
              <i v-for="n in 3" :key="n" class="view-ava" :style="{ background: FACES[n - 1] }" />
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" />
                <circle cx="12" cy="12" r="2.8" />
              </svg>
              <b ref="viewsEl">{{ VIEWS }}</b>
            </p>

            <i class="wtap" />
          </div>
        </div>

        <!-- Ответы друзей на сторис. -->
        <p v-for="(r, i) in reactions" :key="r" class="wreact" :class="`wreact-${i}`">
          <i :style="{ background: FACES[i] }" /><span>{{ r }}</span>
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import OyanRing from './OyanRing.vue'
import { useScene, clamp01 } from '../../composables/useStory'
import { t } from '../../i18n'

const layer = ref(null)
const viewsEl = ref(null)
const discEl = ref(null)
const caps = computed(() => t('week.caps'))
const card = computed(() => t('week.card'))
// «{n} из 7 дней» / «7 күннің {n} күні» — число в разных языках на разных местах.
const discValue = computed(() => card.value.discValue.split('{n}'))
// Семь дней недели: засчитанные — кремовые, пустые — тёмные, как на карточке
// в приложении.
const DISC_DOTS = [1, 1, 0, 1, 1, 0, 1]
const DISC_DONE = DISC_DOTS.filter(Boolean).length
const fans = computed(() => t('week.fans'))
const reactions = computed(() => t('week.reactions'))

// Сколько человек посмотрело сторис к концу сцены.
const VIEWS = 48

// Аватарки друзей — тёплые, чужие палитре Oyan: это другие люди.
const FACES = [
  'linear-gradient(135deg, #ffb347, #ff5f6d)',
  'linear-gradient(135deg, #43e97b, #38b6f9)',
  'linear-gradient(135deg, #f9d423, #ff7e5f)',
]

useScene('week', layer, ({ tl, layer, q, portal }) => {
  const main = q('.wcard.main')[0]
  const slot = q('.card-slot')[0]
  const wcaps = q('.wcap')
  const rows = q('.wcard.main .wstat')
  const numEls = q('.wstat-num')
  const fanEls = q('.fan')

  const capIn = (el, at) =>
    tl.fromTo(el, { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, duration: 0.05, ease: 'power2.out' }, at)
  const capOut = (el, at) => tl.to(el, { autoAlpha: 0, y: -26, duration: 0.04, ease: 'power1.in' }, at)

  // «Крупный план» карточки — им сцена заканчивается, см. такой же приём с
  // телефоном в SceneTimer.
  const closeUp = () => {
    const l = layer.getBoundingClientRect()
    const s = slot.getBoundingClientRect()
    const byHeight = l.height / main.offsetHeight
    const cover = l.height >= l.width ? Math.max(l.width / main.offsetWidth, byHeight) : byHeight
    return {
      x: l.left + l.width / 2 - (s.left + s.width / 2),
      y: l.top + l.height / 2 - (s.top + s.height / 2),
      scale: cover * 1.03,
    }
  }

  // Первый кадр виден ещё на экране телефона из прошлой сцены (в миниатюре):
  // карточка уже стоит на месте, со знаком и заголовком, но без цифр.
  tl.from(q('.week-glow'), { opacity: 0, duration: 0.1 }, 0)
  capIn(wcaps[0], 0.05)

  // 1. Дисциплина недели: строка встаёт, дни засчитываются по одному — точки
  // загораются, число растёт.
  const disc = { v: 0 }
  const doneDots = q('.wcard.main .wdisc-dots .done')
  tl.fromTo(
    q('.wcard.main .wdisc'),
    { autoAlpha: 0, y: 16 },
    { autoAlpha: 1, y: 0, duration: 0.03, ease: 'power2.out' },
    0.08,
  )
    .to(disc, { v: DISC_DONE, duration: 0.07, ease: 'none' }, 0.1)
    .fromTo(
      doneDots,
      { backgroundColor: '#242424' },
      { backgroundColor: '#f5f0e8', duration: 0.01, stagger: 0.07 / DISC_DONE },
      0.1,
    )

  // 2. Цифры недели. Строки встают по одной и досчитываются до своего числа.
  // Подпись появляется, когда число уже досчитано: у «2 раза» и «7 раз» разные
  // слова, а подпись на карточке одна.
  const nums = card.value.stats.map(() => ({ v: 0 }))
  rows.forEach((row, i) => {
    const at = 0.18 + i * 0.05
    tl.fromTo(row, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.03, ease: 'power2.out' }, at)
      .to(nums[i], { v: card.value.stats[i].value, duration: 0.04, ease: 'power1.out' }, at)
      .fromTo(row.querySelector('.wstat-label'), { opacity: 0 }, { opacity: 1, duration: 0.02 }, at + 0.035)
  })

  // 3. Тап — и карточка становится сторис: сверху шапка, полоска пошла.
  capOut(wcaps[0], 0.31)
  capIn(wcaps[1], 0.35)
  tl.fromTo(q('.wtap'), { scale: 0, opacity: 0.5 }, { scale: 1, opacity: 0, duration: 0.05 }, 0.36)
    .to(main, { scale: 0.97, duration: 0.015 }, 0.36)
    .to(main, { scale: 1, duration: 0.02 }, 0.375)
    .fromTo(
      q('.story-top'),
      { autoAlpha: 0, y: -8 },
      { autoAlpha: 1, y: 0, duration: 0.04, ease: 'power2.out' },
      0.39,
    )
    .fromTo(q('.story-bar b'), { scaleX: 0 }, { scaleX: 1, duration: 0.42 }, 0.4)
    .to(main, { rotateY: -11, rotateX: 4, duration: 0.1, ease: 'power2.out' }, 0.39)

  // 4. Сторис смотрят: счётчик просмотров, ответы друзей, а из-за карточки
  // выглядывают их собственные.
  capOut(wcaps[1], 0.53)
  capIn(wcaps[2], 0.57)
  const views = { n: 0 }
  tl.to(main, { rotateY: 0, rotateX: 0, duration: 0.07, ease: 'power1.inOut' }, 0.54)
    .fromTo(q('.story-views'), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.03 }, 0.57)
    .to(views, { n: VIEWS, duration: 0.22, ease: 'power1.out' }, 0.58)
  // Насколько карточки друзей выезжают из-за главной, задаёт раскладка
  // (--fan-x, --fan-rot): на широком экране рядом стоят подписи.
  const fan = (name) => parseFloat(getComputedStyle(slot).getPropertyValue(name)) || 0
  fanEls.forEach((el, i) => {
    const side = i ? 1 : -1
    tl.fromTo(
      el,
      { rotate: 0, xPercent: 0, autoAlpha: 0 },
      {
        rotate: () => side * fan('--fan-rot'),
        xPercent: () => side * fan('--fan-x'),
        autoAlpha: 1,
        duration: 0.09,
        ease: 'power3.out',
      },
      0.6 + i * 0.03,
    )
  })
  // Ответы ложатся поверх нижних цифр — те уходят в тень, чтобы не просвечивать
  // обрывками. Дисциплина недели и адрес сайта остаются на виду.
  tl.to(rows, { opacity: 0.14, duration: 0.04 }, 0.61)
  tl.fromTo(
    q('.wreact'),
    { autoAlpha: 0, scale: 0.6, y: 18 },
    { autoAlpha: 1, scale: 1, y: 0, duration: 0.035, ease: 'back.out(1.8)', stagger: 0.045 },
    0.63,
  )

  // Камера ныряет в карточку: всё вокруг уходит, содержимое гаснет, а пустая
  // карточка едет в центр, растёт и открывается в «Что внутри».
  capOut(wcaps[2], 0.83)
  tl.to(q('.wreact'), { autoAlpha: 0, scale: 0.8, duration: 0.03, stagger: 0.006 }, 0.82)
    .to(fanEls, { rotate: 0, xPercent: 0, autoAlpha: 0, duration: 0.05, ease: 'power2.in' }, 0.82)
    .to(q('.wcard-in'), { autoAlpha: 0, duration: 0.03 }, 0.84)
    .to(q('.week-glow'), { opacity: 0, duration: 0.08 }, 0.9)
    .to(
      main,
      { x: () => closeUp().x, y: () => closeUp().y, scale: () => closeUp().scale, duration: 0.11, ease: 'power2.in' },
      0.89,
    )

  portal((t) => {
    if (t < 0.86) return null
    const l = layer.getBoundingClientRect()
    const b = main.getBoundingClientRect()
    const left = b.left - l.left
    const top = b.top - l.top
    // В самом конце окно раздвигается до краёв кадра: на широком экране
    // карточка закрывает его только по высоте.
    const wide = clamp01((t - 0.94) / 0.06)
    const mix = (a, to) => a + (to - a) * wide
    return {
      rect: {
        left: mix(left, 0),
        top: mix(top, 0),
        right: mix(left + b.width, l.width),
        bottom: mix(top + b.height, l.height),
        radius: parseFloat(getComputedStyle(main).borderTopLeftRadius) * (b.width / main.offsetWidth) * (1 - wide),
      },
      scale: Math.min(1, Math.max(b.width / l.width, b.height / l.height)),
      shift: { x: left + b.width / 2 - l.width / 2, y: top + b.height / 2 - l.height / 2 },
      // Сначала окно тёмное, как пустая карточка, потом проступает сцена.
      color: '#0a0a0a',
      veil: 1 - clamp01((t - 0.86) / 0.035),
    }
  })

  // Цифры на карточке и счётчик просмотров.
  return () => {
    if (discEl.value) discEl.value.textContent = String(Math.round(disc.v))
    numEls.forEach((el, i) => (el.textContent = String(Math.round(nums[i].v))))
    if (viewsEl.value) viewsEl.value.textContent = String(Math.round(views.n))
  }
})
</script>

<style scoped>
.week-scene {
  display: flex;
  align-items: stretch;
  justify-content: center;
}
.week-glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(48% 40% at 50% 62%, rgba(206, 92, 255, 0.24), transparent 72%);
  pointer-events: none;
}
.week-grid {
  position: relative;
  width: 100%;
  max-width: 1360px;
  padding: clamp(84px, 13svh, 120px) 24px clamp(20px, 4svh, 48px);
  display: flex;
  flex-direction: column;
  gap: clamp(12px, 2.5svh, 28px);
}

/* Подписи лежат одна на другой и сменяются на месте. Места под них больше,
   чем в сцене с таймером: заголовок на казахском занимает три строки. */
.week-copy {
  position: relative;
  flex: none;
  height: clamp(132px, 24svh, 200px);
}
.wcap {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  text-align: center;
  will-change: transform, opacity;
}
.wcap .eyebrow {
  margin-bottom: 8px;
}
.wcap-title {
  font-family: var(--font-display);
  font-weight: 700;
  /* Потолок по высоте экрана: на низком и широком окне две строки заголовка
     не должны вытолкнуть подпись из отведённого места. */
  font-size: clamp(20px, min(6.6vw, 4.6svh), 46px);
  line-height: 1.08;
  letter-spacing: -0.03em;
  text-wrap: balance;
  overflow-wrap: break-word;
}
.wcap-sub {
  margin-top: 10px;
  color: var(--cream-2);
  font-size: clamp(14px, 4vw, 19px);
  line-height: 1.45;
  text-wrap: balance;
}

/* ── Карточка ── */
.card-slot {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  perspective: 1400px;
  /* Высота карточки — от неё считаются ширина и размер шрифта на ней. */
  --ch: min(53svh, 560px);
  --cw: calc(var(--ch) * 0.5625);
  /* Карточки друзей: сдвиг в процентах ширины карточки и поворот в градусах. */
  --fan-x: 28;
  --fan-rot: 8;
}
.wcard {
  position: relative;
  flex: none;
  height: var(--ch);
  width: var(--cw);
  border-radius: calc(var(--ch) * 0.05);
  background: #0a0a0a;
  overflow: hidden;
  /* 1em = 40px настоящей карточки (1080×1920): размеры ниже — те же числа,
     что в weekCard.js, делённые на 40. */
  font-size: calc(var(--ch) / 48);
  font-family: var(--font-body);
  color: #f5f0e8;
  text-align: center;
  will-change: transform, opacity;
}
.wcard.main {
  box-shadow:
    0 50px 110px rgba(0, 0, 0, 0.65),
    0 0 90px rgba(124, 92, 255, 0.24);
}
.wcard-in {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: inset 0 0 0 1px rgba(245, 240, 232, 0.12);
}
.wc-ring {
  position: absolute;
  left: 50%;
  top: 14.6%;
  width: 6em;
  height: 6em;
  margin-left: -3em;
}
.wc-title,
.wc-range,
.wc-stats,
.wc-foot {
  position: absolute;
  left: 0;
  right: 0;
}
.wc-title {
  top: 29.6%;
  font-size: 1.3em;
  font-weight: 600;
  line-height: 1.2;
}
.wc-range {
  top: 33.5%;
  font-size: 1em;
  font-weight: 500;
  line-height: 1.2;
  color: #9a9a92;
}
.wc-stats {
  top: 38.5%;
  bottom: 24.5%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.95em;
  padding: 0 1.6em;
}
.wstat {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.wstat b {
  font-size: 2.4em;
  font-weight: 700;
  line-height: 0.86;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}
.wstat span {
  margin-top: 0.4em;
  font-size: 0.85em;
  font-weight: 500;
  line-height: 1.2;
  color: #9a9a92;
}
/* Дисциплина недели — главная строка. Размеры — из weekCard.js (DISC). */
.wdisc {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 0.5em;
}
.wdisc-label {
  font-size: 1.1em;
  font-weight: 500;
  line-height: 1.2;
  color: #9a9a92;
}
.wdisc-value {
  margin-top: 0.15em;
  font-size: 3.1em;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.02em;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.wdisc-dots {
  display: flex;
  gap: 0.85em;
  margin-top: 0.7em;
}
.wdisc-dots i {
  width: 1em;
  height: 1em;
  border-radius: 50%;
  background: #242424;
}
.wdisc-dots i.done,
.wdisc-dots i.on {
  background: #f5f0e8;
}
.wc-foot {
  top: 77.6%;
}
.wc-brand {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.3em;
  font-size: 1.5em;
  font-weight: 700;
  line-height: 1;
}
.wc-brand i {
  width: 0.9em;
  height: 0.9em;
}
.wc-tagline,
.wc-site {
  font-size: 0.85em;
  line-height: 1.2;
}
.wc-tagline {
  margin-top: 0.7em;
  font-weight: 500;
  color: #9a9a92;
}
.wc-site {
  margin-top: 0.35em;
  font-weight: 600;
  color: #c9c4bb;
}

/* Шапка и подвал сторис поверх карточки. */
.story-top {
  position: absolute;
  top: 2.2%;
  left: 4%;
  right: 4%;
}
.story-bar {
  display: block;
  height: 0.16em;
  min-height: 2px;
  border-radius: 1em;
  background: rgba(255, 255, 255, 0.28);
  overflow: hidden;
}
.story-bar b {
  display: block;
  width: 100%;
  height: 100%;
  background: #fff;
  transform-origin: left;
}
.story-who {
  display: flex;
  align-items: center;
  gap: 0.55em;
  margin-top: 0.8em;
  font-size: 0.9em;
  text-align: left;
}
.story-who b {
  font-weight: 600;
  color: #fff;
}
.story-who span {
  color: rgba(255, 255, 255, 0.6);
}
.story-ava {
  flex: none;
  width: 2.3em;
  height: 2.3em;
  border-radius: 50%;
  background: linear-gradient(135deg, #7c5cff, #ce5cff);
  box-shadow:
    0 0 0 0.14em #0a0a0a,
    0 0 0 0.26em #ce5cff;
}
.story-views {
  position: absolute;
  left: 5%;
  bottom: 3.4%;
  display: flex;
  align-items: center;
  font-size: 0.95em;
  color: #fff;
}
.view-ava {
  width: 1.7em;
  height: 1.7em;
  border-radius: 50%;
  border: 0.14em solid #0a0a0a;
}
.view-ava + .view-ava {
  margin-left: -0.55em;
}
.story-views svg {
  width: 1.35em;
  height: 1.35em;
  margin: 0 0.3em 0 0.6em;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
}
.story-views b {
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

/* Тап по карточке. */
.wtap {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 60%;
  aspect-ratio: 1;
  translate: -50% -50%;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.5);
  opacity: 0;
  pointer-events: none;
}

/* Карточки друзей: лежат под главной и выезжают из-за неё веером. */
.fan {
  position: absolute;
  left: 50%;
  top: 50%;
  margin: calc(var(--ch) * -0.5) 0 0 calc(var(--cw) * -0.5);
  transform-origin: 50% 100%;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.55);
}
/* Приглушены, чтобы не спорить с главной. */
.fan::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: rgba(11, 6, 18, 0.5);
  box-shadow: inset 0 0 0 1px rgba(245, 240, 232, 0.1);
}

/* Ответы друзей. Стоят у краёв карточки, ниже главной цифры: её и адрес
   сайта внизу они не закрывают. */
.wreact {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 13px 7px 7px;
  border-radius: 999px;
  background: #1d1729;
  border: 1px solid rgba(245, 240, 232, 0.16);
  box-shadow: 0 14px 40px rgba(0, 0, 0, 0.55);
  font-size: clamp(12px, 3.3vw, 14px);
  white-space: nowrap;
  will-change: transform, opacity;
}
.wreact i {
  width: 22px;
  height: 22px;
  border-radius: 50%;
}
.wreact-0 {
  left: calc(50% - var(--cw) * 0.66);
  top: calc(50% + var(--ch) * 0.055);
}
.wreact-1 {
  right: calc(50% - var(--cw) * 0.66);
  top: calc(50% + var(--ch) * 0.145);
}
.wreact-2 {
  left: calc(50% - var(--cw) * 0.58);
  top: calc(50% + var(--ch) * 0.235);
}

/* Низкий экран: надзаголовок не помещается над двумя строками заголовка. */
@media (max-height: 700px) {
  .wcap .eyebrow {
    display: none;
  }
}

/* Широкий экран: карточка в центре, подписи слева, ответы друзей — справа.
   Просвет между колонками широкий: в него выезжают карточки друзей, и на
   подписи они не ложатся. */
@media (min-width: 1200px) {
  .week-glow {
    background: radial-gradient(34% 46% at 50% 52%, rgba(206, 92, 255, 0.24), transparent 72%);
  }
  .week-grid {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 120px;
    padding: 100px 48px 48px;
  }
  .week-copy {
    height: 300px;
  }
  .wcap {
    justify-content: center;
    text-align: left;
  }
  .wcap-title {
    font-size: clamp(26px, 2.4vw, 36px);
  }
  .card-slot {
    height: 100%;
    --ch: min(70svh, 640px);
    --fan-x: 20;
    --fan-rot: 6;
  }
  .wreact {
    font-size: 15px;
    padding: 9px 16px 9px 9px;
  }
  .wreact i {
    width: 26px;
    height: 26px;
  }
  .wreact-0,
  .wreact-1,
  .wreact-2 {
    right: auto;
  }
  .wreact-0 {
    left: calc(100% + 40px);
    top: calc(50% - var(--ch) * 0.2);
  }
  .wreact-1 {
    left: calc(100% + 84px);
    top: calc(50% - var(--ch) * 0.05);
  }
  .wreact-2 {
    left: calc(100% + 52px);
    top: calc(50% + var(--ch) * 0.1);
  }
}

/* ── Без анимаций ── Подписи идут списком, карточка — в итоговом виде. */
.is-static .week-copy {
  height: auto;
  display: flex;
  flex-direction: column;
  gap: 28px;
}
.is-static .wcap {
  position: static;
}
.is-static .fan,
.is-static .wreact,
.is-static .wtap {
  display: none;
}
.is-static .card-slot {
  padding: 24px 0;
}
</style>
