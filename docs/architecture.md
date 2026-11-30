# Архитектура сайта Ричесс

## Страницы и переходы

```mermaid
flowchart TD
    Home[Главная /] --> Services[Каталог /services]
    Home --> Calc[Калькулятор /calculator]
    Home --> Reviews[Отзывы /reviews]
    Home --> Contacts[Контакты /contacts]
    Services --> Detail[Карточка услуги /services/:slug]
    Detail --> Contacts
    Calc -->|Услуга и расчёт в комментарии| Contacts
    Prices[Прайс /prices] --> Calc
    Gallery[Галерея /gallery]
    About[О компании /about]
    FAQ[Вопросы /faq]
    Any[Неизвестный URL] --> NotFound[404]
```

React Router отображает общую оболочку: `Header`, выбранную страницу и `Footer`. Каждый маршрут загружается через `React.lazy`. `ScrollToTop` сбрасывает прокрутку при переходе. Каждая страница задаёт собственные title, description и Open Graph поля компонентом `Seo`.

## Путь заявки до Telegram

```mermaid
sequenceDiagram
    actor Client as Клиент
    participant Form as OrderForm (браузер)
    participant API as /api/order (Vercel Function)
    participant Env as Переменные окружения Vercel
    participant TG as Telegram Bot API
    participant Admin as Чат администратора
    Client->>Form: Имя, телефон, услуга, дата, комментарий
    Form->>Form: Проверка HTML-полей и маска +7
    Form->>API: POST /api/order (JSON)
    API->>API: Повторная валидация и ограничение длины полей
    API->>Env: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID
    API->>TG: sendMessage (текст заявки)
    TG->>Admin: Новая заявка
    API-->>Form: JSON успеха или ошибка
    Form-->>Client: Состояние загрузки, успеха или ошибки
```

В браузерный bundle секреты не попадают: их читает только `api/order.js`. При отсутствии настройки функция отвечает ошибкой; если Telegram недоступен, клиент получает сообщение с предложением повторить отправку или позвонить.

## Слои приложения

- `src/pages/` — компоненты маршрутов и SEO-метаданные.
- `src/components/` — навигация, карточки, форма, калькуляторные и контентные блоки.
- `src/data/` — редактируемые массивы услуг, цен, отзывов и вопросов.
- `api/` — функция Vercel для серверной отправки заявки.
- `vercel.json` — SPA rewrite; API остаётся отдельной функцией Vercel.
