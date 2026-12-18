---
title: LLM Parameters
tags: [genai, llm]
---

# 🎛️ LLM Parameters

> [!abstract] What this note covers
> Two settings that change how a language model answers, each tested with the same prompt: **"what color is a strawberry?"**

| Parameter | What it controls | Low value | High value |
|---|---|---|---|
| `temperature` | how random the word choice is | focused, repeatable answers | more varied and creative, more likely to ramble |
| `max_tokens` | the longest the answer can be | short, may stop mid-sentence | room for a full answer |

---

## 🌡️ Temperature

Before writing each token, the model gives every possible next token a probability. Temperature reshapes those probabilities before one is picked:

- **0**: the most likely token wins every time, so answers are focused and nearly the same on every run
- **1**: the model's own, unchanged probabilities
- **2**: the probabilities are flattened, so unlikely tokens get picked more often: more variety, and more rambling

The range is usually **0 to 2** (OpenAI-style APIs); some APIs, such as Anthropic's, cap it at 1.

![](assets/excalidraw/genai/temperature.light.svg)

> [!info]- The math
> The model gives every token a score $z_i$ (a logit). Temperature $T$ divides the scores before the softmax:
> $$p_i = \frac{e^{z_i / T}}{\sum_j e^{z_j / T}}$$
> $T < 1$ widens the gaps between scores (sharper), $T > 1$ shrinks them (flatter). $T = 0$ is treated as "always take the top token" (greedy decoding), though API answers can still vary slightly between runs.

### 🍓 Test: "what color is a strawberry?"

> [!example] 🧊 temperature 0
> A ripe strawberry is usually a bright, juicy **red**. Some varieties can be white or yellow, but the classic, most common color is red.

> [!example] 🌤️ temperature 1
> Strawberries are most commonly bright red—though the flesh is actually a pinkish‑orange hue. Some varieties are white, pink, or even purple, but the classic, ripe strawberry you see on a grocery shelf is that vivid red color.

> [!example] 🔥 temperature 2
> Most ripe strawberries are a bright, rosy‑red—think vivid `#FF3550`. The shade can deepen or fade depending on variety, ripeness, and growing conditions.
>
> | Stage/Color | Typical Shade |
> |-------------|---------------|
> | Fully ripe | Deep‑vibrant red (rich, almost maroon) |
> | Nearly ripe | Ranging from magenta to light pink |
> | Over‑ripened / mushy | Darkening brownish‑red hues |
> | Underripe or very young | Lighter pink → light pinkish‑orange |
> | Occasionally | Green (though commercial markets rarely sell green strawberries) |
>
> So for casual conversation, “strawberries are generally a bright red.”

> [!note] What changed
> At **0** the answer is short and direct. At **1** it adds detail (the flesh color, other varieties). At **2** it wanders: a hex code and a whole table nobody asked for.

---

## ✂️ max_tokens

The maximum number of tokens the model may generate. When it hits the limit, generation simply **stops, even mid-sentence**. It does not make the model write a shorter, complete answer.

### 🍓 Test: same prompt

| `max_tokens` | Output |
|---|---|
| 20 | *(empty)* |
| 80 | The typical color of a ripe strawberry is a bright, juicy red. |
| 95 | The classic, most familiar color of a ripe strawberry is **red**—a bright, juicy red that varies from ✂️ |

> [!question] Why is the 20-token answer empty?
> Most likely a **reasoning model**: it spends hidden "reasoning tokens" before writing the visible answer, and those count toward the limit too. With a small limit, the budget can run out before any visible text is written.

> [!tip] Spotting a cut-off answer
> In the OpenAI Chat Completions API, `finish_reason: "length"` means the answer hit the token limit. OpenAI has since renamed the setting: `max_completion_tokens` in Chat Completions, `max_output_tokens` in the Responses API.

---

## 🔗 Related

- [[Tokenizer]]
