---
title: Random Forest
tags:
  - classification
  - regression
  - supervised
  - trees
  - ensemble
---
## Definition

> [!info] DEF
> **Random Forest** is an ensemble algorithm that trains many [[Decision Tree|Decision Trees]], each on a **random sample of the rows** and a **random subset of the features**, and combines them by **majority vote** (classification) or **average** (regression).

## Diagram

![](assets/excalidraw/ml/random-forest.light.svg)

## How it works

1. **Bootstrap sampling (bagging):** for each tree, draw $n$ rows **with replacement** from the $n$ training rows. Some rows appear twice, about 37% don't appear at all.
2. **Random features:** at every split, the tree only looks at a random subset of the features (default $\sqrt{\text{n\_features}}$ for classification).
3. **Grow each tree** deep, usually without pruning.
4. **Combine:**
	- classification → majority vote ($2$ Pass vs $1$ Fail → **Pass**)
	- regression → average of the tree outputs

> [!tip] Why randomness helps
> One deep tree overfits: it has **high variance**. If every tree saw the same data they'd make the same mistakes. Random rows + random features make the trees **different**, so their mistakes are uncorrelated and **cancel out** in the vote.

## Out-of-Bag (OOB) score

The ~37% of rows a tree never saw are its **out-of-bag** rows. Predicting them with only the trees that didn't train on them gives a free validation score, no separate test split needed (`oob_score=True`).

## Feature importance

Random forests tell you which features mattered: how much each feature reduced impurity, averaged over all trees (`feature_importances_`).

## Key hyperparameters

| param | meaning | typical |
|---|---|---|
| `n_estimators` | number of trees | 100–500 (more = better but slower) |
| `max_depth` | max depth of each tree | None (grow fully) |
| `max_features` | features checked per split | `"sqrt"` |
| `min_samples_leaf` | min rows in a leaf | 1–5 |

> [!note] Pros & Cons
> **Pros:** accurate out of the box, hard to overfit by adding trees, no scaling needed, works for classification & regression.
> **Cons:** slower and bigger than one tree, harder to interpret, usually a bit less accurate than well-tuned [[Gradient Boosted Trees]].

## In sklearn

```python
from sklearn.ensemble import RandomForestClassifier

model = RandomForestClassifier(n_estimators=200, max_features="sqrt", oob_score=True, n_jobs=-1)
model.fit(X_train, y_train)
model.oob_score_
model.feature_importances_
```

See [[06-Tree-Ensemble-Models|Tree & Ensemble Models (sklearn)]].

## Related

- [[Decision Tree]]
- [[Extra Trees]] → even more random
- [[Gradient Boosted Trees]] → boosting instead of bagging
