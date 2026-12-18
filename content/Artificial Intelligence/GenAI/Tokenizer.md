---
title: Tokenizer
tags: [genai, llm]
---

# 🔤 Tokenizer

> [!abstract] What a tokenizer does
> LLMs don't read letters or whole words, they read **tokens**: chunks of text such as a word, part of a word, or a punctuation mark. The tokenizer splits text into tokens and turns each one into a number (its ID).

🔗 **Try it yourself:** [OpenAI Tokenizer](https://platform.openai.com/tokenizer)

![](assets/excalidraw/genai/tokenizer.light.svg)

## 📏 Rules of thumb (English)

| Text | ≈ Tokens |
|---|---|
| 4 characters | 1 token |
| ¾ of a word | 1 token |
| 75 words | 100 tokens |

> [!note] Averages, not exact counts
> These are averages for English prose. Other languages and code often need **more** tokens for the same amount of text.

## 🧠 Things to remember

- 🪟 **Context window = input tokens + output tokens combined**: a long prompt leaves less room for the answer
- 💻 **Code tokenizes less efficiently than prose**: symbols and unusual variable names split into several small tokens
- 🔀 **The same word can split differently**: `strawberry` after a space is 1 token, but `Strawberries` at the start of a sentence is 3 (see the diagram)

## 🔗 Related

- [[Parameters|LLM Parameters]]
