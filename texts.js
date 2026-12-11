/* Тексты страницы и помощника. Языки: ru, en, es. */
window.PD_TEXTS = {
  ru: {
    title: 'ProDriver: выгодный заказ видно за секунду',
    badge: 'Бесплатная тестовая версия',
    h1: 'Выгодный заказ видно за секунду',
    lead: 'Зелёная или красная плашка прямо поверх заказа в Uber и Lyft, по вашим правилам.',
    dl: 'Скачать для Android',
    dlOld: 'Не устанавливается («несовместимо»)? Версия для старых телефонов',
    needHelp: 'Помощь с установкой',
    dlNote: 'Только Android 8 и новее. iPhone не поддерживается.',
    demo: ['✓ $24.80 · Comfort · подача 5 мин', '$1.42/миля · $41/час · 17.5 миль', '5 мин (1.6 mi) до клиента', '31 мин (15.9 mi) поездка', 'Принять'],
    whyH: 'Что умеет ProDriver',
    feats: [
      ['banner', 'Плашка поверх заказа', 'Зелёная: заказ подходит. Красная: не подходит, и написано почему.'],
      ['money', '$ за милю и $ за час', 'Считаются сами, вместе с подачей. Можно задать минимум.'],
      ['filter', 'Свои фильтры', 'Минимальная цена для каждого класса: UberX, Comfort, XL, Black и других. Максимальная подача.'],
      ['voice', 'Голосовая подсказка', '«Выгодно, 25 долларов». Глаза остаются на дороге.'],
      ['stats', 'Итоги смены', 'Сколько заказов пришло, сколько выгодных, средние $ за милю.'],
      ['lang', 'Русский, English, Español', 'Язык выбирается по телефону.']
    ],
    howH: 'Как установить (2 минуты)',
    steps: [
      ['Скачайте ProDriver', 'Нажмите зелёную кнопку «Скачать для Android» вверху страницы.'],
      ['Откройте скачанный файл', 'Если телефон спросит, разрешите установку из этого источника и нажмите «Установить». Какие окна будут — с картинками ниже.'],
      ['Включите в «Спец. возможностях»', 'Откройте ProDriver, нажмите «Включить в "Спец. возможностях"», найдите ProDriver и включите.'],
      ['Настройте фильтры', 'Разрешите уведомления, впишите минимальные цены и нажмите «Сохранить».'],
      ['Выйдите на линию', 'Откройте Uber или Lyft, как обычно. Дальше ProDriver работает сам.']
,
      ["Выключите разрешение для браузера", "Настройки → Приложения → Chrome (или ваш браузер) → «Установка неизвестных приложений» → выключить. ProDriver продолжит работать."]
    ],
    warnH: "Какие окна покажет телефон, и почему это нормально",
    warnNote: "Так телефон предупреждает о любой программе не из Google Play. Текст на вашем телефоне может немного отличаться.",
    tapL: "Что нажать",
    whyL: "Почему так",
    warns: [{"n": "Шаг 2", "app": "Chrome", "t": "Установка заблокирована", "d": "В целях безопасности на телефоне запрещена установка неизвестных приложений из этого источника.", "btns": ["Отмена", "Настройки"], "hi": 1, "tg": "Разрешить из этого источника", "tap": "«Настройки» → включите «Разрешить из этого источника» → «Назад» → «Установить».", "why": "Разрешение получает браузер, а не ProDriver. Каждую установку Android всё равно спрашивает отдельно. После установки выключите его обратно (шаг 6)."}, {"n": "Шаг 2", "app": "Google Play Protect", "t": "Рекомендуется проверка приложения", "d": "Play Защита никогда не проверяла это приложение. Отправьте его в Google для сканирования на угрозы.", "btns": ["Проверить", "Не устанавливать"], "hi": 0, "tap": "«Проверить» → через несколько секунд «Установить». Если не начнётся: «Подробнее» → «Установить без проверки».", "why": "Google показывает это окно для любой программы не из Google Play. «Проверить» безопасно: Google просканирует ProDriver и разрешит установку."}, {"n": "Шаг 3", "app": "Android 13 и новее", "t": "Ограниченная настройка", "d": "В целях безопасности эта настройка сейчас недоступна.", "btns": ["OK"], "hi": 0, "tap": "«OK». Затем: Настройки → Приложения → ProDriver → ⋮ (вверху справа) → «Разрешить ограниченные настройки». Вернитесь и включите ещё раз.", "why": "Новые Android так защищают «Спец. возможности» для всех программ, скачанных не из Google Play."}, {"n": "Шаг 3", "app": "Спец. возможности", "t": "Разрешить приложению «ProDriver» полный контроль над устройством?", "d": "Просмотр и управление экраном. Просмотр и выполнение действий.", "btns": ["Разрешить", "Запретить"], "hi": 0, "tap": "«Разрешить».", "why": "Android пишет этот текст одинаково для любой программы со спец. возможностями. ProDriver только читает карточку заказа в Uber и Lyft: ничего не нажимает и ничего не отправляет с телефона. Доступ получает только ProDriver, другим программам он не открывается."}],
    tip: 'Переключатель серый? Настройки → Приложения → ProDriver → ⋮ → «Разрешить ограниченные настройки». Не получается — нажмите «Помощь».',
    safeH: 'Безопасно и честно',
    safe: [
      ['Ничего не нажимает за вас', 'ProDriver только смотрит на заказ и показывает плашку. Принимаете или пропускаете вы сами.'],
      ['Данные остаются на телефоне', 'Заказы, адреса и итоги никуда не отправляются.'],
      ['Предупреждение', 'Правила Uber и Lyft могут ограничивать сторонние программы. Пользуйтесь на свой риск.']
    ],
    privH: 'Конфиденциальность',
    priv: 'ProDriver читает экран только приложений Uber Driver и Lyft Driver, чтобы найти карточку заказа. Эти данные обрабатываются на телефоне и никуда не передаются. Журнал распознавания хранится на телефоне и отправляется только если вы сами нажмёте «Отправить журнал». Эта страница не использует счётчики и рекламу.',
    discH: 'Не связано с Uber и Lyft',
    disc: 'ProDriver — независимая программа. Она не связана с Uber Technologies, Inc. и Lyft, Inc. и не одобрена ими. Uber и Lyft — товарные знаки их владельцев.',
    help: 'Помощь',
    helper: 'Помощник ProDriver'
  },
  en: {
    title: 'ProDriver: spot a good ride in one second',
    badge: 'Free test version',
    h1: 'Spot a good ride in one second',
    lead: 'A green or red banner right over the ride request in Uber and Lyft, by your own rules.',
    dl: 'Download for Android',
    dlOld: 'Will not install ("not compatible")? Version for older phones',
    needHelp: 'Help with install',
    dlNote: 'Android 8 or newer only. iPhone is not supported.',
    demo: ['✓ $24.80 · Comfort · pickup 5 min', '$1.42/mi · $41/h · 17.5 mi', '5 min (1.6 mi) away', '31 min (15.9 mi) trip', 'Accept'],
    whyH: 'What ProDriver does',
    feats: [
      ['banner', 'Banner over the request', 'Green: the ride fits. Red: it does not, and it says why.'],
      ['money', '$ per mile and $ per hour', 'Calculated for you, pickup included. Set your own minimum.'],
      ['filter', 'Your own filters', 'Minimum price for every ride type: UberX, Comfort, XL, Black and more. Max pickup time.'],
      ['voice', 'Voice hint', '"Good order, 25 dollars." Keep your eyes on the road.'],
      ['stats', 'Shift summary', 'How many requests came in, how many were worth it, average $ per mile.'],
      ['lang', 'English, Español, Русский', 'Follows your phone language.']
    ],
    howH: 'How to install (2 minutes)',
    steps: [
      ['Download ProDriver', 'Tap the green "Download for Android" button at the top of this page.'],
      ['Open the downloaded file', 'If your phone asks, allow installs from this source and tap "Install". Pictures of every window are below.'],
      ['Turn it on in Accessibility', 'Open ProDriver, tap "Turn on in Accessibility", find ProDriver and turn it on.'],
      ['Set your filters', 'Allow notifications, enter your minimum prices and tap "Save".'],
      ['Go online', 'Open Uber or Lyft as usual. ProDriver does the rest.']
,
      ["Turn the browser permission off", "Settings → Apps → Chrome (or your browser) → \"Install unknown apps\" → off. ProDriver keeps working."]
    ],
    warnH: "Which windows your phone will show, and why that is normal",
    warnNote: "Your phone warns like this about any app that is not from Google Play. The wording on your phone may differ a little.",
    tapL: "What to tap",
    whyL: "Why",
    warns: [{"n": "Step 2", "app": "Chrome", "t": "Install blocked", "d": "For your security, your phone is not allowed to install unknown apps from this source.", "btns": ["Cancel", "Settings"], "hi": 1, "tg": "Allow from this source", "tap": "\"Settings\" → turn on \"Allow from this source\" → \"Back\" → \"Install\".", "why": "This permission goes to your browser, not to ProDriver. Android still asks before every install. Turn it back off after installing (step 6)."}, {"n": "Step 2", "app": "Google Play Protect", "t": "App scan recommended", "d": "Play Protect has never checked this app. Send it to Google to scan for threats.", "btns": ["Scan app", "Don't install"], "hi": 0, "tap": "\"Scan app\" → after a few seconds \"Install\". If it does not start: \"More details\" → \"Install without scanning\".", "why": "Google shows this for every app that is not from Google Play. Scanning is safe: Google checks ProDriver and lets you install it."}, {"n": "Step 3", "app": "Android 13 and newer", "t": "Restricted setting", "d": "For your security, this setting is currently unavailable.", "btns": ["OK"], "hi": 0, "tap": "\"OK\". Then: Settings → Apps → ProDriver → ⋮ (top right) → \"Allow restricted settings\". Go back and turn it on again.", "why": "Newer Android protects Accessibility like this for every app downloaded outside Google Play."}, {"n": "Step 3", "app": "Accessibility", "t": "Allow \"ProDriver\" to have full control of your device?", "d": "View and control screen. View and perform actions.", "btns": ["Allow", "Deny"], "hi": 0, "tap": "\"Allow\".", "why": "Android shows the same text for every Accessibility app. ProDriver only reads the ride card in Uber and Lyft: it never taps and sends nothing off your phone. Only ProDriver gets this access; it opens nothing to other apps."}],
    tip: 'Switch grayed out? Settings → Apps → ProDriver → ⋮ → "Allow restricted settings". Still stuck? Tap "Help".',
    safeH: 'Safe and honest',
    safe: [
      ['Never taps for you', 'ProDriver only reads the request and shows a banner. You accept or skip.'],
      ['Your data stays on your phone', 'Requests, addresses and summaries are never sent anywhere.'],
      ['Please note', 'Uber and Lyft rules may restrict third-party apps. Use at your own risk.']
    ],
    privH: 'Privacy',
    priv: 'ProDriver reads the screen of Uber Driver and Lyft Driver only, to find the ride request. This data is processed on your phone and never sent anywhere. The recognition log stays on your phone and is sent only if you tap "Send log" yourself. This page uses no trackers or ads.',
    discH: 'Not affiliated with Uber or Lyft',
    disc: 'ProDriver is an independent app. It is not affiliated with, endorsed or sponsored by Uber Technologies, Inc. or Lyft, Inc. Uber and Lyft are trademarks of their owners.',
    help: 'Help',
    helper: 'ProDriver helper'
  },
  es: {
    title: 'ProDriver: vea un buen viaje en un segundo',
    badge: 'Versión de prueba gratis',
    h1: 'Vea un buen viaje en un segundo',
    lead: 'Una franja verde o roja sobre la solicitud en Uber y Lyft, con sus propias reglas.',
    dl: 'Descargar para Android',
    dlOld: '¿No se instala ("no compatible")? Versión para teléfonos antiguos',
    needHelp: 'Ayuda para instalar',
    dlNote: 'Solo Android 8 o más nuevo. iPhone no es compatible.',
    demo: ['✓ $24.80 · Comfort · recogida 5 min', '$1.42/mi · $41/h · 17.5 mi', '5 min (1.6 mi) de distancia', '31 min (15.9 mi) viaje', 'Aceptar'],
    whyH: 'Qué hace ProDriver',
    feats: [
      ['banner', 'Franja sobre la solicitud', 'Verde: el viaje le conviene. Roja: no, y dice por qué.'],
      ['money', '$ por milla y $ por hora', 'Se calculan solos, con la recogida incluida. Fije su mínimo.'],
      ['filter', 'Sus propios filtros', 'Precio mínimo para cada categoría: UberX, Comfort, XL, Black y más. Recogida máxima.'],
      ['voice', 'Aviso por voz', '"Buen viaje, 25 dólares." La vista en el camino.'],
      ['stats', 'Resumen del turno', 'Cuántas solicitudes llegaron, cuántas convenían, promedio de $ por milla.'],
      ['lang', 'Español, English, Русский', 'Sigue el idioma del teléfono.']
    ],
    howH: 'Cómo instalar (2 minutos)',
    steps: [
      ['Descargue ProDriver', 'Toque el botón verde "Descargar para Android" arriba en esta página.'],
      ['Abra el archivo descargado', 'Si el teléfono pregunta, permita instalar desde esta fuente y toque "Instalar". Abajo verá cada ventana con imágenes.'],
      ['Actívelo en Accesibilidad', 'Abra ProDriver, toque "Activar en Accesibilidad", busque ProDriver y actívelo.'],
      ['Ajuste sus filtros', 'Permita las notificaciones, escriba sus precios mínimos y toque "Guardar".'],
      ['Conéctese', 'Abra Uber o Lyft como siempre. ProDriver hace el resto.']
,
      ["Desactive el permiso del navegador", "Ajustes → Apps → Chrome (o su navegador) → \"Instalar apps desconocidas\" → desactivar. ProDriver sigue funcionando."]
    ],
    warnH: "Qué ventanas mostrará el teléfono, y por qué es normal",
    warnNote: "El teléfono advierte así sobre cualquier app que no venga de Google Play. El texto en su teléfono puede variar un poco.",
    tapL: "Qué tocar",
    whyL: "Por qué",
    warns: [{"n": "Paso 2", "app": "Chrome", "t": "Instalación bloqueada", "d": "Por seguridad, su teléfono no permite instalar apps desconocidas de esta fuente.", "btns": ["Cancelar", "Ajustes"], "hi": 1, "tg": "Permitir de esta fuente", "tap": "\"Ajustes\" → active \"Permitir de esta fuente\" → \"Atrás\" → \"Instalar\".", "why": "El permiso es para su navegador, no para ProDriver. Android igual pregunta antes de cada instalación. Desactívelo después de instalar (paso 6)."}, {"n": "Paso 2", "app": "Google Play Protect", "t": "Se recomienda analizar la app", "d": "Play Protect nunca ha revisado esta app. Envíela a Google para buscar amenazas.", "btns": ["Analizar app", "No instalar"], "hi": 0, "tap": "\"Analizar app\" → en unos segundos \"Instalar\". Si no empieza: \"Más detalles\" → \"Instalar sin analizar\".", "why": "Google muestra esto para toda app que no venga de Google Play. Analizar es seguro: Google revisa ProDriver y le deja instalarla."}, {"n": "Paso 3", "app": "Android 13 o más nuevo", "t": "Ajuste restringido", "d": "Por su seguridad, este ajuste no está disponible ahora.", "btns": ["Aceptar"], "hi": 0, "tap": "\"Aceptar\". Luego: Ajustes → Apps → ProDriver → ⋮ (arriba a la derecha) → \"Permitir ajustes restringidos\". Vuelva y actívelo otra vez.", "why": "Android nuevo protege así la Accesibilidad para toda app descargada fuera de Google Play."}, {"n": "Paso 3", "app": "Accesibilidad", "t": "¿Permitir que \"ProDriver\" tenga control total del dispositivo?", "d": "Ver y controlar la pantalla. Ver y realizar acciones.", "btns": ["Permitir", "Denegar"], "hi": 0, "tap": "\"Permitir\".", "why": "Android muestra el mismo texto para toda app de Accesibilidad. ProDriver solo lee la tarjeta del viaje en Uber y Lyft: nunca toca nada y no envía nada fuera del teléfono. Solo ProDriver recibe este acceso; no lo abre a otras apps."}],
    tip: '¿Interruptor gris? Ajustes → Apps → ProDriver → ⋮ → "Permitir ajustes restringidos". ¿Sigue sin poder? Toque "Ayuda".',
    safeH: 'Seguro y honesto',
    safe: [
      ['Nunca toca por usted', 'ProDriver solo lee la solicitud y muestra una franja. Usted acepta o la deja pasar.'],
      ['Sus datos se quedan en el teléfono', 'Solicitudes, direcciones y resúmenes nunca se envían a ningún lado.'],
      ['Tenga en cuenta', 'Las reglas de Uber y Lyft pueden restringir apps de terceros. Úselo bajo su propio riesgo.']
    ],
    privH: 'Privacidad',
    priv: 'ProDriver lee la pantalla solo de Uber Driver y Lyft Driver, para encontrar la solicitud. Estos datos se procesan en su teléfono y no se envían a ningún lado. El registro se queda en el teléfono y se envía solo si usted toca "Enviar registro". Esta página no usa rastreadores ni anuncios.',
    discH: 'Sin relación con Uber ni Lyft',
    disc: 'ProDriver es una app independiente. No está afiliada, respaldada ni patrocinada por Uber Technologies, Inc. ni Lyft, Inc. Uber y Lyft son marcas de sus dueños.',
    help: 'Ayuda',
    helper: 'Asistente ProDriver'
  }
};

