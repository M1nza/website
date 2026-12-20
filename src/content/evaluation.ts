export type ResultKind =
  'historical held-out' | 'historical validation' | 'historical functional' | 'dataset' | 'method';

export type Metric = {
  id: string;
  label: string;
  value: number;
  digits?: number;
  unit?: '%' | ' MPa';
  context: string;
};

export type ResultGroup = {
  title: string;
  kind: ResultKind;
  note: string;
  scale?: 1 | 100 | 300000;
  metrics: readonly Metric[];
};

const results: Record<string, readonly ResultGroup[]> = {
  'cardiovascular-risk': [
    {
      title: 'Discrimination by task',
      kind: 'historical held-out',
      scale: 1,
      note: 'ROC-AUC measures how well scores rank cases above non-cases. Each score refers to its own outcome and held-out split.',
      metrics: [
        {
          id: 'cad-auc',
          label: 'CAD diagnosis ROC-AUC',
          value: 0.9312,
          digits: 4,
          context: 'LightGBM',
        },
        {
          id: 'mortality-auc',
          label: 'Heart failure mortality ROC-AUC',
          value: 0.6423,
          digits: 4,
          context: 'Calibrated XGBoost',
        },
      ],
    },
    {
      title: 'Probability calibration and explanation agreement',
      kind: 'historical held-out',
      note: 'Lower expected calibration error (ECE) indicates better agreement between predicted and observed risk within the chosen bins. A slope near one is ideal. Jaccard similarity describes feature-set overlap.',
      metrics: [
        {
          id: 'mortality-ece',
          label: 'Mortality expected calibration error',
          value: 0.0081,
          digits: 4,
          context: 'XGBoost, after Platt scaling',
        },
        {
          id: 'cad-ece',
          label: 'CAD expected calibration error',
          value: 0.0886,
          digits: 4,
          context: 'LightGBM, original probabilities',
        },
        {
          id: 'mortality-slope',
          label: 'Mortality calibration slope',
          value: 1.22,
          digits: 2,
          context: 'Calibrated XGBoost',
        },
        {
          id: 'cad-slope',
          label: 'CAD calibration slope',
          value: 4.13,
          digits: 2,
          context: 'Original LightGBM probabilities',
        },
        {
          id: 'shap-lime',
          label: 'SHAP–LIME top-10 Jaccard similarity',
          value: 0.8182,
          digits: 4,
          context: 'Reported for both experiments',
        },
      ],
    },
  ],
  'review-rating-classification': [
    {
      title: 'Dataset scale',
      kind: 'dataset',
      scale: 300000,
      note: 'The validation split is part of the labelled corpus. The separate unlabelled set was used to generate submission predictions.',
      metrics: [
        {
          id: 'reviews-labelled',
          label: 'Labelled reviews',
          value: 288000,
          context: 'Entire labelled corpus',
        },
        {
          id: 'reviews-test',
          label: 'Unlabelled test reviews',
          value: 89100,
          context: 'Separate submission data',
        },
        {
          id: 'reviews-validation',
          label: 'Validation reviews',
          value: 20000,
          context: 'Stratified holdout within the labelled corpus',
        },
      ],
    },
    {
      title: 'Rating accuracy on the same validation split',
      kind: 'historical validation',
      scale: 100,
      note: 'The reported blend uses 60% calibrated linear SVM and 40% LightGBM. The NumPy LSTM’s last epoch is reported separately.',
      metrics: [
        {
          id: 'classical-blend',
          label: 'Classical blend validation accuracy',
          value: 67.9,
          digits: 2,
          unit: '%',
          context: '60% SVM + 40% LightGBM',
        },
        {
          id: 'svm-validation',
          label: 'Calibrated linear SVM',
          value: 67.15,
          digits: 2,
          unit: '%',
          context: 'Validation accuracy',
        },
        {
          id: 'lightgbm-validation',
          label: 'LightGBM',
          value: 67.14,
          digits: 2,
          unit: '%',
          context: 'Validation accuracy',
        },
        {
          id: 'lstm-validation',
          label: 'NumPy LSTM, final epoch',
          value: 59.57,
          digits: 2,
          unit: '%',
          context: 'Validation accuracy',
        },
      ],
    },
  ],
  'document-tracker': [
    {
      title: 'Original project checks',
      kind: 'historical functional',
      note: 'The project notes report about 2–5 seconds for selected operations on sets above 100,000 records. Runtime depends on the operation, data and original test environment.',
      metrics: [
        {
          id: 'tracker-events',
          label: 'Maximum events processed',
          value: 400000,
          context: 'Reported in the original evaluation',
        },
        {
          id: 'tracker-tests',
          label: 'Documented functional cases passed',
          value: 20,
          context: '20 of 20 in original project checks',
        },
      ],
    },
  ],
  'anemia-classification': [
    {
      title: 'Hematology branch',
      kind: 'historical held-out',
      note: 'Results describe the documented tabular split and are specific to that dataset.',
      metrics: [
        {
          id: 'anemia-rows',
          label: 'Hematology records',
          value: 15300,
          context: 'Source rows in the tabular notebook',
        },
        {
          id: 'xgb-anemia',
          label: 'XGBoost test accuracy',
          value: 99.89,
          digits: 2,
          unit: '%',
          context: '4,590 rows in the historical test split',
        },
      ],
    },
    {
      title: 'Palm image branch',
      kind: 'historical held-out',
      note: 'Metrics come from the respective notebooks and image-level splits. The saved ResNet18 classification report rounds to about 93%.',
      metrics: [
        {
          id: 'cnn-anemia',
          label: 'Baseline CNN test accuracy',
          value: 86.73,
          digits: 2,
          unit: '%',
          context: 'Keras baseline notebook',
        },
        {
          id: 'resnet18-anemia',
          label: 'ResNet18 test accuracy (approx.)',
          value: 93,
          unit: '%',
          context: '443 images in the saved report',
        },
      ],
    },
  ],
  'particle-swarm-optimisation': [
    {
      title: 'Selected concrete-strength experiment',
      kind: 'historical held-out',
      note: 'The saved notebook output is for a selected configuration. Evaluation uses a 70/30 split and reuses the test data for multiple comparisons.',
      metrics: [
        {
          id: 'pso-r2',
          label: 'Test R²',
          value: 0.738,
          digits: 3,
          context: 'Proportion of variance explained in the recorded split',
        },
        {
          id: 'pso-mae',
          label: 'Mean absolute error',
          value: 6.69,
          digits: 2,
          unit: ' MPa',
          context: 'Test-set prediction error',
        },
        {
          id: 'pso-rmse',
          label: 'Root mean squared error',
          value: 8.41,
          digits: 2,
          unit: ' MPa',
          context: 'Test-set prediction error',
        },
      ],
    },
  ],
  'tesla-public-opinion': [
    {
      title: 'Collection and labelling',
      kind: 'dataset',
      note: 'A relevance filter narrowed the collected public comments. VADER and TextBlob agreed on 57.5% at the recorded labelling step.',
      metrics: [
        {
          id: 'tesla-sample',
          label: 'Public comments collected',
          value: 9795,
          context: 'YouTube Data API v3',
        },
        {
          id: 'tesla-retained',
          label: 'Comments retained',
          value: 3299,
          context: 'After relevance filtering and label assignment',
        },
      ],
    },
    {
      title: 'Classification against heuristic labels',
      kind: 'historical held-out',
      note: 'The linear SVM achieved zero neutral-class recall in the saved output. Scores measure agreement with heuristic labels, which are proxies for sentiment.',
      metrics: [
        {
          id: 'tesla-accuracy',
          label: 'Test accuracy against pseudo-labels',
          value: 64.7,
          digits: 2,
          unit: '%',
          context: '660 held-out comments',
        },
        {
          id: 'tesla-f1',
          label: 'Weighted F1',
          value: 0.5864,
          digits: 4,
          context: 'Same historical test split',
        },
      ],
    },
  ],
  'statistical-analysis-r': [
    {
      title: 'Simulation design',
      kind: 'method',
      note: 'The simulation uses a fixed random seed and compares distributions of the sample mean and median.',
      metrics: [
        {
          id: 'water-replicates',
          label: 'Replications per statistic',
          value: 10000,
          context: 'Under the fitted Gamma model',
        },
      ],
    },
  ],
};

export const resultsFor = (projectId: string) => results[projectId] ?? [];

export function formatMetric({ value, digits = 0, unit }: Metric) {
  return (
    new Intl.NumberFormat('en-US', {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    }).format(value) + (unit ?? '')
  );
}
