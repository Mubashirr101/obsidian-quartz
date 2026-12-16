---
title: Perceptron
tags:
  - deeplearning
  - neural-networks
  - classification
---
## Definition

> [!info] DEF
> **Perceptron** is the simplest artificial neuron and one of the first ML algorithms (Rosenblatt, 1958). It takes several inputs, multiplies each by a weight, adds them up with a bias, and passes the sum through a **step function** to output 0 or 1. It's a [[Linear Classification|linear classifier]] and the building block of [[Neural Networks]].

## Diagram

![](assets/excalidraw/ml/perceptron.light.svg)

## How it works

#### Step 1: weighted sum

$$ z = w_1x_1 + w_2x_2 + \dots + w_nx_n + b = \sum_{i} w_ix_i + b $$

#### Step 2: step (activation) function

$$ \hat{y} = \begin{cases} 1 & z \geq 0 \\ 0 & z < 0 \end{cases} $$

- **weights** $w$ → how important each input is
- **bias** $b$ → shifts the threshold, how easily the neuron "fires"

## Example: AND gate

With $w_1 = 1,\; w_2 = 1,\; b = -1.5$:

| $x_1$ | $x_2$ | $z = x_1 + x_2 - 1.5$ | $\hat{y}$ |
|---|---|---|---|
| 0 | 0 | −1.5 | 0 |
| 0 | 1 | −0.5 | 0 |
| 1 | 0 | −0.5 | 0 |
| 1 | 1 | 0.5 | 1 |

Only fires when **both** inputs are 1 → AND. Change $b$ to $-0.5$ and it becomes OR.

## Learning rule

For every training example, if the prediction is wrong, nudge the weights towards the right answer:

$$ w_i \leftarrow w_i + \eta\,(y - \hat{y})\,x_i \qquad b \leftarrow b + \eta\,(y - \hat{y}) $$

- $\eta$ = learning rate
- right answer → $y - \hat{y} = 0$ → nothing changes
- if the data is linearly separable, this is **guaranteed to converge**

> [!warning] The XOR problem
> A single perceptron draws one straight line, so it **can't learn XOR** (output 1 when the inputs differ). No line separates $(0,1),(1,0)$ from $(0,0),(1,1)$. Stacking perceptrons in layers fixes this → [[Multilayer Perceptrons (MLP)]].

## In sklearn

```python
from sklearn.linear_model import Perceptron

model = Perceptron(eta0=0.1, max_iter=1000)
model.fit(X_train, y_train)
model.coef_, model.intercept_      # learned w and b
```

## Related

- [[Multilayer Perceptrons (MLP)]]
- [[Neural Networks]]
- [[Linear Classification]]
