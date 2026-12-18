---
title: Differential Calculus
tags:
  - mathematics
  - calculus
---
> [!Definition]
> **Differential calculus** is the branch of [[Mathematics/Calculus/Calculus|Calculus]] that studies **rates of change**: how fast a quantity changes when its input changes. Its main tool is the **derivative**, which gives the slope of a curve at any single point.

## Diagram

![](assets/excalidraw/math/differential-calculus.light.svg)

## The derivative

The slope of a straight line is easy: $\frac{\text{rise}}{\text{run}} = \frac{\Delta y}{\Delta x}$. A curve has a different slope at every point, so:

1. take two points on the curve, $x$ and $x + h$, and draw the **secant** line through them
2. its slope is $\frac{f(x + h) - f(x)}{h}$
3. slide the second point closer ($h \to 0$) and the secant turns into the **tangent**

$$ f'(x) = \frac{dy}{dx} = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h} $$

## Example: $f(x) = x^2$

$$ \frac{(x + h)^2 - x^2}{h} = \frac{x^2 + 2xh + h^2 - x^2}{h} = \frac{2xh + h^2}{h} = 2x + h $$

As $h \to 0$:

$$ f'(x) = 2x $$

So at $x = 1.5$ the slope is $3$, at $x = 0$ it's $0$ (the bottom of the curve).

## Common rules

| $f(x)$ | $f'(x)$ |
|---|---|
| $c$ (constant) | $0$ |
| $x^n$ | $n x^{n-1}$ |
| $e^x$ | $e^x$ |
| $\ln x$ | $\frac{1}{x}$ |
| $\sin x$ | $\cos x$ |
| $\cos x$ | $-\sin x$ |

#### Combining functions

- **Sum:** $(f + g)' = f' + g'$
- **Product:** $(fg)' = f'g + fg'$
- **Quotient:** $\left(\frac{f}{g}\right)' = \frac{f'g - fg'}{g^2}$
- **Chain rule:** $\frac{d}{dx}f(g(x)) = f'(g(x)) \cdot g'(x)$

> [!example] Chain rule
> $\frac{d}{dx}(3x + 1)^2 = 2(3x + 1) \cdot 3 = 6(3x + 1)$

## Partial derivatives

When a function has several inputs, like $J(\theta_0, \theta_1)$, a **partial derivative** $\frac{\partial J}{\partial \theta_1}$ is the slope in the $\theta_1$ direction while $\theta_0$ is held fixed. All the partial derivatives together form the **gradient** $\nabla J$.

## Why it matters in ML

- [[gradient-descent|Gradient Descent]] uses derivatives of the [[Cost Function]] to know which way to move the weights
- **Backpropagation** in [[Neural Networks]] is the chain rule applied layer by layer
- finding minimums / maximums: set $f'(x) = 0$ (that's how the OLS formulas in [[Simple Linear Regression]] are derived)

## Related

- [[Mathematics/Calculus/Calculus|Calculus]]
- [[Integral Calculus]] → the reverse operation
