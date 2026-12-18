---
title: Integral Calculus
tags:
  - mathematics
  - calculus
---
> [!Definition]
> **Integral calculus** is the branch of [[Mathematics/Calculus/Calculus|Calculus]] that deals with **accumulation**: adding up infinitely many tiny pieces. Its main tool is the **integral**, which gives the **area under a curve** and is the reverse of the derivative.

## Diagram

![](assets/excalidraw/math/integral-calculus.light.svg)

## Area under a curve

1. Split the area between $a$ and $b$ into $n$ thin rectangles of width $\Delta x$
2. Each rectangle's area $= f(x_i) \cdot \Delta x$
3. Add them up (**Riemann sum**): $\sum_{i=1}^{n} f(x_i)\,\Delta x$
4. Make the rectangles thinner and thinner ($n \to \infty$) and the sum becomes exact:

$$ \int_a^b f(x)\,dx = \lim_{n \to \infty} \sum_{i=1}^{n} f(x_i)\,\Delta x $$

## Fundamental Theorem of Calculus

Integration undoes differentiation. If $F'(x) = f(x)$ ($F$ is the **antiderivative** of $f$), then:

$$ \int_a^b f(x)\,dx = F(b) - F(a) $$

## Example

$$ \int_1^4 \left(\tfrac{1}{2}x^2 + 1\right) dx $$

Antiderivative: $F(x) = \frac{x^3}{6} + x$

$$ F(4) - F(1) = \left(\frac{64}{6} + 4\right) - \left(\frac{1}{6} + 1\right) = 14.67 - 1.17 = 13.5 $$

## Common integrals

| $f(x)$ | $\int f(x)\,dx$ |
|---|---|
| $k$ (constant) | $kx + C$ |
| $x^n$ ($n \neq -1$) | $\frac{x^{n+1}}{n+1} + C$ |
| $\frac{1}{x}$ | $\ln \lvert x \rvert + C$ |
| $e^x$ | $e^x + C$ |
| $\sin x$ | $-\cos x + C$ |
| $\cos x$ | $\sin x + C$ |

> [!note] Definite vs Indefinite
> - **Indefinite** $\int f(x)\,dx$ → a function (+ C, since constants vanish when differentiating)
> - **Definite** $\int_a^b f(x)\,dx$ → a number (the area between $a$ and $b$)

## Why it matters in ML / statistics

- **Probability:** for a continuous variable, $P(a \le X \le b) = \int_a^b p(x)\,dx$, and the whole area under a probability density is 1 (see [[Normalization & Distribution]])
- **Expected value:** $E[X] = \int x\,p(x)\,dx$
- **AUC** (area under the ROC curve) is literally an integral

## Related

- [[Mathematics/Calculus/Calculus|Calculus]]
- [[Differential Calculus]] → the reverse operation
