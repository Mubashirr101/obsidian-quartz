---
title: K Nearest Neighbours (KNN)
aliases:
  - KNN
  - k-NN
tags:
  - classification
  - regression
  - supervised
---
## Definition

> [!info] DEF
> **K Nearest Neighbours (KNN)** is an [[Instance based|instance based]] algorithm that classifies a new point by looking at the **k closest training points** and taking a **majority vote** of their classes (or the **average** of their values for regression).

## Diagram

![](assets/excalidraw/ml/knn.light.svg)

## Steps

1. Choose $k$ (e.g. $k = 3$)
2. Compute the distance from the new point to **every** training point
3. Pick the $k$ closest ones
4. Classification → majority vote, Regression → average

## Calculation

#### Sample dataset

| Height (cm) | Weight (kg) | Class |
|---|---|---|
| 150 | 50 | Small |
| 155 | 55 | Small |
| 160 | 58 | Small |
| 175 | 75 | Large |
| 180 | 80 | Large |
| 170 | 68 | Large |

New point: **(165, 62)**, $k = 3$

Euclidean distance: $d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$

| Point | distance to (165, 62) | Class |
|---|---|---|
| (150, 50) | $\sqrt{225 + 144} = 19.2$ | Small |
| (155, 55) | $\sqrt{100 + 49} = 12.2$ | Small |
| (160, 58) | $\sqrt{25 + 16} = 6.4$ | Small ✔ |
| (175, 75) | $\sqrt{100 + 169} = 16.4$ | Large |
| (180, 80) | $\sqrt{225 + 324} = 23.4$ | Large |
| (170, 68) | $\sqrt{25 + 36} = 7.8$ | Large ✔ |

3 nearest: 6.4 (Small), 7.8 (Large), 12.2 (Small) → **2 Small vs 1 Large → Small**

## Choosing k

| k | effect |
|---|---|
| small (1–3) | follows every bump & noisy point → overfits |
| large | very smooth boundary → underfits, minority classes get outvoted |

> [!tip]
> - pick $k$ with cross validation, often around $\sqrt{n}$ as a start
> - use an **odd** $k$ for 2 classes to avoid ties
> - `weights="distance"` → closer neighbours get a bigger vote

> [!warning] Always scale features
> Height in cm (150–180) vs. income in ₹ (lakhs) → income would completely dominate the distance. Use `StandardScaler` / `MinMaxScaler` first. See [[02-Preprocessing-Scaling]].

## In sklearn

```python
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

model = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=3))
model.fit(X_train, y_train)
model.predict([[165, 62]])
```

See [[08-KNN-Naive-Bayes|KNN & Naive Bayes (sklearn)]].

## Related

- [[Instance based]]
- [[Classification]]
