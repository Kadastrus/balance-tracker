# Balance Tracker

<!-- TOC -->
* [Balance Tracker](#balance-tracker)
  * [Description](#description)
  * [Creating tables in a database](#creating-tables-in-a-database)
  * [Creating a test user in the database](#creating-a-test-user-in-the-database)
  * [Request to withdraw funds from the balance](#request-to-withdraw-funds-from-the-balance)
<!-- TOC -->

## Description

A simple balance tracking web service.

Web service supports:
- safe withdrawal of funds from the user's balance
- logging requests
- authentication
- endpoint body validation
- swagger

## Creating tables in a database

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

## Creating a test user in the database

```postgresql
INSERT INTO public.users(balance)
VALUES (100);
```

## Request to withdraw funds from the balance

```bash
curl -X POST "http://localhost:3000/balance/withdraw" \
  -H "Authorization: Bearer full-access-token" \
  -H "Content-Type: application/json" \
  -d '{"userId":1,"amount":1}'
```
