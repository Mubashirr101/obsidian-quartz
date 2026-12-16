---
title: Tree based Classification
tags:
  - classification
  - supervised
  - trees
---
## Definition

> [!info] DEF
> **Tree based classification** is a family of algorithms that predict by asking a series of **yes/no questions about the features** (e.g. "hours studied ≥ 5?"), arranged as a tree, until they reach a leaf that holds the predicted class.

## Diagram

![](assets/excalidraw/ml/tree-based-classification.light.svg)

## How it sees the data

Each question splits **one feature** at **one value**, so every split is a straight line parallel to an axis. Together the splits chop the feature space into **rectangular boxes**, and every box gets one class.

That's why trees can handle **non-linear** patterns that [[Linear Classification]] can't: they just keep adding boxes.

## Parts of a tree

- **Root node:** the first question, the most useful split
- **Decision (internal) node:** any question after that
- **Branch:** the answer (yes / no)
- **Leaf node:** the final answer (a class, or a value for regression)
- **Depth:** the number of questions from root to the deepest leaf

## Single tree vs ensembles

One tree on its own overfits easily, so most real use is an **ensemble** of many trees:

| Type | idea | algorithms |
|---|---|---|
| single tree | one tree | [[Decision Tree]] |
| **bagging** | many independent trees, then a vote | [[Random Forest]], [[Extra Trees]] |
| **boosting** | trees built one after another, each fixing the last one's errors | [[Gradient Boosted Trees]], [[AdaBoost]], [[XGBoost]], [[LightGBM]], [[CatBoost]] |

> [!tip] Why trees are popular
> - no feature scaling needed
> - handle numbers and categories, and mixed data
> - capture interactions between features automatically
> - gradient boosted trees are usually the **best choice for tabular data**

> [!warning]
> Trees can't extrapolate: a tree trained on prices up to 100 will never predict 150. Their predictions are always averages of the training data.

## In sklearn

See [[06-Tree-Ensemble-Models|Tree & Ensemble Models (sklearn)]].

## Related

- [[Classification]]
- [[Decision Tree]]
