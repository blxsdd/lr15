# The Wild Oasis — ЛР14 + ЛР15

Продовження лабораторної 14: Next.js App Router, RSC/SSR, Tailwind CSS 4, вкладені маршрути та реляційна база Supabase. В архіві повний проєкт, а не лише зміни. Стартовий архів ЛР15 збігається з попереднім. Оригінальні `bg.png`, `logo.png`, `about-1.jpg`, `about-2.jpg` збережено.

## 1. Запуск у VS Code

Відкрити папку `wild-oasis` (саме ту, де `package.json`). Node.js 22 (LTS-сумісна версія), npm. У терміналі:

```bash
npm install
npm run dev
```

Відкрити http://localhost:3000. За потреби `npm run build` для production. `next/font/google` завантажує Josefin Sans під час компіляції, тому для першої збірки потрібен доступ до npm і Google Fonts.

Без заповненого `.env.local` діє локальний демонстраційний режим ЛР14, із JSON-файлом `.data/database.json`. На сторінці Cabins зазначено джерело даних. Для здачі ЛР15 необхідно налаштувати реальну базу Supabase нижче. Два режими не синхронізуються: створіть нового тестового гостя у Supabase. Якщо треба зберегти попередні локальні тестові бронювання, скопіюйте `.data/database.json` з ЛР14 (лише для локального режиму).

## 2. Supabase — обов'язковий етап ЛР15

1. Відкрити https://supabase.com/dashboard і створити новий проєкт (окремий від будь-яких реальних даних).
2. У SQL Editor → New query вставити **весь** файл `supabase.sql` і натиснути Run. Скрипт створює `cabins`, `guests`, `settings`, `bookings`, допоміжну `guest_sessions`, зв'язки FK, RLS, два public buckets `avatars`, `cabin-images`, один рядок settings і 8 демонстраційних номерів. Якщо у вас уже створені таблиці вручну з іншими назвами/типами колонок, не запускайте цей скрипт поверх них: використайте новий навчальний проєкт.
3. У корені проєкту створити `.env.local` (скопіювати `.env.example`; PowerShell: `Copy-Item .env.example .env.local`). Вписати свої значення:

```dotenv
SUPABASE_URL=https://YOUR-PROJECT.supabase.co
SUPABASE_KEY=YOUR_SERVER_SECRET_OR_LEGACY_SERVICE_ROLE_KEY
SECURE_COOKIES=false
```

Project URL та ключ беруться з налаштувань API/Connect у вашому проєкті Supabase. Використовується серверний secret або legacy service_role, як у методичці. Не використовуйте publishable/anon key у цьому навчальному серверному клієнті. **Не надсилайте секретний ключ у чат, не публікуйте `.env.local` у GitHub і не додавайте `NEXT_PUBLIC_`.** `server-only` блокує імпорт секретного клієнта в браузер. Для HTTPS установіть `SECURE_COOKIES=true`.
4. Зупинити сервер Ctrl+C і знову виконати `npm run dev`. Зареєструвати вигаданого гостя через `/login?mode=register`. На `/cabins` має бути напис `Source: Supabase · cabins table`. Змінити ціну одного номера у Table Editor → cabins, оновити сторінку — ціна має оновитися. При неправильних ключах або SQL помилка відобразиться, а не приховано заміниться демонстраційними даними.

### Фото номерів

Окремого архіву «Малюнки для розділу Cabins» у наданих матеріалах немає. Є тільки фон, логотип і дві фотографії About; тому рядки cabins тимчасово використовують оригінальний `/bg.png`, а не вигадані фотографії інтер'єрів. Якщо завантажите матеріали Moodle, покладіть `cabin-001.jpg` … `cabin-008.jpg` до папки `cabin-images` і виконайте `npm run seed:images`. Скрипт завантажить зображення у bucket і встановить їх public URL в таблиці. Або завантажте файли у Storage → cabin-images вручну, скопіюйте Public URL в поле image відповідного рядка. `next.config.mjs` дозволяє next/image лише налаштований домен і шлях bucket cabin-images. Після зміни .env.local перезапустіть Next.js.

### Схема та захист

