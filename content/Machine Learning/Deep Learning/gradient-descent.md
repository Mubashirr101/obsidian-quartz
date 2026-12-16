---
title: Gradient Descent
description: An optimization algorithm for minimizing loss functions.
tags:
  - ml
  - optimization
  - supervised
aliases:
  - GD
---
## Definition

> [!info] DEF
> **Gradient Descent** is an optimization algorithm that finds the parameters ($\theta$) which minimize a [[Cost Function]]. It starts from random values and repeatedly takes small steps in the direction where the cost **decreases fastest**, the opposite of the gradient (slope), until it reaches the minimum.

## Diagram

![](assets/excalidraw/ml/gradient-descent.light.svg)

## Intuition

Imagine standing on a hill in thick fog and wanting to reach the bottom. You can't see the valley, but you can feel the slope under your feet. So you take a step downhill, feel again, take another step... That's gradient descent.

## Update rule

$$ \theta := \theta - \alpha \cdot \frac{\partial J(\theta)}{\partial \theta} $$

- $\frac{\partial J}{\partial \theta}$ → slope of the cost at the current $\theta$ (see [[Differential Calculus]])
- $\alpha$ → **learning rate**, the size of each step
- slope negative → $\theta$ increases (move right). Slope positive → $\theta$ decreases (move left). At the minimum the slope is 0 → it stops moving.

For linear regression, $J(\theta_0, \theta_1) = \frac{1}{2m}\sum (h_\theta(x^{(i)}) - y^{(i)})^2$, and both parameters are updated **at the same time**:

$$ \theta_0 := \theta_0 - \alpha \frac{1}{m}\sum_{i=1}^{m}(h_\theta(x^{(i)}) - y^{(i)}) $$
$$ \theta_1 := \theta_1 - \alpha \frac{1}{m}\sum_{i=1}^{m}(h_\theta(x^{(i)}) - y^{(i)}) \cdot x^{(i)} $$

## Calculation

Minimize $J(\theta) = \theta^2$ (minimum at $\theta = 0$). Derivative: $\frac{dJ}{d\theta} = 2\theta$. Start at $\theta = 4$, $\alpha = 0.25$:

| step | θ | slope 2θ | new θ = θ − 0.25 × slope |
|---|---|---|---|
| 1 | 4 | 8 | 2 |
| 2 | 2 | 4 | 1 |
| 3 | 1 | 2 | 0.5 |
| 4 | 0.5 | 1 | 0.25 |

It halves every step and walks into 0. Steps get smaller on their own because the slope gets flatter near the bottom.

## Learning rate

| α | what happens |
|---|---|
| too small | tiny steps → takes forever |
| just right | smooth, fast convergence |
| too big | overshoots the minimum, bounces around or **diverges** (cost goes up) |

> [!tip]
> Try values like 0.001, 0.01, 0.1 and plot the cost against iterations. It should go down smoothly. If it goes up, α is too big.

## Types

| Type | data used per step | notes |
|---|---|---|
| **Batch GD** | all $m$ rows | stable but slow on big data |
| **Stochastic GD (SGD)** | 1 random row | fast, noisy path, can escape shallow dips |
| **Mini-batch GD** | a batch (32–256 rows) | the usual choice, used in deep learning |

Popular upgrades: **Momentum** (keeps rolling in a consistent direction), **RMSProp**, **Adam** (adaptive step size per parameter, the default in deep learning).

> [!warning]
> - **Scale your features**, otherwise the cost surface is a long narrow valley and GD zig-zags slowly
> - on non-convex surfaces (neural networks) it can get stuck in **local minima** or saddle points. Linear and logistic regression are convex, so there's only one minimum.

## Related

- [[Cost Function]]
- [[Linear Regression]]
- [[Neural Networks]] → trained with gradient descent + backpropagation
