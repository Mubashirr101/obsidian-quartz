---
title: XGBoost
aliases:
  - eXtreme Gradient Boosting
tags:
  - classification
  - regression
  - supervised
  - trees
  - boosting
---
## Definition

> [!info] DEF
> **XGBoost (eXtreme Gradient Boosting)** is an optimized implementation of [[Gradient Boosted Trees]]. It adds **regularization** to the trees, uses **second-order gradients** for better steps, handles **missing values** on its own, and is engineered to be very fast (parallel, cache-aware, GPU).

## Diagram

![](assets/excalidraw/ml/xgboost.light.svg)

## What it adds on top of gradient boosting

#### 1. Regularized objective

$$ \text{Obj} = \sum_{i} L(y_i, \hat{y}_i) + \sum_{k} \Omega(f_k) \qquad \Omega(f) = \gamma T + \frac{1}{2}\lambda \sum_{j=1}^{T} w_j^2 $$

- $T$ = number of leaves, $w_j$ = leaf values (weights)
- $\gamma$ → cost of adding a leaf → fewer, more useful splits
- $\lambda$ (L2) / $\alpha$ (L1) → keep leaf values small → less overfitting

#### 2. Second-order gradients

Plain gradient boosting only uses the gradient $g$ (slope of the loss). XGBoost also uses the **hessian** $h$ (curvature), like Newton's method. The best value of a leaf then has a closed form:

$$ w_j^* = -\frac{\sum g_i}{\sum h_i + \lambda} $$

#### 3. Split gain with pruning

$$ \text{Gain} = \frac{1}{2}\left[ \frac{G_L^2}{H_L + \lambda} + \frac{G_R^2}{H_R + \lambda} - \frac{(G_L + G_R)^2}{H_L + H_R + \lambda} \right] - \gamma $$

A split is kept only if Gain > 0, i.e. it improves the loss by more than $\gamma$.

#### 4. Sparsity-aware (missing values)

At every split it tries sending the missing (NaN) rows **left** and **right**, and remembers whichever is better as the **default direction**. No imputation needed.

#### 5. Speed

Column blocks for parallel split finding, cache-aware access, out-of-core training, and `tree_method="hist"` / GPU support.

## Key hyperparameters

| param | meaning | typical |
|---|---|---|
| `n_estimators` | number of trees | 100–2000 (use early stopping) |
| `learning_rate` (eta) | shrinks each tree | 0.01–0.3 |
| `max_depth` | depth of each tree | 3–10 |
| `subsample` / `colsample_bytree` | random rows / features per tree | 0.6–1.0 |
| `reg_lambda`, `reg_alpha`, `gamma` | regularization | tune if overfitting |

> [!tip]
> XGBoost (and its cousins [[LightGBM]] and [[CatBoost]]) is usually the **strongest model for tabular data**, and won a huge share of Kaggle competitions.

## Code

```python
from xgboost import XGBClassifier

model = XGBClassifier(
    n_estimators=1000, learning_rate=0.05, max_depth=5,
    subsample=0.8, colsample_bytree=0.8, reg_lambda=1.0,
    early_stopping_rounds=50, eval_metric="logloss",
)
model.fit(X_train, y_train, eval_set=[(X_val, y_val)], verbose=False)
model.predict_proba(X_test)[:, 1]
```

## Related

- [[Gradient Boosted Trees]]
- [[LightGBM]] / [[CatBoost]]
