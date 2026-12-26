# Проверки портала

Нужны Node и Playwright (Chromium).

```bash
node tests/flow.js                    # весь путь агента и админка (сам запускает сайт и сервер)
node tests/fx.test.js                 # валюты КП: пересчёт сумм, курс, текст WhatsApp (без браузера)
node tests/sends-server.test.js       # реестр отправок на сервере (без браузера)
node tests/google-server.test.js      # вход через Google на сервере: поддельные и чужие токены, привязка, блокировка (сам запускает сервер)

python3 -m http.server 8766                      # из корня сайта
node tests/mock/server.js backend/Code.gs 8790   # Code.gs в Node, таблица в памяти
node tests/kp-flow.js                 # панель КП: добавление, автосохранение, переключатели, отправка во все каналы, реестр (ONLY=computer|phone — одна часть)
GOOGLE_CLIENT_ID=123-abc.apps.googleusercontent.com node tests/mock/server.js backend/Code.gs 8791 &
API=http://localhost:8791/ node tests/google-flow.js   # вход через Google в браузере (вместо кнопки Google подставная)
```

Каждая строка выводит `OK` или `FAIL`.
