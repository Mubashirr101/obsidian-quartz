---
title: AdaBoost
aliases:
  - Adaptive Boosting
tags:
  - classification
  - supervised
  - trees
  - ensemble
  - boosting
---
## Definition

> [!info] DEF
> **AdaBoost (Adaptive Boosting)** is a boosting algorithm that trains many weak learners (usually **decision stumps**, trees with a single split) one after another. After each round it **increases the weight of the misclassified points**, so the next stump focuses on the hard cases. The final prediction is a **weighted vote** of all stumps.

## Diagram

![](assets/excalidraw/ml/adaboost.light.svg)

## Steps

1. Give every training point the same weight: $w_i = \frac{1}{n}$
2. For each round $t = 1 \dots T$:
	1. Train a stump $h_t$ on the **weighted** data
	2. Compute its weighted error: $\varepsilon_t = \sum_{\text{wrong}} w_i$
	3. Compute its "say" (vote weight):
	$$ \alpha_t = \frac{1}{2}\ln\left(\frac{1 - \varepsilon_t}{\varepsilon_t}\right) $$
	4. Update the point weights:
	$$ w_i \leftarrow w_i \cdot e^{\alpha_t} \text{ (if wrong)} \qquad w_i \leftarrow w_i \cdot e^{-\alpha_t} \text{ (if right)} $$
	then normalize them to add up to 1
3. Final model:
$$ H(x) = \text{sign}\left( \sum_{t=1}^{T} \alpha_t h_t(x) \right) $$

## Calculation

10 points, each starts with weight $0.1$. Stump 1 gets **3 wrong**:

- $\varepsilon_1 = 3 \times 0.1 = 0.3$
- $\alpha_1 = \frac{1}{2}\ln\frac{0.7}{0.3} = 0.42$
- wrong points: $0.1 \times e^{0.42} = 0.153$, right points: $0.1 \times e^{-0.42} = 0.066$
- after normalizing → each wrong point ≈ $0.167$, each right point ≈ $0.071$

The 3 hard points now carry **half of the total weight**, so stump 2 is forced to get them right.

> [!tip] α intuition
> - $\varepsilon = 0.5$ (coin flip) → $\alpha = 0$, the stump gets no say
> - $\varepsilon$ small → $\alpha$ big, an accurate stump votes loudly

> [!warning]
> Because it keeps pushing weight onto misclassified points, AdaBoost is **sensitive to noisy labels and outliers**: it will try very hard to fit a point that's simply mislabelled.

## AdaBoost vs Gradient Boosting

| | AdaBoost | [[Gradient Boosted Trees]] |
|---|---|---|
| focuses on hard points by | reweighting the points | fitting the residuals |
| learners | stumps | small trees |
| final model | weighted vote ($\alpha$) | sum of trees × learning rate |

## In sklearn

```python
from sklearn.ensemble import AdaBoostClassifier

model = AdaBoostClassifier(n_estimators=100, learning_rate=0.5)   # stumps by default
model.fit(X_train, y_train)
```

## Related

- [[Gradient Boosted Trees]]
- [[Decision Tree]]
