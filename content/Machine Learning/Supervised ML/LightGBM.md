---
title: LightGBM
aliases:
  - Light Gradient Boosting Machine
tags:
  - classification
  - regression
  - supervised
  - trees
  - boosting
---
## Definition

> [!info] DEF
> **LightGBM** (by Microsoft) is a fast, memory-efficient implementation of [[Gradient Boosted Trees]]. Its two main ideas are **leaf-wise tree growth** (always split the leaf that reduces the loss the most) and **histogram binning** of feature values, which make it much faster than classic gradient boosting on large datasets.

## Diagram

![](assets/excalidraw/ml/lightgbm.light.svg)

## 1. Leaf-wise growth

- **Level-wise** (classic, XGBoost default): grow every node of the current level, then move to the next. Balanced trees, but wastes splits on leaves that barely help.
- **Leaf-wise** (LightGBM): look at **all current leaves**, split only the one with the **biggest loss reduction**. Same number of leaves → lower loss.

> [!warning]
> Leaf-wise trees can get very deep and **overfit small datasets**. Control them with `num_leaves` (main knob), `max_depth` and `min_child_samples`. Keep `num_leaves < 2^max_depth`.

## 2. Histogram binning

Instead of trying every unique value as a split point, LightGBM groups each feature into **bins** (default 255) once, at the start:

`1.2, 1.9, 2.4 | 3.1, 3.3, 4.8 | 5.2, 5.9 | 7.4 | 8.8` → bins 1 … 5

Split search only checks bin edges → far fewer candidates, less memory.

## 3. Other tricks

- **GOSS** (Gradient-based One-Side Sampling): keep all rows with large gradients (badly predicted), randomly sample the well-predicted ones.
- **EFB** (Exclusive Feature Bundling): bundle sparse features that are never non-zero together into one feature.
- **Native categorical support**: pass category columns directly, no one-hot needed.

## Key hyperparameters

| param | meaning | typical |
|---|---|---|
| `num_leaves` | max leaves per tree (main complexity knob) | 15–255 (default 31) |
| `learning_rate` | shrink each tree | 0.01–0.1 |
| `n_estimators` | number of trees | use early stopping |
| `min_child_samples` | min rows in a leaf | 20+ |
| `feature_fraction` / `bagging_fraction` | random features / rows | 0.7–0.9 |

## Code

```python
from lightgbm import LGBMClassifier, early_stopping

model = LGBMClassifier(n_estimators=2000, learning_rate=0.05, num_leaves=31)
model.fit(X_train, y_train, eval_set=[(X_val, y_val)], callbacks=[early_stopping(50)])
```

> [!tip]
> sklearn's `HistGradientBoostingClassifier` is built on the same histogram idea, if you'd rather not install another library.

## Related

- [[Gradient Boosted Trees]]
- [[XGBoost]] / [[CatBoost]]
