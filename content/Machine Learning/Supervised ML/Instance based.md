---
title: Instance based Learning
aliases:
  - Instance based
  - Lazy learning
  - Memory based learning
tags:
  - classification
  - supervised
---
## Definition

> [!info] DEF
> **Instance based learning** (lazy learning) is a type of ML where the model **doesn't learn a formula during training**. It simply **stores the training examples**, and when a new input arrives it compares it with the stored examples (using a similarity or distance measure) to make the prediction.

## Diagram

![](assets/excalidraw/ml/instance-based.light.svg)

## Eager vs Lazy learners

| | Model based (eager) | Instance based (lazy) |
|---|---|---|
| training | learns parameters ($\theta$) | just stores the data |
| after training | data can be thrown away | data **is** the model |
| training speed | slow | instant |
| prediction speed | fast (plug into a formula) | slow (compare with every stored point) |
| memory | small | the whole dataset |
| examples | [[Linear Regression]], [[Logistic Regression]], [[Neural Networks]] | [[K nearest neighbours (KNN)]], kernel methods, case-based reasoning |

## How it predicts

1. A new point $x$ arrives
2. Measure how similar it is to every stored point, usually with a distance:
	- **Euclidean:** $d = \sqrt{\sum (x_i - x'_i)^2}$
	- **Manhattan:** $d = \sum |x_i - x'_i|$
3. Use the closest / most similar examples to decide the output (vote for classes, average for numbers)

> [!tip] Strengths
> - adapts instantly: add new data and it's used straight away, no retraining
> - can model very complex, irregular boundaries
> - simple to understand

> [!warning] Weaknesses
> - slow predictions on large datasets (use KD-trees / approximate nearest neighbour search)
> - needs **feature scaling**, since distances are dominated by large-scale features
> - suffers from the **curse of dimensionality**: with many features, all points start to look equally far apart

## Related

- [[K nearest neighbours (KNN)]]
- [[Classification]]
