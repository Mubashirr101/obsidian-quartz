---
title: Linear Discriminant Analysis (LDA)
aliases:
  - LDA
tags:
  - dimensionality-reduction
  - classification
  - supervised
---
## Definition

> [!info] DEF
> **Linear Discriminant Analysis (LDA)** is a technique that finds the direction(s) which **best separate the classes**: it projects the data so that the class means are as **far apart** as possible while each class stays as **tight** as possible. It's used both for [[Dimensionality Reduction]] and as a [[Linear Classification|linear classifier]].

> [!note]
> Unlike [[Principle Component Analysis|PCA]], LDA **uses the labels**, so strictly speaking it's supervised. It's listed here next to PCA because both reduce dimensions.

## Diagram

![](assets/excalidraw/ml/lda.light.svg)

## Intuition

Look at the diagram: the two classes differ in $x_1$ but overlap completely in $x_2$.

- Squash the data onto $x_2$ → green and red land on top of each other, useless
- Squash onto $x_1$ (the LDA direction) → two clean groups

LDA finds that best direction automatically, even when it's a diagonal mix of the features.

## The objective (Fisher's criterion)

For two classes, find the direction $w$ that maximizes:

$$ J(w) = \frac{(\mu_1 - \mu_2)^2}{s_1^2 + s_2^2} $$

- numerator → distance between the projected class means (**between-class** spread), make it big
- denominator → spread inside each class (**within-class** spread), make it small

In matrix form, maximize $\frac{w^T S_B w}{w^T S_W w}$, solved by the eigenvectors of $S_W^{-1} S_B$.

## Steps

1. Compute the mean of each class and the overall mean
2. Compute the **within-class scatter** $S_W$ and **between-class scatter** $S_B$
3. Take the eigenvectors of $S_W^{-1}S_B$ with the largest eigenvalues
4. Project the data onto them

> [!warning] Limit on components
> LDA can produce at most **(number of classes − 1)** components. 2 classes → only 1 dimension, 3 classes → 2.

## PCA vs LDA

| | [[Principle Component Analysis\|PCA]] | LDA |
|---|---|---|
| uses labels | no (unsupervised) | yes (supervised) |
| maximizes | total variance | class separation |
| max components | number of features | classes − 1 |
| also a classifier | no | yes |

## Assumptions

- each class is roughly **normally distributed**
- all classes have the **same covariance** (same shape / spread)

If the classes have different shapes, **QDA** (Quadratic Discriminant Analysis) is the curved-boundary version.

## In sklearn

```python
from sklearn.discriminant_analysis import LinearDiscriminantAnalysis

lda = LinearDiscriminantAnalysis(n_components=1)
X_reduced = lda.fit_transform(X, y)     # needs y!

lda.predict(X_test)                     # also works as a classifier
```

See [[10-Dimensionality-Reduction|Dimensionality Reduction (sklearn)]].

## Related

- [[Dimensionality Reduction]]
- [[Principle Component Analysis]]
- [[Linear Classification]]
