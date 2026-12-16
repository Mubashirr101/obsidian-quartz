---
title: Support Vector Machine (SVM)
aliases:
  - SVM
  - SVC
tags:
  - classification
  - supervised
---
## Definition

> [!info] DEF
> **Support Vector Machine (SVM)** is a supervised [[Margin based Classification|margin based]] algorithm that finds the **hyperplane** separating the classes with the **maximum margin**. Using **kernels**, it can also draw curved boundaries for data that can't be split by a straight line.

## Diagram

![](assets/excalidraw/ml/svm.light.svg)

## Key terms

- **Hyperplane:** the decision boundary $w \cdot x + b = 0$ (a line in 2D, a plane in 3D)
- **Margin:** the width of the empty street around the hyperplane, $\frac{2}{\lVert w \rVert}$
- **Support vectors:** the points sitting on the edges of the street. They alone decide where the hyperplane goes. Delete any other point and nothing changes.

## Linear SVM

$$ \min_{w, b} \; \frac{1}{2}\lVert w \rVert^2 + C\sum_{i} \max(0,\; 1 - y^{(i)}(w \cdot x^{(i)} + b)) $$

- first part → make the margin wide
- second part ([[Margin based Classification|hinge loss]]) → penalize points inside the street / on the wrong side
- $C$ → how much to care about those mistakes

| C | effect |
|---|---|
| small | wide margin, allows some mistakes → simpler, may underfit |
| large | narrow margin, tries to classify everything → may overfit |

## Kernel trick

Some data can't be separated by a straight line, like the 1D example in the diagram (red, green, red). Add a feature $z = x^2$ and the points lift onto a parabola, where a **straight line separates them**.

The kernel trick does this **without actually computing the new features**. It only needs the similarity between pairs of points:

| Kernel | formula | use |
|---|---|---|
| linear | $x \cdot x'$ | already separable / lots of features (text) |
| polynomial | $(x \cdot x' + c)^d$ | curved boundaries |
| RBF (Gaussian) | $e^{-\gamma \lVert x - x' \rVert^2}$ | default, very flexible |

> [!tip] RBF's gamma ($\gamma$)
> small $\gamma$ → smooth, wide boundary. Large $\gamma$ → each point gets its own little bubble → overfits.

> [!warning]
> - **Scale your features** first. SVMs use distances, so a feature in thousands would dominate one in decimals.
> - Training gets slow beyond ~100k rows (roughly $O(n^2)$ to $O(n^3)$).

SVMs also do regression (**SVR**): fit a street that contains as many points as possible.

## In sklearn

```python
from sklearn.svm import SVC
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

model = make_pipeline(StandardScaler(), SVC(kernel="rbf", C=1.0, gamma="scale"))
model.fit(X_train, y_train)
model[-1].support_vectors_    # the support vectors
```

See [[07-SVM|SVM (sklearn)]].

## Related

- [[Margin based Classification]]
- [[Linear Classification]]
