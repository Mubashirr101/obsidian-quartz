---
title: Naive Bayes
tags:
  - classification
  - supervised
  - probability
---
## Definition

> [!info] DEF
> **Naive Bayes** is a probabilistic classifier based on **Bayes' theorem**. It calculates the probability of each class given the input features, and picks the most probable class. It's "naive" because it assumes every feature is **independent** of the others given the class.

## Diagram

![](assets/excalidraw/ml/naive-bayes.light.svg)

## Bayes' Theorem

$$ P(C \mid X) = \frac{P(X \mid C) \cdot P(C)}{P(X)} $$

- $P(C \mid X)$ → **posterior**: probability of the class given the data (what we want)
- $P(X \mid C)$ → **likelihood**: how likely this data is for that class
- $P(C)$ → **prior**: how common the class is overall
- $P(X)$ → **evidence**: same for every class, so it can be ignored when comparing

#### The naive assumption

$$ P(x_1, x_2, \dots, x_n \mid C) = P(x_1 \mid C) \cdot P(x_2 \mid C) \cdots P(x_n \mid C) $$

Not true in real life ("free" and "win" often appear together), but it makes the maths trivial and still works surprisingly well.

## Calculation

#### Training data: 10 emails

| | Spam (4) | Not spam (6) |
|---|---|---|
| contains "free" | 3 | 1 |
| contains "win" | 2 | 1 |

#### New email: "free win"

**Spam:**
$$ P(\text{Spam}) \cdot P(\text{free} \mid \text{Spam}) \cdot P(\text{win} \mid \text{Spam}) = \frac{4}{10} \cdot \frac{3}{4} \cdot \frac{2}{4} = 0.150 $$

**Not spam:**
$$ \frac{6}{10} \cdot \frac{1}{6} \cdot \frac{1}{6} = 0.0167 $$

**Normalize:**
$$ P(\text{Spam} \mid \text{free, win}) = \frac{0.150}{0.150 + 0.0167} = 0.90 $$

→ **90% Spam**

> [!warning] Zero-frequency problem
> If a word never appeared in spam during training, $P(\text{word} \mid \text{Spam}) = 0$ and the whole product becomes 0. Fix: **Laplace smoothing**, add 1 to every count:
> $$ P(\text{word} \mid C) = \frac{\text{count} + 1}{\text{total} + k} $$

## Types

| Type | features | use |
|---|---|---|
| **Gaussian NB** | continuous, assumed normally distributed | measurements (height, temp) |
| **Multinomial NB** | counts | word counts in text |
| **Bernoulli NB** | yes/no | word present / absent |

> [!tip] When to use it
> Text classification (spam, sentiment, topic), very small datasets, or as a quick baseline. It trains in one pass, so it's extremely fast, even on millions of documents.

## In sklearn

```python
from sklearn.naive_bayes import MultinomialNB
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.pipeline import make_pipeline

model = make_pipeline(CountVectorizer(), MultinomialNB(alpha=1.0))   # alpha = Laplace smoothing
model.fit(emails, labels)
model.predict_proba(["free win"])
```

See [[08-KNN-Naive-Bayes|KNN & Naive Bayes (sklearn)]] and [[14-Text-Feature-Extraction]].

## Related

- [[Classification]]
- [[Gaussian Process Classifier]] → another probabilistic classifier
