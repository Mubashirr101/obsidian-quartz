---
title: Normalization & Distribution
tags: [mathematics, statistics, feature-scaling]
---

> [!Definition]
> **Normalization** (min-max) and **standardization** (z-score) are two ways to **rescale** a feature, so that features measured in different units become comparable. Neither one changes the **shape** of the data's distribution.

## 🖼️ Diagram

![](assets/excalidraw/math/normalization-distribution.light.svg)

## ⚖️ The two scalings

| | Min-max normalization | Standardization (z-score) |
|---|---|---|
| Formula | $x' = \dfrac{x - x_{min}}{x_{max} - x_{min}}$ | $z = \dfrac{x - \mu}{\sigma}$ |
| Result | values between $0$ and $1$ | mean $0$, standard deviation $1$ |
| Outliers | very sensitive: one extreme value squeezes all the others together | also affected, since the mean and SD shift with outliers |
| scikit-learn | `MinMaxScaler` | `StandardScaler` |

> [!warning] scikit-learn's `Normalizer` is something else
> It rescales each **row** (sample) to length 1, not each column. For min-max scaling use `MinMaxScaler`. For data with outliers, `RobustScaler` (median and IQR) is the safer choice.

## ❓ Does scaling make data normally distributed?

**No.** Both are **linear** transformations: they only **shift** (subtract a number) and **stretch** (divide by a number). That moves and resizes the histogram, but the shape stays exactly the same:

- a right-skewed feature is still right-skewed, with the same skewness (1.21 in the diagram)
- a feature with two peaks still has two peaks
- standardized data has mean 0 and SD 1, but that does **not** make it a normal distribution

> [!tip] If you actually need a more normal shape
> Use a **non-linear** transform: a log transform (`np.log1p` for counts that include 0), Box-Cox (positive values only) or Yeo-Johnson (both in scikit-learn's `PowerTransformer`), or `QuantileTransformer(output_distribution="normal")`.

## 🎯 When to use which

- **Min-max**: when you need a fixed range, such as pixel values or neural network inputs, and the data has no big outliers
- **Standardization**: for models that use distances or are sensitive to feature scale, such as KNN, SVM, PCA, and regularized linear or logistic regression
- **Neither**: tree-based models (decision trees, random forests, gradient boosting) split on thresholds, so scaling makes no difference

## 📚 Further reading

- 🔗 Easy explanation: [Do standardization and normalization transform the data into a normal distribution?](https://python.plainenglish.io/do-standardization-and-normalization-transform-the-data-into-normal-distribution-cb5857ab9c63)
- [[02-Preprocessing-Scaling|Feature scaling in scikit-learn]]
- [[Mathematics/Statistics/Statistics|Statistics]]
