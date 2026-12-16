---
title: Gaussian Process Classifier
aliases:
  - GPC
tags:
  - classification
  - supervised
  - probability
---
## Definition

> [!info] DEF
> **Gaussian Process Classifier (GPC)** is a probabilistic classifier that places a **Gaussian Process** (a distribution over functions) on a hidden "latent" function $f(x)$, then squashes $f(x)$ through a **sigmoid** to get class probabilities. Besides the prediction, it naturally tells you **how uncertain** it is.

## Diagram

![](assets/excalidraw/ml/gaussian-process-classifier.light.svg)

## Gaussian Process in plain words

Instead of learning one fixed function, a GP keeps a whole **distribution of possible functions** that fit the data. For any $x$ it gives:

- a **mean** → the most likely value of $f(x)$ (blue line)
- a **variance** → how unsure it is (the dashed band)

Near training points the band is narrow; far from them it's wide.

The shape of the functions is decided by a **kernel**, which says how similar two points are. The common RBF kernel:

$$ k(x, x') = \sigma^2 \exp\left(-\frac{\lVert x - x' \rVert^2}{2\ell^2}\right) $$

- $\ell$ (length scale) → how quickly the function can change
- $\sigma^2$ → how far it can move from the mean

## From regression to classification

1. Put a GP prior on the latent function $f(x)$
2. Squash it: $P(y = 1 \mid x) = \sigma(f(x))$
3. The posterior is no longer Gaussian, so it's **approximated** (sklearn uses the Laplace approximation)
4. Average over the uncertainty of $f$ to get the final probability

> [!tip] Why use it
> - **calibrated probabilities** with uncertainty, useful when a wrong confident answer is costly (medical, scientific data)
> - works well on **small datasets**
> - the kernel's hyperparameters are learned automatically by maximizing the marginal likelihood

> [!warning]
> - slow: training is $O(n^3)$, so it's impractical beyond a few thousand rows
> - multiclass is done with One-vs-Rest

## In sklearn

```python
from sklearn.gaussian_process import GaussianProcessClassifier
from sklearn.gaussian_process.kernels import RBF

model = GaussianProcessClassifier(kernel=1.0 * RBF(length_scale=1.0))
model.fit(X_train, y_train)
model.predict_proba(X_test)
model.kernel_          # learned kernel hyperparameters
```

## Related

- [[Naive Bayes]]
- [[Logistic Regression]] → same sigmoid, but with a single fixed line
- [[Support Vector Machine (SVM)]] → also kernel based
