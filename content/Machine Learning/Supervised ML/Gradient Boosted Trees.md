---
title: Gradient Boosted Trees
aliases:
  - Gradient Boosting
  - GBM
  - GBDT
tags:
  - classification
  - regression
  - supervised
  - trees
  - ensemble
  - boosting
---
## Definition

> [!info] DEF
> **Gradient Boosted Trees** is an ensemble that builds small [[Decision Tree|decision trees]] **one after another**. Each new tree is trained to predict the **errors (residuals)** of all the trees before it, and its output is added to the running prediction, scaled by a small **learning rate**.

## Diagram

![](assets/excalidraw/ml/gradient-boosted-trees.light.svg)

## Bagging vs Boosting

| | Bagging ([[Random Forest]]) | Boosting (this) |
|---|---|---|
| trees built | in parallel, independently | in sequence, each depends on the last |
| each tree | deep | shallow (depth 3–8) |
| fixes | variance (overfitting) | bias (underfitting) |

## Calculation

Predict a house price where the **actual = 80**, learning rate $\eta = 0.5$:

| Round | prediction $F$ | residual (actual − F) |
|---|---|---|
| start: mean of targets | $F_0 = 60$ | $20$ |
| tree 1 predicts 20 | $F_1 = 60 + 0.5 \times 20 = 70$ | $10$ |
| tree 2 predicts 10 | $F_2 = 70 + 0.5 \times 10 = 75$ | $5$ |
| tree 3 predicts 5 | $F_3 = 75 + 0.5 \times 5 = 77.5$ | $2.5$ |

The error halves every round and the prediction walks towards 80.

#### Final model

$$ F(x) = F_0 + \eta \cdot T_1(x) + \eta \cdot T_2(x) + \dots + \eta \cdot T_M(x) $$

## Why "gradient"?

The residual $y - F$ is exactly the **negative gradient** of the squared error loss $\frac{1}{2}(y - F)^2$. So each tree takes one step of [[gradient-descent|Gradient Descent]], not on the weights, but on the **predictions** themselves. Swap the loss (log loss for classification, absolute error, ...) and the trees just learn a different gradient.

> [!tip] Learning rate vs number of trees
> Small $\eta$ (0.01–0.1) + more trees = usually more accurate, but slower. They trade off against each other, so tune them together, and use **early stopping** on a validation set.

> [!warning]
> Boosting keeps chasing errors, so with too many trees / too deep trees it overfits noise. Control with `learning_rate`, `max_depth`, `n_estimators`, `subsample`.

## Popular implementations

- [[XGBoost]] → regularization + speed
- [[LightGBM]] → leaf-wise growth, histograms, very fast
- [[CatBoost]] → best with categorical features
- sklearn `HistGradientBoostingClassifier` → LightGBM-style, built into sklearn

## In sklearn

```python
from sklearn.ensemble import GradientBoostingClassifier, HistGradientBoostingClassifier

GradientBoostingClassifier(n_estimators=200, learning_rate=0.1, max_depth=3)
HistGradientBoostingClassifier(learning_rate=0.1, early_stopping=True)   # much faster on big data
```

See [[06-Tree-Ensemble-Models|Tree & Ensemble Models (sklearn)]].

## Related

- [[AdaBoost]] → the original boosting algorithm
- [[Tree based Classification]]
