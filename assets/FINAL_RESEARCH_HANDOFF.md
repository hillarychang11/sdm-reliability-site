# SDM Capstone — Final Class-Selection Experiments

## Experimental scope

- Frozen ConvNeXt representations.
- SDM SDK version 0.4.8.
- Fixed SDM training seed for randomized subset experiments.
- 400 training, 50 calibration, and 100 test examples
  per class.
- 39 randomized class configurations.
- 156 model-level alpha-policy evaluations.
- 273 class-configuration observations.
- 74 distinct CIFAR-100 classes examined.
- 22 models examined for detailed per-class admission.

## Finding 1: Class count and class composition both matter

At minimum alpha 0.95:

| Classes | Successful calibration | Mean coverage |
|---------|------------------------|---------------|
| 3       | 10/10                  | 57.80%        |
| 5       | 7/10                   | 37.72%        |
| 10      | 1/10                   | 4.62%         |
| 25      | 0/3                    | 0.00%         |

Mean classification accuracy declined from 99.07% to
97.45% between three and ten classes, while mean
high-alpha coverage declined by 53.18 percentage points.

The successful ten-class configuration admitted 462
of 1,000 held-out examples without an observed error.

## Finding 2: Calibration bottlenecks extend beyond class 10

Eleven zero-support class observations were identified,
involving classes 10, 35, 46, and 71.

Blocked observations had:

- Mean calibration classification accuracy: 88.18%.
- Mean zero-distance-score fraction: 61.82%.
- Mean median true-class probability: 9.20%.

Corresponding non-blocked values were:

- Calibration classification accuracy: 98.02%.
- Zero-distance-score fraction: 11.35%.
- Median true-class probability: 79.06%.

Several blocked observations nevertheless maintained
96-98% calibration classification accuracy.

## Finding 3: Coverage is unequal across classes

In the successful five-class configuration, mean
admission at alpha 0.95 ranged from 21.7% to 78.7%.

In the successful ten-class configuration, admission
at alpha 0.95 ranged from 2% to 70%.

Replacing class 10 with class 55 improved admission
for all four shared classes at minimum alpha 0.55.

## Finding 4: Weakest-class calibration support

All 31 configurations with positive minimum support
formed at least one calibrated region.

All eight configurations containing a zero-support
class failed to form a region.

Minimum support is defined here using eligible
calibration examples with true-class SDM probability
at least 0.51.

This diagnostic is related to the SDK's region
construction requirements and is not an independent
predictor of calibration success.

Mean weakest-class support decreased from 39.3
examples at three classes to 5.1 at ten classes
and zero at 25 classes.

## Finding 5: Nested class-count transitions

Across 23 paired transitions:

- Seven newly added zero-support class occurrences.
- One retained class became a zero-support class.
- Increasing class count generally reduced admission,
  but the relationship was not strictly monotonic.

## Recommended future research

1. Reliability-aware representation learning.
2. Hierarchical or modular SDM calibration.
3. Class-specific reliability policies.
4. Statistically robust calibration-set construction.
5. Distribution-adaptive reliability estimation.

## Limitations

- Subsets and training seeds reuse examples.
- Nested class configurations are not independent.
- Only three randomized 25-class configurations
  were evaluated.
- Zero observed accepted errors does not guarantee
  perfect population-level accuracy.
- True-class calibration probabilities are diagnostic
  quantities, not test-time oracle acceptance scores.
- Representation geometry is a hypothesized contributor,
  not an experimentally established causal mechanism.
- The recommended interventions have not been validated.
- These experiments concern vision classification,
  not direct measurement of LLM hallucinations.
- The synthetic pure-random-noise stress test was not
  conducted in this experimental extension.

## Primary figures

- class_selection_variability.png
- recurring_blockers.png
- per_class_alpha_heatmap.png
- per_class_alpha_grouped_bars.png
- scaling_support_vs_accuracy.png
- weakest_class_support_scaling.png

## Reproducibility

The original run summaries, model artifacts, and
evaluation reports remain in the existing SDM project
directories. This handoff packages the derived
analysis tables and figures, not the trained models
or raw embedding datasets.