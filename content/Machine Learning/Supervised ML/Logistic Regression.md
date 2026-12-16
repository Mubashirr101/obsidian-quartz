---
title: Logistic Regression
tags:
  - classification
  - supervised
---
## Definition

> [!info] DEF
> **Logistic regression** is a supervised **classification** algorithm. It computes a linear score like [[Linear Regression]] does, then passes it through the **sigmoid function** to turn it into a probability between 0 and 1, which is then turned into a class using a threshold (usually 0.5).

> [!note]
> Despite the name, it's used for **classification**, not regression. The "regression" part is the linear equation inside it.

## Diagram

![](assets/excalidraw/ml/logistic-regression.light.svg)

## Why not just use linear regression?

A straight line goes from $-\infty$ to $+\infty$, so it can predict values like $1.7$ or $-0.4$ which make no sense as a probability of passing. The **sigmoid** squashes any number into the range $(0, 1)$.

## Equation

#### Step 1: linear score

$$ z = \theta_0 + \theta_1x_1 + \dots + \theta_nx_n $$

#### Step 2: sigmoid

$$ \sigma(z) = \frac{1}{1 + e^{-z}} $$

| z | σ(z) |
|---|---|
| −5 | 0.007 |
| −1 | 0.27 |
| 0 | 0.5 |
| 1 | 0.73 |
| 5 | 0.993 |

#### Step 3: threshold

$$ \hat{y} = \begin{cases} 1 \text{ (Pass)} & \text{if } \sigma(z) \geq 0.5 \\ 0 \text{ (Fail)} & \text{if } \sigma(z) < 0.5 \end{cases} $$

#### Example

Say the model learned $\theta_0 = -7, \; \theta_1 = 1.4$ (x = hours studied):

- 3 hours → $z = -7 + 4.2 = -2.8$ → $\sigma = 0.06$ → **Fail**
- 6 hours → $z = -7 + 8.4 = 1.4$ → $\sigma = 0.80$ → **Pass**

The **decision boundary** is where $z = 0$, i.e. $x = 7 / 1.4 = 5$ hours.

## Cost Function: Log Loss

Squared error doesn't work well with the sigmoid (the cost curve becomes non-convex), so logistic regression uses **log loss / binary cross-entropy**:

$$ J(\theta) = -\frac{1}{m}\sum_{i=1}^{m}\left[ y^{(i)}\log(\hat{p}^{(i)}) + (1-y^{(i)})\log(1-\hat{p}^{(i)}) \right] $$

> [!tip] Intuition
> If the actual class is 1 and the model says $\hat{p} = 0.99$ → tiny loss. If it says $\hat{p} = 0.01$ → huge loss. Confident wrong answers are punished hard.

It's minimized using [[gradient-descent|Gradient Descent]].

## In sklearn

```python
from sklearn.linear_model import LogisticRegression

model = LogisticRegression(C=1.0)      # C = 1/regularization strength (sklearn ≥ 1.10 prefers alpha=1/C; C is deprecated)
model.fit(X_train, y_train)

model.predict_proba(X_test)[:, 1]      # probability of class 1
model.predict(X_test)                  # 0 / 1 using threshold 0.5
```

See [[05-Linear-Models|Linear Models (sklearn)]].

## Related

- [[Binary Classification]] / [[Multiclass Classification]] (softmax version)
- [[Linear Classification]]