/* Помощник: вопросы и ответы */
window.PD_TEXTS.ru.helpData = {
  start: 'Здравствуйте! Я помогу установить и настроить ProDriver. Что случилось?',
  ok: 'Получилось 👍', other: 'Другой вопрос', done: 'Отлично! Удачной смены 🚗',
  topics: [
    ['dl', 'Как скачать и установить?'],
    ['blocked', 'Телефон не даёт установить'],
    ['protect', 'Play Protect предупреждает'],
    ['scary', "Почему телефон пишет, что это опасно?"],
    ['browseroff', "Как выключить разрешение для браузера?"],
    ['edgeicon', "Значок ProDriver у края экрана не убирается"],
    ['a11y', 'Как включить в «Спец. возможностях»?'],
    ['grey', 'Переключатель серый / «Ограниченная настройка»'],
    ['notfound', 'Не вижу ProDriver в списке'],
    ['nobanner', 'Плашка не появляется'],
    ['gray', 'Серая плашка «не распознал заказ»'],
    ['sleep', 'ProDriver выключается сам'],
    ['voice', 'Нет голосовой подсказки'],
    ['iphone', 'У меня iPhone'],
    ['safe', 'Это безопасно? Не заблокируют аккаунт?']
  ],
  answers: {
    dl: '1. Нажмите зелёную кнопку «Скачать для Android» на этой странице.\n2. Откройте уведомление «Скачано» или папку «Загрузки» и нажмите на ProDriver.apk.\n3. Нажмите «Установить», потом «Открыть».\n4. В ProDriver нажмите «Включить в "Спец. возможностях"» и включите ProDriver.',
    blocked: 'Это обычная защита Android для программ не из Google Play.\n\n1. В окне предупреждения нажмите «Настройки».\n2. Включите «Разрешить из этого источника».\n3. Нажмите «Назад» и «Установить».\n\nЕсли окна нет: Настройки → Приложения → Chrome (или ваш браузер) → «Установка неизвестных приложений» → Разрешить.',
    protect: 'Google Play Protect предупреждает обо всех программах не из Google Play.\n\nНажмите «Проверить»: через несколько секунд появится «Установить». Если нет — «Подробнее» → «Установить без проверки».\n\nProDriver ничего не отправляет с телефона и ничего не нажимает за вас.',
    scary: "Так Android предупреждает о любой программе не из Google Play. Окна и что в них нажимать показаны на странице с картинками, в разделе «Какие окна покажет телефон».\n\nВажно:\n• Галочка «Разрешить из этого источника» даётся браузеру. После установки её можно выключить: Настройки → Приложения → Chrome → «Установка неизвестных приложений» → выкл.\n• Доступ в «Спец. возможностях» получает только ProDriver. Он читает карточку заказа и ничего не нажимает.",
    browseroff: "1. Настройки → Приложения.\n2. Выберите Chrome (или браузер, которым скачивали).\n3. «Установка неизвестных приложений» → выключите.\n\nProDriver продолжит работать. Для обновления включите снова на минуту.",
    edgeicon: "Это системная кнопка Android «Быстрое включение спец. возможностей», а не часть ProDriver. Для работы она не нужна.\n\nКак убрать:\n1. Настройки → Спец. возможности (на Xiaomi: Настройки → Расширенные настройки → Спец. возможности).\n2. Откройте ProDriver (раздел «Установленные службы» или «Скачанные приложения»).\n3. Выключите только пункт «Ярлык ProDriver» / «Быстрое включение». Сам ProDriver не выключайте.\n\nИли: Спец. возможности → «Кнопка спец. возможностей» → уберите ProDriver.\nНе нашли? Там же сделайте кнопку маленькой и включите «Прозрачность при бездействии».\nНа некоторых телефонах её можно перетащить вниз на «Убрать».",
    a11y: '1. Откройте ProDriver.\n2. Нажмите «Включить в "Спец. возможностях"».\n3. В списке найдите «ProDriver: фильтр заказов» (иногда в разделе «Установленные приложения» или «Скачанные приложения»).\n4. Включите переключатель и нажмите «Разрешить».\n5. Вернитесь в ProDriver: вверху должно быть зелёное «✓ ProDriver включён».',
    grey: 'На Android 13 и новее система закрывает эту настройку для программ не из Google Play.\n\n1. Откройте Настройки → Приложения → ProDriver.\n2. Нажмите ⋮ (три точки вверху справа).\n3. Нажмите «Разрешить ограниченные настройки» и подтвердите.\n4. Снова откройте «Спец. возможности» и включите ProDriver.\n\nЕсли пункта ⋮ нет, сначала попробуйте включить ProDriver один раз: появится окно, а после него пункт.',
    notfound: 'ProDriver может быть в отдельном разделе:\n• «Установленные приложения» или «Скачанные приложения» (Samsung, Google Pixel);\n• «Другие приложения» или «Загруженные службы» (Xiaomi, Motorola).\n\nЕсли его нет совсем, ProDriver не установился: скачайте и установите ещё раз.',
    nobanner: 'Проверьте по порядку:\n1. В ProDriver вверху зелёное «✓ ProDriver включён». Если красное, включите его в «Спец. возможностях».\n2. Включён переключатель «Показывать плашку поверх Uber и Lyft».\n3. Нажмите «Проверка: зелёная»: плашка должна появиться.\n4. Батарея: Настройки → Приложения → ProDriver → Батарея → «Без ограничений».\n5. Перезагрузите телефон.',
    gray: 'Значит, Uber или Lyft показали заказ, но ProDriver не смог прочитать цену или время. Так бывает после обновления их приложения.\n\nВ ProDriver нажмите «Отправить журнал» и отправьте его нам. Мы поправим распознавание в следующей версии.',
    sleep: 'Телефон «усыпляет» программы, чтобы беречь батарею.\n\n• Samsung: Настройки → Приложения → ProDriver → Батарея → «Без ограничений».\n• Xiaomi: Настройки → Приложения → ProDriver → Контроль активности → «Нет ограничений», и включите «Автозапуск».\n• Другие: Настройки → Приложения → ProDriver → Батарея → «Не оптимизировать».',
    voice: '1. В ProDriver включите «Голосовая подсказка».\n2. Прибавьте громкость, когда звучит подсказка (это громкость навигации или медиа).\n3. Проверьте синтез речи: Настройки → Спец. возможности → «Синтез речи». Должен быть выбран «Google», язык установлен.\n4. Нажмите «Проверка: зелёная»: вы должны услышать подсказку.',
    iphone: 'К сожалению, ProDriver работает только на Android. iPhone не разрешает программам читать экран других приложений, поэтому сделать такую программу для iPhone невозможно.',
    safe: 'ProDriver ничего не нажимает за вас: не принимает и не отклоняет заказы. Он только читает экран и показывает плашку. Данные остаются на телефоне.\n\nЧестно: правила Uber и Lyft могут ограничивать сторонние программы. Строже всего наказывают за программы, которые сами принимают заказы. ProDriver так не делает, но риск не нулевой. Решение за вами.'
  }
};
window.PD_TEXTS.en.helpData = {
  start: 'Hi! I will help you install and set up ProDriver. What is the problem?',
  ok: 'It worked 👍', other: 'Another question', done: 'Great! Have a good shift 🚗',
  topics: [
    ['dl', 'How do I download and install?'],
    ['blocked', 'My phone will not let me install'],
    ['protect', 'Play Protect shows a warning'],
    ['scary', "Why does my phone say it is dangerous?"],
    ['browseroff', "How do I turn the browser permission off?"],
    ['edgeicon', "ProDriver icon at the screen edge will not go away"],
    ['a11y', 'How do I turn it on in Accessibility?'],
    ['grey', 'Switch is gray / "Restricted setting"'],
    ['notfound', 'I cannot find ProDriver in the list'],
    ['nobanner', 'The banner does not show up'],
    ['gray', 'Gray banner "did not recognize"'],
    ['sleep', 'ProDriver turns itself off'],
    ['voice', 'No voice hint'],
    ['iphone', 'I have an iPhone'],
    ['safe', 'Is it safe? Will my account be blocked?']
  ],
  answers: {
    dl: '1. Tap the green "Download for Android" button on this page.\n2. Open the "Downloaded" notification or the Downloads folder and tap ProDriver.apk.\n3. Tap "Install", then "Open".\n4. In ProDriver tap "Turn on in Accessibility" and turn ProDriver on.',
    blocked: 'This is normal Android protection for apps outside Google Play.\n\n1. In the warning tap "Settings".\n2. Turn on "Allow from this source".\n3. Tap "Back" and "Install".\n\nNo warning? Settings → Apps → Chrome (or your browser) → "Install unknown apps" → Allow.',
    protect: 'Google Play Protect warns about every app that is not from Google Play.\n\nTap "Scan app": after a few seconds "Install" appears. If not: "More details" → "Install without scanning".\n\nProDriver sends nothing off your phone and never taps for you.',
    scary: "Android warns like this about any app that is not from Google Play. The windows and what to tap are shown with pictures on the page, in \"Which windows your phone will show\".\n\nGood to know:\n• \"Allow from this source\" is given to your browser. You can turn it off after installing: Settings → Apps → Chrome → \"Install unknown apps\" → off.\n• Only ProDriver gets Accessibility access. It reads the ride card and never taps.",
    browseroff: "1. Settings → Apps.\n2. Pick Chrome (or the browser you downloaded with).\n3. \"Install unknown apps\" → turn off.\n\nProDriver keeps working. To update it later, turn it on for a minute.",
    edgeicon: "This is the Android \"Accessibility shortcut\" button, not part of ProDriver. It is not needed.\n\nTo remove it:\n1. Settings → Accessibility (on Xiaomi: Settings → Additional settings → Accessibility).\n2. Open ProDriver (under \"Installed services\" or \"Downloaded apps\").\n3. Turn off only \"ProDriver shortcut\". Keep ProDriver itself on.\n\nOr: Accessibility → \"Accessibility button\" → remove ProDriver.\nCannot find it? Make the button small and turn on \"Fade when not in use\".\nOn some phones you can drag it down onto \"Remove\".",
    a11y: '1. Open ProDriver.\n2. Tap "Turn on in Accessibility".\n3. Find "ProDriver: order filter" (sometimes under "Installed apps" or "Downloaded apps").\n4. Turn the switch on and tap "Allow".\n5. Go back to ProDriver: the top should say "✓ ProDriver is on" in green.',
    grey: 'On Android 13 and newer the system locks this setting for apps outside Google Play.\n\n1. Open Settings → Apps → ProDriver.\n2. Tap ⋮ (three dots, top right).\n3. Tap "Allow restricted settings" and confirm.\n4. Open Accessibility again and turn ProDriver on.\n\nNo ⋮ option? Try turning ProDriver on once first: a message appears, and after it the option.',
    notfound: 'ProDriver may be in a separate section:\n• "Installed apps" or "Downloaded apps" (Samsung, Google Pixel);\n• "Other apps" or "Downloaded services" (Xiaomi, Motorola).\n\nIf it is not there at all, ProDriver did not install: download and install it again.',
    nobanner: 'Check in order:\n1. ProDriver shows "✓ ProDriver is on" in green at the top. If red, turn it on in Accessibility.\n2. "Show banner over Uber and Lyft" is on.\n3. Tap "Test: green": the banner should appear.\n4. Battery: Settings → Apps → ProDriver → Battery → "Unrestricted".\n5. Restart the phone.',
    gray: 'Uber or Lyft showed a request, but ProDriver could not read the price or time. This happens after they update their app.\n\nIn ProDriver tap "Send log" and send it to us. We will fix recognition in the next version.',
    sleep: 'Your phone puts apps to sleep to save battery.\n\n• Samsung: Settings → Apps → ProDriver → Battery → "Unrestricted".\n• Xiaomi: Settings → Apps → ProDriver → Battery saver → "No restrictions", and turn on "Autostart".\n• Others: Settings → Apps → ProDriver → Battery → "Don\'t optimize".',
    voice: '1. In ProDriver turn on "Voice hint".\n2. Raise the volume while a hint is playing (navigation or media volume).\n3. Check text-to-speech: Settings → Accessibility → "Text-to-speech output". "Google" should be selected with the language installed.\n4. Tap "Test: green": you should hear the hint.',
    iphone: 'Sorry, ProDriver works on Android only. iPhone does not allow apps to read the screen of other apps, so an app like this is not possible on iPhone.',
    safe: 'ProDriver never taps for you: it does not accept or decline requests. It only reads the screen and shows a banner. Your data stays on the phone.\n\nTo be honest: Uber and Lyft rules may restrict third-party apps. They are strictest with apps that accept rides automatically. ProDriver does not, but the risk is not zero. It is your choice.'
  }
};
window.PD_TEXTS.es.helpData = {
  start: '¡Hola! Le ayudo a instalar y configurar ProDriver. ¿Qué pasa?',
  ok: 'Funcionó 👍', other: 'Otra pregunta', done: '¡Excelente! Buen turno 🚗',
  topics: [
    ['dl', '¿Cómo descargo e instalo?'],
    ['blocked', 'El teléfono no me deja instalar'],
    ['protect', 'Play Protect muestra una advertencia'],
    ['scary', "¿Por qué el teléfono dice que es peligroso?"],
    ['browseroff', "¿Cómo desactivo el permiso del navegador?"],
    ['edgeicon', "El icono de ProDriver en el borde no se quita"],
    ['a11y', '¿Cómo lo activo en Accesibilidad?'],
    ['grey', 'Interruptor gris / "Ajuste restringido"'],
    ['notfound', 'No veo ProDriver en la lista'],
    ['nobanner', 'La franja no aparece'],
    ['gray', 'Franja gris "no reconoció el viaje"'],
    ['sleep', 'ProDriver se apaga solo'],
    ['voice', 'No hay aviso por voz'],
    ['iphone', 'Tengo iPhone'],
    ['safe', '¿Es seguro? ¿Me bloquearán la cuenta?']
  ],
  answers: {
    dl: '1. Toque el botón verde "Descargar para Android" en esta página.\n2. Abra la notificación "Descargado" o la carpeta Descargas y toque ProDriver.apk.\n3. Toque "Instalar" y luego "Abrir".\n4. En ProDriver toque "Activar en Accesibilidad" y active ProDriver.',
    blocked: 'Es la protección normal de Android para apps fuera de Google Play.\n\n1. En la advertencia toque "Ajustes".\n2. Active "Permitir de esta fuente".\n3. Toque "Atrás" e "Instalar".\n\n¿No sale la advertencia? Ajustes → Apps → Chrome (o su navegador) → "Instalar apps desconocidas" → Permitir.',
    protect: 'Google Play Protect advierte sobre todas las apps que no son de Google Play.\n\nToque "Analizar app": en unos segundos aparece "Instalar". Si no: "Más detalles" → "Instalar sin analizar".\n\nProDriver no envía nada fuera del teléfono y nunca toca por usted.',
    scary: "Android advierte así sobre cualquier app que no venga de Google Play. Las ventanas y qué tocar se muestran con imágenes en la página, en \"Qué ventanas mostrará el teléfono\".\n\nBueno saber:\n• \"Permitir de esta fuente\" se da al navegador. Puede desactivarlo después: Ajustes → Apps → Chrome → \"Instalar apps desconocidas\" → desactivar.\n• Solo ProDriver recibe acceso de Accesibilidad. Lee la tarjeta del viaje y nunca toca nada.",
    browseroff: "1. Ajustes → Apps.\n2. Elija Chrome (o el navegador con el que descargó).\n3. \"Instalar apps desconocidas\" → desactivar.\n\nProDriver sigue funcionando. Para actualizar, actívelo un minuto.",
    edgeicon: "Es el botón de Android \"Acceso directo de accesibilidad\", no es parte de ProDriver. No hace falta.\n\nPara quitarlo:\n1. Ajustes → Accesibilidad (en Xiaomi: Ajustes → Ajustes adicionales → Accesibilidad).\n2. Abra ProDriver (\"Servicios instalados\" o \"Apps descargadas\").\n3. Desactive solo \"Acceso directo de ProDriver\". Deje ProDriver activado.\n\nO: Accesibilidad → \"Botón de accesibilidad\" → quite ProDriver.\n¿No lo encuentra? Haga el botón pequeño y active \"Atenuar si no se usa\".\nEn algunos teléfonos se puede arrastrar abajo sobre \"Quitar\".",
    a11y: '1. Abra ProDriver.\n2. Toque "Activar en Accesibilidad".\n3. Busque "ProDriver: filtro de viajes" (a veces en "Apps instaladas" o "Apps descargadas").\n4. Active el interruptor y toque "Permitir".\n5. Vuelva a ProDriver: arriba debe decir "✓ ProDriver está activado" en verde.',
    grey: 'En Android 13 y más nuevo el sistema bloquea este ajuste para apps fuera de Google Play.\n\n1. Abra Ajustes → Apps → ProDriver.\n2. Toque ⋮ (tres puntos, arriba a la derecha).\n3. Toque "Permitir ajustes restringidos" y confirme.\n4. Abra Accesibilidad otra vez y active ProDriver.\n\n¿No aparece ⋮? Intente activar ProDriver una vez primero: sale un mensaje y después la opción.',
    notfound: 'ProDriver puede estar en otra sección:\n• "Apps instaladas" o "Apps descargadas" (Samsung, Google Pixel);\n• "Otras apps" o "Servicios descargados" (Xiaomi, Motorola).\n\nSi no está en ningún lado, no se instaló: descárguelo e instálelo otra vez.',
    nobanner: 'Revise en orden:\n1. ProDriver muestra arriba "✓ ProDriver está activado" en verde. Si está en rojo, actívelo en Accesibilidad.\n2. "Mostrar franja sobre Uber y Lyft" está activado.\n3. Toque "Prueba: verde": debe aparecer la franja.\n4. Batería: Ajustes → Apps → ProDriver → Batería → "Sin restricciones".\n5. Reinicie el teléfono.',
    gray: 'Uber o Lyft mostraron un viaje, pero ProDriver no pudo leer el precio o el tiempo. Pasa cuando ellos actualizan su app.\n\nEn ProDriver toque "Enviar registro" y envíenoslo. Lo corregiremos en la próxima versión.',
    sleep: 'El teléfono duerme las apps para ahorrar batería.\n\n• Samsung: Ajustes → Apps → ProDriver → Batería → "Sin restricciones".\n• Xiaomi: Ajustes → Apps → ProDriver → Ahorro de batería → "Sin restricciones", y active "Inicio automático".\n• Otros: Ajustes → Apps → ProDriver → Batería → "No optimizar".',
    voice: '1. En ProDriver active "Aviso por voz".\n2. Suba el volumen mientras suena un aviso (volumen de navegación o multimedia).\n3. Revise la síntesis de voz: Ajustes → Accesibilidad → "Salida de texto a voz". Debe estar "Google" con el idioma instalado.\n4. Toque "Prueba: verde": debe oír el aviso.',
    iphone: 'Lo sentimos, ProDriver funciona solo en Android. iPhone no permite que las apps lean la pantalla de otras apps, así que una app así no es posible en iPhone.',
    safe: 'ProDriver nunca toca por usted: no acepta ni rechaza viajes. Solo lee la pantalla y muestra una franja. Sus datos se quedan en el teléfono.\n\nCon honestidad: las reglas de Uber y Lyft pueden restringir apps de terceros. Son más estrictos con apps que aceptan viajes solas. ProDriver no lo hace, pero el riesgo no es cero. Usted decide.'
  }
};
