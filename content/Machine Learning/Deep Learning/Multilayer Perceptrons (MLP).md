---
title: Multilayer Perceptron (MLP)
aliases:
  - MLP
  - Feedforward Neural Network
tags:
  - deeplearning
  - neural-networks
---
## Definition

> [!info] DEF
> **Multilayer Perceptron (MLP)** is a feedforward [[Neural Networks|neural network]] made of an **input layer**, one or more **hidden layers** and an **output layer**. Every neuron is connected to every neuron in the next layer, and each one applies a **non-linear activation** function, which lets the network learn curved, complex decision boundaries.

## Diagram

![](assets/excalidraw/ml/mlp.light.svg)

## Layers

- **Input layer:** one node per feature, just passes the values in
- **Hidden layers:** the neurons that learn intermediate patterns
- **Output layer:** one node for regression, one per class (with softmax) for classification

Each neuron is a [[Perceptron]], but with a smooth activation instead of the step function:

$$ a = g\left(\sum_i w_ix_i + b\right) $$

For a whole layer at once (matrix form):

$$ a^{[l]} = g\left(W^{[l]}a^{[l-1]} + b^{[l]}\right) $$

## Why hidden layers + non-linearity?

Without an activation, stacking layers is pointless: a linear function of a linear function is still linear, so 10 layers = 1 layer.

With non-linear activations (ReLU, sigmoid, tanh), each layer can bend the space a little more, so MLPs can solve problems like XOR that a single perceptron can't.

> [!tip] Universal Approximation Theorem
> An MLP with even **one hidden layer** and enough neurons can approximate any continuous function (on a bounded input range, with a non-linear activation) as closely as you like. Deeper networks usually do it with far fewer neurons.

## Counting parameters

For the network in the diagram (3 → 4 → 4 → 2):

| layer | weights | biases | total |
|---|---|---|---|
| input → hidden 1 | 3 × 4 = 12 | 4 | 16 |
| hidden 1 → hidden 2 | 4 × 4 = 16 | 4 | 20 |
| hidden 2 → output | 4 × 2 = 8 | 2 | 10 |
| | | | **46** |

## Training

1. **Forward pass:** compute the output layer by layer
2. **Loss:** compare with the true labels (cross-entropy / MSE)
3. **Backpropagation:** compute the gradient of the loss for every weight using the chain rule
4. **Update:** [[gradient-descent|Gradient Descent]] (or Adam) adjusts the weights
5. Repeat for many **epochs**

> [!warning]
> - **scale your inputs**, otherwise training is slow / unstable
> - too many neurons / layers → overfitting. Use early stopping, L2 (`alpha`), or dropout

## In sklearn

```python
from sklearn.neural_network import MLPClassifier

model = MLPClassifier(hidden_layer_sizes=(4, 4), activation="relu",
                      solver="adam", max_iter=500, early_stopping=True)
model.fit(X_train_scaled, y_train)
```

See [[15-Neural-Networks-MLP|Neural Networks (sklearn)]]. For bigger networks use PyTorch / TensorFlow.

## Related

- [[Perceptron]]
- [[Neural Networks]]
