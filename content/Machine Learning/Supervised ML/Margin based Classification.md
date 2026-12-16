---
title: Margin based Classification
tags:
  - classification
  - supervised
---
## Definition

> [!info] DEF
> **Margin based classification** is a family of classifiers that don't just separate the classes, they separate them with the **widest possible gap (margin)** between the boundary and the nearest points of each class.

## Diagram

![](assets/excalidraw/ml/margin-based-classification.light.svg)

## Why the margin matters

Both lines in the diagram separate the training data perfectly. But:

- **Line A** almost touches the green points. A new green point that's just slightly different from the training ones lands on the wrong side.
- **Line B** sits right in the middle of the widest "street". New points have room to vary and still get classified correctly.

> [!tip] Rule of thumb
> Bigger margin → more room for error on new data → **better generalization**.

## The margin

For a boundary $w \cdot x + b = 0$, the two edges of the street are $w \cdot x + b = +1$ and $w \cdot x + b = -1$, and the width of the street is:

$$ \text{margin} = \frac{2}{\lVert w \rVert} $$

So maximizing the margin = **minimizing** $\lVert w \rVert$ while still classifying the points correctly:

$$ \min \frac{1}{2}\lVert w \rVert^2 \quad \text{such that} \quad y^{(i)}(w \cdot x^{(i)} + b) \geq 1 $$

## Hard vs Soft margin

| | Hard margin | Soft margin |
|---|---|---|
| allows points inside the street? | no | yes, with a penalty |
| works on noisy / overlapping data? | no | yes |
| controlled by | — | $C$ (small C = wider street, more mistakes allowed) |

## Hinge loss

Soft-margin classifiers use **hinge loss**:

$$ L = \max(0,\; 1 - y \cdot (w \cdot x + b)) $$

- point correctly outside the street → loss 0
- point inside the street or on the wrong side → loss grows linearly

## Algorithms

- [[Support Vector Machine (SVM)]] → the main one
- `SGDClassifier(loss="hinge")` → a linear SVM trained with gradient descent, for very large datasets

## Related

- [[Linear Classification]]
- [[Classification]]
