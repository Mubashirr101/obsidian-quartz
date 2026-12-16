---
title: Principal Component Analysis (PCA)
aliases:
  - PCA
  - Principal Component Analysis
tags:
  - unsupervised
  - dimensionality-reduction
---
## Definition

> [!info] DEF
> **Principal Component Analysis (PCA)** is an unsupervised [[Dimensionality Reduction]] technique that finds new axes, called **principal components**, along which the data varies the most. Keeping only the first few components shrinks the number of features while keeping most of the information (variance).

## Diagram

![](assets/excalidraw/ml/pca.light.svg)

## Intuition

Height and weight are strongly related: tall people are usually heavier. So the points lie roughly along a diagonal line.

- **PC1** = the direction of that line, where the data is **most spread out**
- **PC2** = perpendicular to PC1, where there's only a little spread left

If PC1 explains 92% of the variance, we can describe each person with **one number** (their position along PC1) instead of two, and lose only 8% of the information.

## Steps

1. **Standardize** every feature (mean 0, std 1), otherwise big-unit features dominate
2. Compute the **covariance matrix** of the features
3. Find its **eigenvectors** (directions = principal components) and **eigenvalues** (how much variance each one holds)
4. Sort the components by eigenvalue, keep the top $k$
5. **Project** the data onto them: $Z = X W_k$

## Explained variance

$$ \text{explained variance ratio of PC}_i = \frac{\lambda_i}{\sum_j \lambda_j} $$

where $\lambda_i$ is the eigenvalue of component $i$.

> [!tip] How many components to keep?
> Keep enough to explain ~90–95% of the variance, or look for the "elbow" in a scree plot (variance vs component number).

## Calculation

#### Sample dataset (already centered)

| $x_1$ | $x_2$ |
|---|---|
| −2 | −2 |
| −1 | −1 |
| 0 | 0 |
| 1 | 1 |
| 2 | 2 |

All points lie on the line $x_2 = x_1$, so:

- PC1 direction $= \left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$ → explains **100%** of the variance
- PC2 $= \left(-\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$ → explains 0%

Projecting $(2, 2)$ onto PC1: $2 \cdot \frac{1}{\sqrt{2}} + 2 \cdot \frac{1}{\sqrt{2}} = 2.83$. Two features become one, nothing lost.

> [!warning]
> - PCA ignores labels, it maximizes **spread**, not class separation (that's [[Linear Discriminant Analysis|LDA]])
> - the new components are mixes of the original features, so they're harder to interpret
> - only captures **linear** relationships (for curved structure try Kernel PCA, t-SNE, UMAP)

## Uses

- speed up training on data with many features
- remove noise / correlated features
- visualize high-dimensional data in 2D or 3D

## In sklearn

```python
from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler

X_scaled = StandardScaler().fit_transform(X)
pca = PCA(n_components=0.95)          # keep 95% of the variance
X_reduced = pca.fit_transform(X_scaled)

pca.n_components_
pca.explained_variance_ratio_
```

See [[10-Dimensionality-Reduction|Dimensionality Reduction (sklearn)]].

## Related

- [[Dimensionality Reduction]]
- [[Linear Discriminant Analysis]]
