---
title: Linear Classification
tags:
  - classification
  - supervised
---
## Definition

> [!info] DEF
> **Linear classification** is a family of [[Classification]] algorithms that separate the classes with a **straight line** (2 features), a **plane** (3 features) or a **hyperplane** (more features). The prediction depends on which side of that boundary a point falls.

## Diagram

![](assets/excalidraw/ml/linear-classification.light.svg)

## The decision boundary

Every linear classifier computes a weighted score:

$$ z = w_1x_1 + w_2x_2 + \dots + w_nx_n + b = w \cdot x + b $$

and the boundary is where that score is exactly 0:

$$ w \cdot x + b = 0 $$

$$ \hat{y} = \begin{cases} \text{class 1} & z > 0 \\ \text{class 0} & z < 0 \end{cases} $$

> [!tip] Intuition
> The weights $w$ decide the **angle** of the line, the bias $b$ shifts it **up or down**. Training = finding the $w$ and $b$ that put the line in the best place.

#### Example

With $w_1 = -1,\; w_2 = 1,\; b = 0$ the boundary is $x_2 = x_1$ (a diagonal line):

- point $(2, 8)$: $z = -2 + 8 = 6 > 0$ → **class 1**
- point $(7, 3)$: $z = -7 + 3 = -4 < 0$ → **class 0**

## Algorithms in this family

They all draw a straight boundary, they just **choose the line differently**:

| Algorithm | how it picks the line |
|---|---|
| [[Logistic Regression]] | maximizes the likelihood (log loss) |
| [[Linear Discriminant Analysis]] | assumes each class is a Gaussian blob |
| [[Perceptron]] | nudges the line every time it's wrong |
| [[Ridge Classifier]] | least squares + L2 penalty |
| Linear [[Support Vector Machine (SVM)\|SVM]] | maximizes the margin |

## Pros & Cons

**Pros:** fast, few parameters, easy to interpret (each weight = feature importance & direction), work well with many features (e.g. text).

**Cons:** can't handle data that isn't **linearly separable**, like a circle of one class inside another. For that use [[Tree based Classification]], SVM with kernels, or [[Neural Networks]], or add new features ($x^2$, $x_1x_2$...).

## Related

- [[Classification]]
- [[Margin based Classification]]
