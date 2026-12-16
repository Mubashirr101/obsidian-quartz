---
title: Ridge Classifier
tags:
  - classification
  - supervised
  - regularization
---
## Definition

> [!info] DEF
> **Ridge Classifier** is a [[Linear Classification]] algorithm that converts the class labels to $-1$ and $+1$, fits a **Ridge regression** (least squares with an L2 penalty) on them, and predicts the class from the **sign** of the output.

## Diagram

![](assets/excalidraw/ml/ridge-classifier.light.svg)

## Steps

#### Step 1: labels → numbers

| Hours | Result | y |
|---|---|---|
| 8 | Pass | +1 |
| 2 | Fail | −1 |
| 6 | Pass | +1 |
| 3 | Fail | −1 |

#### Step 2: fit ridge regression

Minimize the squared error **plus** a penalty on large weights:

$$ J(w) = \sum_{i=1}^{m}(y^{(i)} - \hat{y}^{(i)})^2 + \alpha \sum_{j=1}^{n} w_j^2 $$

- $\alpha = 0$ → plain least squares
- larger $\alpha$ → weights shrink towards 0 → simpler model, less overfitting

#### Step 3: take the sign

$$ \hat{y} = \text{sign}(w \cdot x + b) $$

positive score → **Pass**, negative score → **Fail**

> [!tip] Why use it?
> It's basically linear regression used as a classifier, so it's **very fast** (has a closed-form solution, no iterations) and works well when there are **lots of features**, like word counts in text classification.

> [!warning]
> It doesn't give real probabilities (no `predict_proba`), only scores. If you need probabilities use [[Logistic Regression]].

For more than 2 classes it trains one ridge model per class (One-vs-Rest) and picks the class with the highest score.

## In sklearn

```python
from sklearn.linear_model import RidgeClassifier

model = RidgeClassifier(alpha=1.0)
model.fit(X_train, y_train)
model.decision_function(X_test)   # the raw scores
model.predict(X_test)
```

See [[05-Linear-Models|Linear Models (sklearn)]] for Ridge / Lasso regression.

## Related

- [[Linear Classification]]
- [[Logistic Regression]]
