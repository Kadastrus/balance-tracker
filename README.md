## Balance Tracker

<!-- TOC -->
  * [Balance Tracker](#balance-tracker)
  * [Структура БД](#структура-бд)
  * [Создание тестового пользователя](#создание-тестового-пользователя)
<!-- TOC -->

## Созадние таблиц в БД

```postgresql
CREATE TABLE public.users (
  id serial PRIMARY KEY NOT NULL,
  balance numeric
);

CREATE TABLE public.history (
  id serial PRIMARY KEY NOT NULL,
  user_id int NOT NULL,
  action varchar NOT NULL,
  amount numeric NOT NULL,
  ts timestamptz NOT NULL DEFAULT NOW(),

  FOREIGN KEY (user_id) REFERENCES public.users (id) ON DELETE CASCADE
);
```

## Создание тестового пользователя в БД

```postgresql
INSERT INTO public.users(balance)
VALUES (100);
```
