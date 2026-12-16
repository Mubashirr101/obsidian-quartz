---
title: Neural Networks
aliases:
  - Artificial Neural Networks
  - ANN
tags:
  - deeplearning
  - neural-networks
---
## Definition

> [!info] DEF
> **Neural Networks** (Artificial Neural Networks, ANNs) are models made of layers of connected **neurons**. Each neuron computes a weighted sum of its inputs and passes it through an **activation function**. By learning the weights from data with **backpropagation** and **gradient descent**, the network learns to map inputs to outputs. They are the foundation of **Deep Learning**.

## Diagram

![](assets/excalidraw/ml/neural-networks.light.svg)

## Building blocks

- **Neuron:** $a = g(w \cdot x + b)$, see [[Perceptron]]
- **Layer:** a group of neurons working in parallel
- **Weights & biases:** the parameters that are learned
- **Activation function:** adds non-linearity
- **Loss function:** measures how wrong the prediction is
- **Optimizer:** updates the weights to reduce the loss

## Training loop

1. **Forward pass:** input flows through the layers → prediction $\hat{y}$
2. **Loss:** compare $\hat{y}$ with $y$, e.g. MSE $= (y - \hat{y})^2$ or cross-entropy
3. **Backpropagation:** use the **chain rule** to compute $\frac{\partial L}{\partial w}$ for every weight, going backwards from the output
4. **Update:** $w \leftarrow w - \eta \frac{\partial L}{\partial w}$ ([[gradient-descent|Gradient Descent]])
5. Repeat for many **epochs** (one epoch = one pass over the training data)

## Activation functions

| Function | formula | range | used in |
|---|---|---|---|
| Sigmoid | $\frac{1}{1 + e^{-x}}$ | 0 → 1 | output for binary classification |
| Tanh | $\frac{e^x - e^{-x}}{e^x + e^{-x}}$ | −1 → 1 | hidden layers (older nets, RNNs) |
| ReLU | $\max(0, x)$ | 0 → ∞ | default for hidden layers |
| Softmax | $\frac{e^{z_k}}{\sum e^{z_j}}$ | probabilities that add to 1 | output for multiclass |

> [!tip] Why ReLU?
> Sigmoid and tanh flatten out at the ends, so their gradient becomes ~0 and deep networks stop learning (**vanishing gradient**). ReLU's gradient is 1 for positive inputs, so the signal survives through many layers.

## Common loss functions

| task | output activation | loss |
|---|---|---|
| regression | none (linear) | MSE |
| binary classification | sigmoid | binary cross-entropy |
| multiclass | softmax | categorical cross-entropy |

## Types of neural networks

- **[[Multilayer Perceptrons (MLP)]]** → tabular data, the basic fully connected network
- **CNN** (Convolutional) → images
- **RNN / LSTM** → sequences, time series
- **Transformers** → text, LLMs, and now images and audio too

> [!warning]
> Neural networks need a lot of data and compute, and they're hard to interpret. On small tabular datasets, [[Gradient Boosted Trees]] often beat them.

## Related

- [[Perceptron]] → one neuron
- [[Multilayer Perceptrons (MLP)]] → many layers
- [[gradient-descent|Gradient Descent]] → how they learn