- `cabins`: id, created_at, name, maxCapacity, regularPrice, discount, description, image.
- `guests`: id, created_at, fullName, email, nationalID, nationality, countryFlag. Додатковий passwordHash для попереднього навчального входу; не зберігається відкритий пароль.
- `settings`: minBookingLength=3, maxBookingLength=90, maxGuestsPerBooking=8, breakfastPrice=15 (демонстраційні налаштування за прикладом методички).
- `bookings`: id, created_at, startDate/endDate (тип date для бронювання за добами), numNights, numGuests, cabinPrice, extrasPrice, totalPrice, status, hasBreakfast, isPaid, observation, cabinID → cabins.id, guestsID → guests.id.
- `guest_sessions`: хеш токена, FK гостя, час завершення сесії. Запити відбуваються на сервері; профіль та бронювання фільтруються за ідентифікатором гостя з сесії. Перетин дат забороняє PostgreSQL exclusion constraint.

RLS увімкнено для всіх таблиць. На відміну від методички, яка демонструє публічне читання всіх таблиць, публічне читання дозволено тільки для `cabins` та `settings`, а `guests`, `bookings`, `guest_sessions` закриті від anon/authenticated. Серверний secret обходить RLS, тому перевірка власника в серверних діях є обов'язковою. Збережено навчальну авторизацію ЛР14, не Supabase Auth; це демонстрація, не production-система. Не використовуйте реальні паролі, паспортні дані, платежі або дані реальних гостей.

## 3. Перевірка викладачем

| Сторінка / файл | Що перевірити |
|---|---|
| `/` | головна сторінка з ЛР14 |
| `/account` | вкладений layout, бокова навігація |
| `/account/reservations` | ReservationCard, date-fns, DeleteReservation |
| `/account/profile` | SelectCountry, поле demo national ID, збереження профілю |
| `/cabins` | завантаження з Supabase, CabinsList, Suspense; статична частина каталогу не чекає на список |
| `/cabins/1` | динамічний маршрут, getCabin(id), title через generateMetadata |
| `/cabins/999999` | not-found |
| `/account/reservations/edit?id=...` | редагування власної резервації |
| `/image-quality` | попередній експеримент ЛР14 |
| `app/error.js` | error.message і reset; production Next.js може приховувати внутрішні серверні повідомлення |

Тестовий приклад: створити вигаданого гостя Demo Student / demo@example.test / demo1234. Після входу обрати номер, встановити майбутні дати на 3 або більше ночей, створити бронювання. Перевірити Table Editor → bookings, зокрема status=unconfirmed, isPaid=false, зв'язки. Перевірити редагування та видалення. У профілі використати тільки вигадані дані. Sign out має повернути до форми входу. Створити другого тестового гостя і переконатися, що він не бачить бронювання першого. Для перевірки error boundary у dev можна тимчасово додати `throw new Error('LR15 test error')` на початку CabinsList, потім видалити цей рядок і натиснути Try again. Для спостереження за Suspense можна тимчасово додати затримку `await new Promise(r => setTimeout(r, 1500))` у CabinsList. Не залишати тестові зміни у готовому проєкті.

## 4. Структура

```
app/
  _components/   # SideNavigation, ReservationCard, DeleteReservation, SelectCountry, SignInButton, SignOutButton, CabinsList, Spinner, SpinnerMini та компоненти ЛР14
  _lib/          # data-service, supabase, remote-store, actions, auth
  _styles/globals.css
  account/layout.js
  account/reservations/page.js
  account/reservations/edit/page.js
  account/profile/page.js
  cabins/page.js
  cabins/loading.js
  cabins/[cabinId]/page.js
  about/page.js
  login/page.js
  image-quality/page.js
  error.js
  loading.js
  layout.js
  page.js
public/
scripts/upload-cabin-images.mjs
cabin-images/
supabase.sql
.env.example
next.config.mjs
package.json
```

## 5. Висновок

У роботі реалізовано вкладену маршрутизацію та повторне використання layout, серверне отримання даних з реляційної БД, динамічні маршрути й метадані, оптимізацію зображень із віддаленого Storage, асинхронне відображення через Suspense та механізм обробки помилок. Проєкт підготовлено до підключення власної бази Supabase. Фактичне виконання SQL і перевірка онлайн-бази потребують доступу до вашого облікового запису.
