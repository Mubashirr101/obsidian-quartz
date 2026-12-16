---
title: Decision Tree
tags:
  - classification
  - regression
  - supervised
  - trees
---
## Definition

> [!info] DEF
> **Decision Tree** is a supervised algorithm that learns a tree of **if/else questions** about the features. At each node it picks the question that best separates the classes (makes the groups most **pure**), and keeps splitting until the leaves are pure or a stopping rule is hit.

## Diagram

![](assets/excalidraw/ml/decision-tree.light.svg)

## How it builds the tree

1. Start with all the training rows at the root.
2. For **every feature** and **every possible threshold**, measure how pure the two resulting groups would be.
3. Pick the split with the **biggest drop in impurity** (= biggest **information gain**).
4. Repeat on each group until the groups are pure, or `max_depth` / `min_samples_leaf` is reached.

## Measuring impurity

#### Gini impurity

$$ \text{Gini} = 1 - \sum_{i=1}^{c} p_i^2 $$

where $p_i$ is the fraction of rows of class $i$ in the node.

- all one class → $1 - 1^2 = 0$ (pure)
- 50/50 → $1 - (0.5^2 + 0.5^2) = 0.5$ (most mixed for 2 classes)

#### Entropy

$$ \text{Entropy} = -\sum_{i=1}^{c} p_i \log_2 p_i $$

pure → 0, 50/50 → 1. Usually gives almost the same tree as Gini.

## Calculation

#### Sample dataset

| Studied (h) | Played (h) | Result |
|---|---|---|
| 4 | 6 | Pass |
| 1 | 5 | Fail |
| 7 | 1 | Pass |
| 0 | 8 | Fail |
| 6 | 2 | Pass |
| 2 | 7 | Fail |

**Root:** 3 Pass, 3 Fail → Gini $= 1 - (0.5^2 + 0.5^2) = 0.5$

**Try split "studied ≥ 3":**
- yes side: 4, 7, 6 → 3 Pass → Gini $= 0$
- no side: 1, 0, 2 → 3 Fail → Gini $= 0$
- weighted Gini after split $= \frac{3}{6}(0) + \frac{3}{6}(0) = 0$
- **gain** $= 0.5 - 0 = 0.5$ ← the best possible, so it's chosen

**Try split "played ≥ 5"** for comparison:
- yes side: 6, 5, 8, 7 → 1 Pass, 3 Fail → Gini $= 1 - (0.25^2 + 0.75^2) = 0.375$
- no side: 1, 2 → 2 Pass → Gini $= 0$
- weighted $= \frac{4}{6}(0.375) + \frac{2}{6}(0) = 0.25$ → gain $= 0.25$ (worse)

> [!warning] Overfitting
> Left alone, a tree keeps splitting until every leaf has one row, memorizing the noise. Control it with:
> - `max_depth`, `min_samples_split`, `min_samples_leaf`
> - pruning (`ccp_alpha`)
> - or use an ensemble like [[Random Forest]]

For **regression** trees, the leaf predicts the **average** of its rows and splits minimize **variance / MSE** instead of Gini.

## In sklearn

```python
from sklearn.tree import DecisionTreeClassifier, plot_tree

model = DecisionTreeClassifier(criterion="gini", max_depth=3)
model.fit(X_train, y_train)

model.feature_importances_
plot_tree(model, feature_names=X.columns, filled=True)
```

See [[06-Tree-Ensemble-Models|Tree & Ensemble Models (sklearn)]].

## Related

- [[Tree based Classification]]
- [[Random Forest]]
