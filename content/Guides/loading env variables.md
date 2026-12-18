---
title: Loading Environment Variables (.env)
tags: [guide, python, dotenv]
---

# 🔐 Loading Environment Variables in Python

> [!abstract] Why
> Keep secrets (API keys, passwords, database URLs) **out of your code**. Put them in a `.env` file, load them when the program starts, and never commit that file.

## 1. 📦 Install

```bash
pip install python-dotenv
```

## 2. 📝 Create a `.env` file

One `KEY=value` per line, in the project folder:

```bash
# .env
SECRET_KEY=change-me
DATABASE_URL=postgresql://user:password@localhost:5432/mydb
```

## 3. 🐍 Load it in Python

```python
import os
from dotenv import load_dotenv

# Load the .env file into os.environ
load_dotenv()

# Access the variables
secret_key = os.getenv("SECRET_KEY")
db_url = os.environ.get("DATABASE_URL")

print(secret_key)

```

> [!info] Where does `load_dotenv()` look?
> It starts in the folder of the script that calls it (or the current working folder in a notebook) and walks **up** through the parent folders until it finds a `.env`. To be explicit, pass a path: `load_dotenv(".env")`.

| Call | If the variable is missing |
|---|---|
| `os.getenv("KEY")` | returns `None` |
| `os.environ.get("KEY")` | returns `None` (same as above) |
| `os.environ["KEY"]` | raises `KeyError` |

> [!tip] Defaults and overriding
> - Both `get` forms take a fallback value: `os.getenv("DEBUG", "false")`
> - Variables that are **already set** in the environment win over the `.env` file. Use `load_dotenv(override=True)` if the `.env` values should win instead.

## 4. 🙈 Keep it out of git

Add this line to `.gitignore`:

```gitignore
.env
```

> [!warning] Never commit `.env`
> Commit a `.env.example` instead: the same keys with placeholder values, so others know which variables to set.

## 🔗 Related

- [[Python-Virtual-Environment-Setup-Guide|Python Virtual Environments]]
- [[git-setup|Git Guide]]
