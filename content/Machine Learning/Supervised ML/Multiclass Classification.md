---
title: Multiclass Classification
tags:
  - classification
  - supervised
---
## Definition

> [!info] DEF
> **Multiclass classification** is a type of [[Classification]] where the output is **one of three or more classes** (n > 2). Each input still gets exactly one label. e.g. predicting the weather as Rain, Clear or Cloudy.

## Diagram

![](assets/excalidraw/ml/multiclass-classification.light.svg)

## How models handle more than 2 classes

#### 1. Natively

Some algorithms handle many classes directly: [[Decision Tree]], [[Random Forest]], [[K nearest neighbours (KNN)]], [[Naive Bayes]], [[Neural Networks]].

#### 2. Softmax

[[Logistic Regression]] and neural networks use **softmax** to turn one score per class into probabilities that add up to 1:

$$ P(\text{class } k) = \frac{e^{z_k}}{\sum_{j=1}^{n} e^{z_j}} $$

Example with scores $z = [2.0,\ 0.75,\ 0.05]$ for Rain, Clear, Cloudy:

| Class | $e^z$ | probability |
|---|---|---|
| Rain | 7.39 | **0.70** |
| Clear | 2.12 | 0.20 |
| Cloudy | 1.05 | 0.10 |

→ predicted class = **Rain** (highest probability)

#### 3. One-vs-Rest (OvR)

Train **n binary classifiers**, one per class ("Rain vs everything else", "Clear vs everything else" ...). At prediction time, the classifier with the highest score wins.

#### 4. One-vs-One (OvO)

Train a binary classifier for **every pair** of classes, $\frac{n(n-1)}{2}$ of them, and take a majority vote. Used by [[Support Vector Machine (SVM)|SVM]] in sklearn.

> [!note] Multiclass ≠ Multilabel
> **Multiclass:** exactly one label per input (an animal is a cat OR a dog OR a bird).
> **Multilabel:** several labels at once (a movie can be comedy AND romance).

## Evaluating it

Use a confusion matrix of size $n \times n$, and average precision / recall / F1 over the classes:

- **macro** average → every class counts equally
- **weighted** average → classes weighted by how many samples they have

## In sklearn

```python
from sklearn.linear_model import LogisticRegression
from sklearn.multiclass import OneVsRestClassifier

LogisticRegression().fit(X, y)                       # softmax (multinomial) by default
OneVsRestClassifier(LogisticRegression()).fit(X, y)  # explicit OvR
```

## Related

- [[Binary Classification]]
- [[Classification]]
