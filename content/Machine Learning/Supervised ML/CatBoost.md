---
title: CatBoost
aliases:
  - Categorical Boosting
tags:
  - classification
  - regression
  - supervised
  - trees
  - boosting
---
## Definition

> [!info] DEF
> **CatBoost** (by Yandex) is a [[Gradient Boosted Trees]] library built to handle **categorical features** directly. It encodes categories with **ordered target statistics** (no target leakage), uses **ordered boosting** to reduce overfitting, and builds **symmetric (oblivious) trees**, which are fast to predict and hard to overfit.

## Diagram

![](assets/excalidraw/ml/catboost.light.svg)

## 1. Ordered target encoding

A category like `City` has to become a number. A common trick is target encoding: replace each city with the **average target** for that city. But if a row's own target is included in its encoding, the model "sees the answer" → **target leakage** → overfitting.

CatBoost shuffles the rows and encodes each row using **only the rows before it**:

$$ \text{encoded}_i = \frac{\sum_{j < i,\; \text{same cat}} y_j \;+\; a \cdot \text{prior}}{\text{count}_{j < i,\; \text{same cat}} \;+\; a} $$

With prior $= 0.5$ and $a = 1$:

| # | City | Target | Encoded |
|---|---|---|---|
| 1 | Mumbai | 1 | $(0 + 0.5) / (0 + 1) = 0.50$ |
| 2 | Delhi | 0 | $(0 + 0.5) / (0 + 1) = 0.50$ |
| 3 | Mumbai | 0 | $(1 + 0.5) / (1 + 1) = 0.75$ |
| 4 | Mumbai | 1 | $(1 + 0.5) / (2 + 1) = 0.50$ |
| 5 | Delhi | 1 | $(0 + 0.5) / (1 + 1) = 0.25$ |

Row 3 only knows about row 1 (one Mumbai with target 1), never about its own target.

## 2. Ordered boosting

The same idea is applied to the residuals: the residual for a row is computed with a model that **didn't train on that row**, which removes a subtle bias in normal gradient boosting.

## 3. Symmetric (oblivious) trees

Every node at the same depth asks the **same question**. A depth-$d$ tree is just $d$ questions → $2^d$ leaves, so prediction is a quick lookup. These trees are less flexible, which acts as **regularization**.

## Why use CatBoost

- lots of **categorical columns** (city, product id, user type ...) → just pass them in
- great results with **default parameters**
- built-in handling of missing values, text features, GPU training

## Code

```python
from catboost import CatBoostClassifier

model = CatBoostClassifier(iterations=1000, learning_rate=0.05, depth=6, verbose=0)
model.fit(
    X_train, y_train,
    cat_features=["city", "product_type"],   # no manual encoding needed
    eval_set=(X_val, y_val), early_stopping_rounds=50,
)
```

## Related

- [[Gradient Boosted Trees]]
- [[XGBoost]] / [[LightGBM]]
