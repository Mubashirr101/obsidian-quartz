---
title: Simple Linear Regression
tags:
  - regression
  - supervised
---
## Definition

> [!info] DEF
> **Simple linear regression** is a [[Linear Regression]] with exactly **one input feature** ($x$) and one continuous output ($y$). It fits the straight line $\hat{y} = mx + c$ that keeps the squared distance between the actual and predicted points as small as possible.

## Diagram

![](assets/excalidraw/ml/simple-linear-regression.light.svg)

## Calculation

#### Sample dataset

| Hours studied (x) | Score (y) |
| ----------------- | --------- |
| 1                 | 2         |
| 2                 | 4         |
| 3                 | 5         |
| 4                 | 4         |
| 5                 | 5         |

#### Step 1: find the means

$$ \bar{x} = \frac{1+2+3+4+5}{5} = 3 \qquad \bar{y} = \frac{2+4+5+4+5}{5} = 4 $$

#### Step 2: find the slope (m)

$$ m = \frac{\sum (x - \bar{x})(y - \bar{y})}{\sum (x - \bar{x})^2} = \frac{6}{10} = 0.6 $$

#### Step 3: find the intercept (c)

$$ c = \bar{y} - m\bar{x} = 4 - 0.6 \times 3 = 2.2 $$

#### Best fit line

$$ \hat{y} = 0.6x + 2.2 $$

So a student who studies **6 hours** is predicted to score $0.6 \times 6 + 2.2 = 5.8$

> [!tip] Why these formulas?
> These are the **Ordinary Least Squares (OLS)** formulas. They come from setting the derivative of the [[Cost Function]] (sum of squared errors) to 0 and solving for $m$ and $c$, so they directly give the line with the **lowest possible error**, without iterating like [[gradient-descent|Gradient Descent]].

## Residuals (errors)

Each red dashed line in the diagram is a **residual**: $e = y - \hat{y}$

| x | y | ŷ = 0.6x + 2.2 | error (y − ŷ) | error² |
|---|---|---|---|---|
| 1 | 2 | 2.8 | −0.8 | 0.64 |
| 2 | 4 | 3.4 | 0.6 | 0.36 |
| 3 | 5 | 4.0 | 1.0 | 1.00 |
| 4 | 4 | 4.6 | −0.6 | 0.36 |
| 5 | 5 | 5.2 | −0.2 | 0.04 |

Sum of squared errors $= 2.4$, and no other straight line can get lower than that on this data.

> [!note]
> The errors always add up to 0 for the OLS line ($-0.8 + 0.6 + 1.0 - 0.6 - 0.2 = 0$), that's why we **square** them before adding.

## In sklearn

```python
from sklearn.linear_model import LinearRegression
import numpy as np

X = np.array([[1], [2], [3], [4], [5]])   # 2D: one column = one feature
y = np.array([2, 4, 5, 4, 5])

model = LinearRegression().fit(X, y)
model.coef_        # array([0.6])  -> slope m
model.intercept_   # 2.2           -> intercept c
model.predict([[6]])  # array([5.8])
```

See [[05-Linear-Models|Linear Models (sklearn)]] for more.

## Related

- [[Linear Regression]] → the general idea
- [[Multiple Linear Regression]] → same thing with many features
- [[Cost Function]] → what "best fit" is measured with
