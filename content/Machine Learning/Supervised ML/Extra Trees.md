---
title: Extra Trees
aliases:
  - Extremely Randomized Trees
tags:
  - classification
  - regression
  - supervised
  - trees
  - ensemble
---
## Definition

> [!info] DEF
> **Extra Trees (Extremely Randomized Trees)** is an ensemble like [[Random Forest]], but it adds one more layer of randomness: instead of searching for the **best** threshold for a feature, it picks thresholds **at random** and keeps the best of those random ones. By default each tree is also trained on the **whole dataset** (no bootstrap).

## Diagram

![](assets/excalidraw/ml/extra-trees.light.svg)

## How a split is chosen

Say the node has to split on "hours studied" with values `1, 2, 3, 4.5, 5, 6, 7.5, 8, 9`:

- **Decision Tree / Random Forest:** try every midpoint (1.5, 2.5, 3.75, 4.75 ...), compute Gini for each, choose the best → $4.75$ (perfect split)
- **Extra Trees:** draw **one random threshold** between the min and max of each candidate feature (here, say, $6.4$), then keep whichever feature's random split is best → maybe $6.4$, not the perfect $4.75$

The chosen split is worse for that one tree, but:

- it's **much faster** (no sorting / searching)
- the trees are **more different** from each other → averaging them reduces variance even more

## Random Forest vs Extra Trees

| | [[Random Forest]] | Extra Trees |
|---|---|---|
| rows per tree | bootstrap sample | whole dataset (default) |
| features per split | random subset | random subset |
| threshold | best one | best of random ones |
| training speed | slower | faster |
| variance | low | lower |
| bias | low | slightly higher |

> [!tip] When to use it
> Try it when Random Forest overfits or is too slow. On noisy data it often matches or beats Random Forest, and it trains noticeably faster.

## In sklearn

```python
from sklearn.ensemble import ExtraTreesClassifier

model = ExtraTreesClassifier(n_estimators=300, max_features="sqrt", n_jobs=-1)
model.fit(X_train, y_train)
```

See [[06-Tree-Ensemble-Models|Tree & Ensemble Models (sklearn)]].

## Related

- [[Random Forest]]
- [[Decision Tree]]
