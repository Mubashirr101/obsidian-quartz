---
title: Binary Classification
tags:
  - classification
  - supervised
---
## Definition

> [!info] DEF
> **Binary classification** is a type of [[Classification]] where the output can only be **one of two classes**, usually written as 1 (positive) and 0 (negative). e.g. Spam / Not spam, Pass / Fail.

## Diagram

![](assets/excalidraw/ml/binary-classification.light.svg)

## How it works

1. The model learns a **decision boundary** from labelled data, a line (or curve) that separates the two classes.
2. For a new input it outputs a **score or probability**, e.g. $P(\text{spam}) = 0.93$
3. A **threshold** (default 0.5) turns it into a class:

$$ \hat{y} = \begin{cases} 1 & P \geq 0.5 \\ 0 & P < 0.5 \end{cases} $$

> [!tip] The threshold is a choice
> For cancer screening you'd rather lower the threshold (e.g. 0.3) to catch more real cases, even if you get more false alarms. Moving the threshold trades **precision** against **recall**.

## Examples

| Problem | Class 1 | Class 0 |
|---|---|---|
| email filter | spam | not spam |
| exam | pass | fail |
| bank | fraud | genuine |
| medical | disease | healthy |
| business | churns | stays |

## Evaluating it: Confusion Matrix

| | Predicted 1 | Predicted 0 |
|---|---|---|
| **Actual 1** | True Positive (TP) | False Negative (FN) |
| **Actual 0** | False Positive (FP) | True Negative (TN) |

- **Accuracy** $= \frac{TP + TN}{\text{total}}$
- **Precision** $= \frac{TP}{TP + FP}$ → of the ones I flagged, how many were right?
- **Recall** $= \frac{TP}{TP + FN}$ → of the real positives, how many did I catch?
- **F1** $= 2 \cdot \frac{P \cdot R}{P + R}$

> [!warning] Imbalanced data
> If only 1% of emails are spam, a model that always says "not spam" is 99% accurate and completely useless. Look at precision, recall and F1, not just accuracy. See [[11-Model-Evaluation-Metrics]].

## Algorithms used

Almost every classifier handles binary problems: [[Logistic Regression]], [[Support Vector Machine (SVM)]], [[Decision Tree]], [[Random Forest]], [[K nearest neighbours (KNN)]], [[Naive Bayes]], [[Neural Networks]].

## Related

- [[Multiclass Classification]] → more than 2 classes
- [[Classification]]
