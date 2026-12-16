---
title: Multiple Linear Regression
tags:
  - regression
  - supervised
---
## Definition

> [!info] DEF
> **Multiple linear regression** is a [[Linear Regression]] that uses **two or more input features** to predict one continuous output. Each feature gets its own weight, and the prediction is the weighted sum of all features plus a bias (intercept).

## Diagram

![](assets/excalidraw/ml/multiple-linear-regression.light.svg)

## Equation

$$ \hat{y} = b + w_1x_1 + w_2x_2 + \dots + w_nx_n $$
$$or$$
$$ h_\theta(x) = \theta_0 + \theta_1x_1 + \theta_2x_2 + \dots + \theta_nx_n $$

where,

- $x_1 \dots x_n$ = the input features (size, bedrooms, age ...)
- $w_1 \dots w_n$ (or $\theta_1 \dots \theta_n$) = weight of each feature, i.e. how much $\hat{y}$ changes when that feature goes up by 1 **while the others stay the same**
- $b$ (or $\theta_0$) = intercept / bias

#### Sample dataset

| Size (sqft) $x_1$ | Bedrooms $x_2$ | Age (yrs) $x_3$ | Price (₹ lakh) $y$ |
| ----------------- | -------------- | --------------- | ------------------ |
| 1000              | 2              | 10              | 50                 |
| 1500              | 3              | 5               | 78                 |
| 800               | 1              | 20              | 35                 |
| 1200              | 2              | 8               | 62                 |

Say the model learns:

$$ \hat{y} = 5 + 0.045x_1 + 2x_2 - 0.5x_3 $$

Then a **1100 sqft, 2 bedroom, 12 year old** house is predicted as:

$$ \hat{y} = 5 + 0.045(1100) + 2(2) - 0.5(12) = 5 + 49.5 + 4 - 6 = 52.5 \text{ lakh} $$

> [!tip] Reading the weights
> $w_3 = -0.5$ means every extra year of age **reduces** the price by 0.5 lakh, if size and bedrooms are kept the same.

## Simple vs Multiple

| | [[Simple Linear Regression]] | Multiple Linear Regression |
|---|---|---|
| features | 1 | 2 or more |
| shape it fits | a line | a plane (2 features) / hyperplane (3+) |
| equation | $\hat{y} = mx + c$ | $\hat{y} = b + \sum w_ix_i$ |

## Matrix form

With many features it's written with matrices, and solved in one shot with the **Normal Equation**:

$$ \hat{y} = X\theta \qquad \theta = (X^TX)^{-1}X^Ty $$

where $X$ has a column of 1s for the intercept.

> [!warning] Watch out for
> - **Multicollinearity**: two features that move together (e.g. size in sqft and size in sqm) make the weights unstable and hard to interpret.
> - **Feature scale**: weights depend on units. Scale features (see [[02-Preprocessing-Scaling]]) before comparing weights, or before using [[gradient-descent|Gradient Descent]].

## In sklearn

```python
from sklearn.linear_model import LinearRegression

X = df[["size", "bedrooms", "age"]]   # many columns
y = df["price"]

model = LinearRegression().fit(X, y)
dict(zip(X.columns, model.coef_))   # weight per feature
model.intercept_
```

See [[05-Linear-Models|Linear Models (sklearn)]] for Ridge / Lasso versions that handle multicollinearity.

## Related

- [[Simple Linear Regression]]
- [[Cost Function]]
- [[Regression]]
