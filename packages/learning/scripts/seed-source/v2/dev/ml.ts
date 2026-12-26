/** Dev syllabus: machine learning. AI-drafted, status draft. */
import type { DevSyllabus } from '../defs';

export const ML_SYLLABUS: DevSyllabus = {
  // ── Math for ML (25h) ───────────────────────────────────────────────────
  'math-for-ml': [
    {
      key: 'math-for-ml',
      title: 'Vectors, matrices and matrix multiplication',
      min: 35,
      sum: 'In ML a data point is a **vector** of features and a dataset is a **matrix** with one row per example. Most model maths is matrix multiplication, so you must be able to predict the shape of every product before you compute it. The dot product measures how aligned two vectors are and underlies similarity search and every linear layer.',
      pts: [
        'An (m x n) matrix times an (n x p) matrix gives (m x p); the inner sizes must match.',
        'Dot product a·b = |a||b|cos θ: positive when aligned, zero when orthogonal.',
        'A dataset X has shape (n_samples, n_features); predictions of a linear model are X @ w.',
      ],
      learn: [
        'Vectors: a list of numbers as a point or direction; add, subtract and scale element-wise',
        'Norms: L2 length sqrt(sum of squares), L1 sum of absolute values; normalise to unit length',
        'Dot product: sum of element-wise products; a·b = |a||b|cos θ; cosine similarity divides by both norms',
        'Matrices: shape (rows, columns), transpose swaps them, identity matrix leaves vectors unchanged',
        'Matrix multiplication: (m x n)(n x p) = (m x p); entry (i, j) is row i dot column j; AB is not BA',
        'Data as a matrix: rows are examples, columns are features; X @ w gives one prediction per row',
        'NumPy: np.array, .shape, @ for matmul, * for element-wise, broadcasting a (n,) vector across rows',
      ],
      tasks: [
        {
          key: 'practice-numpy-matrices',
          kind: 'practice',
          title:
            'In NumPy, create random matrices of shapes (4,3) and (3,2), predict each product shape, then compute and check it',
          minutes: 30,
        },
        {
          key: 'practice-cosine-similarity',
          kind: 'practice',
          title:
            'Write a cosine similarity function without loops and use it to find the most similar of five short word-count vectors',
          minutes: 25,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'A has shape (32, 128) and B has shape (128, 10). What is the shape of A @ B?',
          options: ['(128, 128)', '(32, 10)', '(10, 32)', 'It is undefined'],
          answer: 1,
          why: 'The inner sizes (128) match and cancel, leaving the outer sizes: 32 rows and 10 columns.',
        },
        {
          q: 'Two non-zero vectors have a dot product of 0. What does that tell you?',
          options: [
            'They are identical',
            'One of them has length 1',
            'They are orthogonal (at 90 degrees)',
            'They point in opposite directions',
          ],
          answer: 2,
          why: 'a·b = |a||b|cos θ, so a zero dot product with non-zero lengths means cos θ = 0, i.e. θ = 90 degrees.',
        },
      ],
    },
    {
      key: 'math-for-ml-linear-algebra',
      title: 'Linear maps, rank, inverses and eigenvectors',
      min: 35,
      sum: 'A matrix is a **linear map** that rotates, scales or squashes space. Rank tells you how many independent directions survive, and only square full-rank matrices have an inverse. **Eigenvectors** are directions a matrix only stretches, which is the idea behind PCA and many stability arguments in deep learning.',
      pts: [
        'Columns are linearly independent when none is a combination of the others; rank counts independent columns.',
        'A square matrix is invertible only if its determinant is non-zero (full rank).',
        'Av = λv: an eigenvector v keeps its direction and is scaled by the eigenvalue λ.',
        'Prefer np.linalg.solve(A, b) to computing inv(A) @ b: it is faster and more stable.',
      ],
      learn: [
        'Linear map: matrix times vector transforms space; columns show where the basis vectors land',
        'Linear independence and span: which vectors can be built from a set by scaling and adding',
        'Rank: number of independent columns; duplicated or derived features make a data matrix rank-deficient',
        'Determinant: area/volume scale factor; zero means space is squashed and no inverse exists',
        'Inverse and solving Ax = b: use np.linalg.solve; normal equations w = (XᵀX)⁻¹Xᵀy for linear regression',
        'Eigenvectors and eigenvalues: Av = λv; compute with np.linalg.eig, or eigh for symmetric matrices',
        'Symmetric matrices: covariance matrices have real eigenvalues and orthogonal eigenvectors',
      ],
      tasks: [
        {
          key: 'practice-solve-normal-equations',
          kind: 'practice',
          title:
            'Fit a line to 50 noisy synthetic points by solving the normal equations with np.linalg.solve and plot the result',
          minutes: 35,
        },
        {
          key: 'practice-eigen-check',
          kind: 'practice',
          title: 'Compute eigenvalues and eigenvectors of a 2x2 symmetric matrix by hand, then verify Av = λv in NumPy',
          minutes: 25,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'A 3x3 matrix has determinant 0. Which statement is true?',
          options: ['It has no inverse', 'It is the identity matrix', 'All its eigenvalues are 1', 'It has rank 3'],
          answer: 0,
          why: 'A zero determinant means the map squashes space into fewer dimensions, so the matrix is not full rank and cannot be inverted.',
        },
        {
          q: 'A dataset has a column for price in rupees and another for the same price in paise. What happens to XᵀX?',
          options: [
            'It becomes the identity',
            'Its rank increases',
            'It becomes singular (not invertible)',
            'Nothing changes',
          ],
          answer: 2,
          why: 'One column is an exact multiple of the other, so the columns are dependent and XᵀX is rank-deficient and singular.',
        },
      ],
    },
    {
      key: 'math-for-ml-calculus',
      title: 'Derivatives, partial derivatives and the chain rule',
      min: 35,
      sum: 'Training a model means asking how the loss changes when each parameter changes, which is a **derivative**. With many parameters you take **partial derivatives** and collect them into the **gradient**. The **chain rule** lets you differentiate functions built from simpler functions, and it is exactly what backpropagation automates.',
      pts: [
        'The derivative is the slope: how much the output changes per small change in the input.',
        'The gradient is the vector of partial derivatives and points in the direction of steepest increase.',
        'Chain rule: d/dx f(g(x)) = f′(g(x)) · g′(x); backpropagation applies it layer by layer.',
      ],
      learn: [
        'Derivative as slope: limit of (f(x+h) − f(x)) / h; know the rules for x^n, e^x, ln x, sums and products',
        'Partial derivatives: differentiate with respect to one variable while holding the others fixed',
        'Gradient: vector of all partial derivatives; it points uphill and is zero at a minimum or maximum',
        'Chain rule: d/dx f(g(x)) = f′(g(x))·g′(x); with several paths, add the contributions of each path',
        'Useful derivatives: sigmoid σ′ = σ(1 − σ); ReLU′ = 1 for x > 0 else 0; d/dw of (wx − y)² = 2x(wx − y)',
        'MSE gradient for linear regression: ∇w = (2/n) Xᵀ(Xw − y); check the shape matches w',
        'Numerical gradient check: compare with (f(x+h) − f(x−h)) / 2h for a small h such as 1e-5',
      ],
      tasks: [
        {
          key: 'practice-gradient-check',
          kind: 'practice',
          title:
            'Derive the MSE gradient for a linear model by hand, implement it in NumPy and verify it with a numerical gradient check',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'What is the derivative of f(x) = (3x + 1)² with respect to x?',
          options: ['2(3x + 1)', '6(3x + 1)', '3(3x + 1)²', '6x'],
          answer: 1,
          why: 'Chain rule: the outer derivative 2(3x + 1) times the inner derivative 3 gives 6(3x + 1).',
        },
        {
          q: 'If σ(x) is the sigmoid and σ(x) = 0.9, what is σ′(x)?',
          options: ['0.9', '0.81', '0.1', '0.09'],
          answer: 3,
          why: 'σ′(x) = σ(x)(1 − σ(x)) = 0.9 × 0.1 = 0.09, which is why sigmoids saturate and pass small gradients.',
        },
      ],
    },
    {
      key: 'math-for-ml-gradient-descent',
      title: 'Gradient descent, learning rates and convexity',
      min: 35,
      sum: '**Gradient descent** repeatedly moves parameters a small step against the gradient of the loss: w ← w − η∇L. The learning rate η decides whether training crawls, converges or diverges. Stochastic and mini-batch variants estimate the gradient from a few examples so each step is cheap, and convex losses guarantee that the minimum found is the global one.',
      pts: [
        'Update rule: w ← w − η · ∇L(w); stop when the loss stops improving.',
        'Too large a learning rate makes the loss bounce or explode; too small makes training very slow.',
        'Mini-batch gradients are noisy estimates of the full gradient but far cheaper per step.',
        'Convex losses (linear and logistic regression) have one global minimum; neural network losses do not.',
      ],
      learn: [
        'Update rule: w ← w − η∇L(w); one epoch is one full pass over the training data',
        'Learning rate: plot loss per step for several values (for example 0.001, 0.01, 0.1, 1) and spot divergence',
        'Batch vs stochastic vs mini-batch: full data per step, one example per step, or a small batch per step',
        'Feature scaling: unscaled features make the loss surface elongated and gradient descent zig-zag',
        'Convexity: any local minimum is global; non-convex losses have local minima and saddle points',
        'Momentum: keep a running average of gradients to speed up along consistent directions',
        'Adam: adapts a per-parameter step size from running means of gradients and squared gradients',
      ],
      tasks: [
        {
          key: 'build-gd-linear-regression',
          kind: 'build',
          title:
            'Implement batch gradient descent for linear regression in NumPy and plot the loss for three learning rates',
          minutes: 45,
        },
        {
          key: 'practice-minibatch-sgd',
          kind: 'practice',
          title:
            'Change your implementation to mini-batch SGD with batch size 16 and compare its loss curve with full-batch descent',
          minutes: 30,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'Your training loss grows larger every step and soon becomes NaN. What is the most likely fix?',
          options: ['Lower the learning rate', 'Train for more epochs', 'Add more features', 'Remove the bias term'],
          answer: 0,
          why: 'A loss that grows and explodes is the classic sign of a learning rate so large that each step overshoots the minimum.',
        },
        {
          q: 'Why does gradient descent on linear regression with MSE not get stuck in a bad local minimum?',
          options: [
            'Because it uses mini-batches',
            'Because the MSE loss is convex in the weights',
            'Because the learning rate decays',
            'Because the gradient is always positive',
          ],
          answer: 1,
          why: 'MSE for a linear model is a convex (bowl-shaped) function of the weights, so every local minimum is the global minimum.',
        },
      ],
    },
    {
      key: 'math-for-ml-probability',
      title: 'Probability, distributions and maximum likelihood',
      depth: 'standard',
      min: 35,
      sum: "Models output probabilities and losses come from probability. Know conditional probability and **Bayes' theorem**, the common distributions, and expectation and variance. **Maximum likelihood** picks the parameters that make the observed data most probable, and it explains why regression uses squared error and classification uses log loss.",
      pts: [
        'Bayes: P(A|B) = P(B|A) · P(A) / P(B); the prior matters when events are rare.',
        'Maximising a Gaussian likelihood is the same as minimising mean squared error.',
        'Maximising a Bernoulli likelihood is the same as minimising binary cross-entropy (log loss).',
      ],
      learn: [
        'Probability rules: joint, marginal and conditional probability; independence means P(A and B) = P(A)P(B)',
        "Bayes' theorem: posterior = likelihood × prior / evidence; work a rare-disease test example by hand",
        'Distributions: Bernoulli, binomial, categorical, uniform and normal (Gaussian) with mean and variance',
        'Expectation and variance: E[X], Var(X) = E[X²] − E[X]²; standard deviation is the square root',
        'Likelihood: probability of the observed data as a function of the parameters; use log-likelihood sums',
        'Maximum likelihood: Gaussian noise gives MSE; Bernoulli labels give binary cross-entropy',
        'Entropy and cross-entropy: average surprise; KL divergence measures how one distribution differs',
      ],
      tasks: [
        {
          key: 'practice-bayes-simulation',
          kind: 'practice',
          title:
            "Simulate a rare-disease screening test in NumPy and check P(disease | positive) against Bayes' theorem",
          minutes: 30,
        },
        {
          key: 'practice-mle-coin',
          kind: 'practice',
          title:
            "Plot the log-likelihood of a coin's heads probability for 100 simulated flips; check it peaks at the observed ratio",
          minutes: 25,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'A test is 99% accurate for a disease that 1 in 1,000 people have. A random person tests positive. Roughly how likely are they to have it?',
          options: ['About 99%', 'About 50%', 'About 9%', 'Below 0.1%'],
          answer: 2,
          why: 'Per 1,000 people about 1 true positive and about 10 false positives occur, so P(disease | positive) is roughly 1/11, about 9%.',
        },
        {
          q: 'Minimising binary cross-entropy is equivalent to which of these?',
          options: [
            'Maximising the Bernoulli likelihood of the labels',
            'Minimising the L1 norm of the weights',
            'Maximising the variance of predictions',
            'Minimising the Gaussian likelihood',
          ],
          answer: 0,
          why: 'Binary cross-entropy is the negative log-likelihood of Bernoulli-distributed labels, so minimising it maximises that likelihood.',
        },
      ],
    },
    {
      key: 'math-for-ml-pca-svd',
      title: 'Covariance, SVD and principal component analysis',
      depth: 'optional',
      min: 35,
      sum: 'The **covariance matrix** describes how features vary together. **PCA** finds the orthogonal directions of greatest variance, which are the eigenvectors of the covariance matrix, and projects data onto the top few. In practice PCA is computed with the **singular value decomposition** of the centred data matrix.',
      pts: [
        'Always centre the data (subtract each column mean) before PCA; scale it too if units differ.',
        'Principal components are eigenvectors of the covariance matrix, ordered by eigenvalue.',
        'SVD: X = UΣVᵀ; the rows of Vᵀ are the principal directions of centred X.',
      ],
      learn: [
        'Covariance: average product of centred features; covariance matrix = XᵀX / (n − 1) for centred X',
        'Correlation: covariance divided by both standard deviations, always between −1 and 1',
        'PCA idea: rotate to directions of maximum variance; components are orthogonal and uncorrelated',
        'Explained variance ratio: eigenvalue / sum of eigenvalues; keep enough components for your goal',
        'SVD: X = UΣVᵀ with orthogonal U and V; singular values squared over (n − 1) equal the eigenvalues',
        'scikit-learn PCA: fit on training data only, then transform validation and test data with it',
      ],
      tasks: [
        {
          key: 'build-pca-from-scratch',
          kind: 'build',
          title:
            'Implement PCA with np.linalg.svd on the Iris dataset, plot two components and compare with scikit-learn PCA',
          minutes: 45,
        },
      ],
      quiz: [
        {
          q: 'Why must you centre the data before computing PCA?',
          options: [
            'To make the matrix square',
            'To remove outliers',
            'To make all eigenvalues positive',
            'So components capture variance around the mean, not the offset from zero',
          ],
          answer: 3,
          why: 'Without centring, the first component points towards the data mean instead of along the direction of greatest spread.',
        },
        {
          q: 'The eigenvalues of a covariance matrix are 6, 3 and 1. What fraction of variance do the first two components explain?',
          options: ['60%', '90%', '75%', '100%'],
          answer: 1,
          why: '(6 + 3) / (6 + 3 + 1) = 9 / 10 = 90% of the total variance.',
        },
      ],
    },
  ],

  // ── ML fundamentals (35h) ───────────────────────────────────────────────
  'ml-fundamentals': [
    {
      key: 'ml-fundamentals',
      title: 'The ML workflow: framing, data splits and baselines',
      min: 35,
      sum: 'Every ML project starts by turning a business question into a prediction task: what is the target, what are the features, and is it **classification** or **regression**? Split the data into **train, validation and test** sets before looking closely, build a trivial **baseline**, and only then try real models. The test set is used once, at the end.',
      pts: [
        'Supervised learning learns from labelled examples; unsupervised finds structure without labels.',
        'Fit on train, tune on validation, report once on test; never tune on the test set.',
        'A baseline (predict the mean or the majority class) tells you whether a model learned anything.',
        'Split by time for time-dependent data so the model never sees the future.',
      ],
      learn: [
        'Supervised vs unsupervised vs reinforcement learning: labels, no labels, rewards from actions',
        'Classification vs regression: predicting a category vs a number; pick the task from the target column',
        'Features and target: X is a table of inputs, y the column to predict; each row is one example',
        'Train/validation/test split: fit on train, tune on validation, report once on test',
        'train_test_split: test_size, random_state for reproducibility, stratify=y to keep class ratios',
        'Baselines: DummyClassifier (most frequent) and DummyRegressor (mean) set the bar to beat',
        'scikit-learn API: every estimator has fit(X, y), predict(X), and score(X, y)',
      ],
      tasks: [
        {
          key: 'practice-baseline-titanic',
          kind: 'practice',
          title:
            'Load the Titanic passenger dataset, make a stratified train/test split and score a DummyClassifier as the baseline',
          minutes: 30,
        },
      ],
      quiz: [
        {
          q: "You predict next month's sales in rupees for each store. What kind of problem is this?",
          options: ['Classification', 'Clustering', 'Regression', 'Dimensionality reduction'],
          answer: 2,
          why: 'The target is a continuous number, so it is a supervised regression problem.',
        },
        {
          q: 'You tried 40 model settings and picked the one with the best test-set score. What is wrong?',
          options: [
            'The test score is now an optimistic estimate',
            'Nothing, this is standard practice',
            'The model will underfit',
            'You should have used more settings',
          ],
          answer: 0,
          why: 'Choosing by test score turns the test set into a validation set, so the reported score is biased upwards.',
        },
      ],
    },
    {
      key: 'ml-fundamentals-linear-regression',
      title: 'Linear regression, error metrics and regularisation',
      min: 35,
      sum: '**Linear regression** predicts a number as a weighted sum of features plus a bias, fitted by minimising mean squared error. Evaluate it with MAE, RMSE and R². When there are many or correlated features, **regularisation** shrinks the weights: Ridge (L2) keeps all features small and Lasso (L1) can set some to exactly zero.',
      pts: [
        'RMSE punishes large errors more than MAE and is in the same units as the target.',
        'R² compares the model with always predicting the mean; it can be negative on new data.',
        'Ridge (L2) shrinks weights; Lasso (L1) can zero them out and so selects features.',
        'Scale features before regularised models so the penalty treats them equally.',
      ],
      learn: [
        'Model: ŷ = w·x + b; each weight is the change in prediction per unit change in that feature',
        'Fitting: minimise MSE via the normal equations or gradient descent; LinearRegression in scikit-learn',
        'Metrics: MAE (average absolute error), RMSE (root mean squared error) and R² (variance explained)',
        'Residual plots: residuals vs predictions should look like random noise with no pattern',
        'Polynomial features: PolynomialFeatures adds x², x·z terms so a linear model can fit curves',
        'Ridge (L2) and Lasso (L1): alpha sets penalty strength; larger alpha means simpler models',
        'Scaling for regularisation: StandardScaler before Ridge or Lasso so the penalty treats features equally',
      ],
      tasks: [
        {
          key: 'practice-california-housing',
          kind: 'practice',
          title:
            'Fit LinearRegression, Ridge and Lasso on the California housing dataset and compare their test RMSE and R²',
          minutes: 40,
        },
        {
          key: 'practice-lasso-path',
          kind: 'practice',
          title: 'Plot how many Lasso coefficients are exactly zero as alpha increases from 0.001 to 10',
          minutes: 25,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'Which regularisation is most likely to set some weights to exactly zero?',
          options: ['Ridge (L2)', 'No regularisation', 'Dropout', 'Lasso (L1)'],
          answer: 3,
          why: 'The L1 penalty has a corner at zero, so the optimum often lands with some weights exactly zero; L2 only shrinks them.',
        },
        {
          q: 'A model has R² = 0 on the test set. What does that mean?',
          options: [
            'It predicts perfectly',
            'It does no better than predicting the mean target',
            'It is overfitting badly',
            'Its RMSE is zero',
          ],
          answer: 1,
          why: 'R² = 1 − SSE/SST; a value of 0 means its squared error equals that of always predicting the mean.',
        },
      ],
    },
    {
      key: 'ml-fundamentals-classification',
      title: 'Logistic regression and classification metrics',
      min: 40,
      sum: '**Logistic regression** passes a linear score through the sigmoid to output a probability, then a threshold turns it into a class. Accuracy hides problems on **imbalanced** data, so read the **confusion matrix** and use precision, recall, F1 and ROC or PR curves. The threshold is a business choice: missing fraud and blocking a good payment have different costs.',
      pts: [
        'Precision: of predicted positives, how many were right. Recall: of actual positives, how many were found.',
        'With 1% positives, predicting "negative" always gives 99% accuracy and zero recall.',
        'Moving the threshold trades precision against recall; the default 0.5 is rarely optimal.',
        'PR AUC is more informative than ROC AUC when positives are rare.',
      ],
      learn: [
        'Logistic regression: p = σ(w·x + b); trained with log loss; predict_proba gives probabilities',
        'Confusion matrix: true/false positives and negatives; confusion_matrix(y_true, y_pred) in scikit-learn',
        'Precision, recall and F1: TP / (TP + FP), TP / (TP + FN), and the harmonic mean of the two',
        'Threshold tuning: pick a threshold on validation data that meets a recall or precision target',
        'ROC curve and AUC: true positive rate vs false positive rate over all thresholds',
        'Precision-recall curve and average precision: preferred when the positive class is rare',
        'Imbalance handling: class_weight="balanced", stratified splits, and resampling only the training set',
        'Multiclass: softmax or one-vs-rest; macro vs weighted averaging of precision and recall',
      ],
      tasks: [
        {
          key: 'practice-breast-cancer-metrics',
          kind: 'practice',
          title:
            'Train logistic regression on the breast cancer dataset in scikit-learn, print the confusion matrix and plot the PR curve',
          minutes: 35,
        },
        {
          key: 'practice-threshold-choice',
          kind: 'practice',
          title:
            'Choose the threshold that gives at least 95% recall on the validation set and report the precision you pay for it',
          minutes: 25,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'A fraud model flags 100 transactions; 20 are fraud. There were 50 frauds in total. What are precision and recall?',
          options: [
            'Precision 0.4, recall 0.2',
            'Precision 0.2, recall 0.4',
            'Precision 0.2, recall 0.5',
            'Precision 0.5, recall 0.2',
          ],
          answer: 1,
          why: 'Precision = 20/100 = 0.2 and recall = 20/50 = 0.4.',
        },
        {
          q: 'For cancer screening, missing a real case is far worse than a false alarm. How should you move the threshold?',
          options: [
            'Raise it to boost precision',
            'Keep it at exactly 0.5',
            'Lower it to boost recall',
            'Remove it and use accuracy',
          ],
          answer: 2,
          why: 'A lower threshold labels more cases positive, catching more real cases (higher recall) at the cost of more false alarms.',
        },
      ],
    },
    {
      key: 'ml-fundamentals-trees',
      title: 'Decision trees, random forests and gradient boosting',
      min: 40,
      sum: 'A **decision tree** splits the data with yes/no questions on features, choosing splits that make the groups purer. Single trees overfit, so ensembles combine many: a **random forest** averages deep trees trained on bootstrap samples, and **gradient boosting** adds shallow trees one at a time, each fixing the previous errors. Boosted trees are the usual first choice for tabular data.',
      pts: [
        'Trees need no feature scaling and handle non-linear patterns and interactions naturally.',
        'Random forests reduce variance by averaging; boosting reduces bias by correcting errors in sequence.',
        'Limit max_depth or min_samples_leaf, or a single tree will memorise the training set.',
        'For boosting, a smaller learning rate with more trees and early stopping usually generalises better.',
      ],
      learn: [
        'Decision tree splits: Gini impurity or entropy for classification, squared error for regression',
        'Overfitting controls: max_depth, min_samples_leaf, and cost-complexity pruning with ccp_alpha',
        'Bagging and random forests: bootstrap samples plus a random subset of features at each split',
        'Out-of-bag score: each tree is tested on the rows it did not see, giving a free validation estimate',
        'Gradient boosting: each new tree fits the residual errors; key knobs are learning_rate, n_estimators, depth',
        'Boosting libraries: HistGradientBoostingClassifier in scikit-learn; XGBoost, LightGBM and CatBoost',
        'Feature importance: impurity importance is biased; prefer permutation_importance on validation data',
      ],
      tasks: [
        {
          key: 'practice-tree-vs-forest',
          kind: 'practice',
          title:
            'On the Titanic dataset, compare a depth-limited decision tree, a random forest and HistGradientBoosting by validation F1',
          minutes: 40,
        },
        {
          key: 'practice-plot-tree',
          kind: 'practice',
          title:
            'Plot a depth-3 decision tree with sklearn.tree.plot_tree and explain its top three splits in plain words',
          minutes: 20,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'Which statement about random forests and gradient boosting is correct?',
          options: [
            'Random forests build trees in sequence; boosting builds them independently',
            'Both require feature scaling',
            'Boosting builds trees in sequence; random forests build them independently',
            'Neither can overfit',
          ],
          answer: 2,
          why: 'Forest trees are trained independently on bootstrap samples and averaged; boosting trains each tree on the errors of the ones before.',
        },
        {
          q: 'A decision tree scores 100% on training data and 70% on validation. What should you try first?',
          options: [
            'Limit max_depth or raise min_samples_leaf',
            'Remove the validation set',
            'Increase max_depth',
            'Scale the features',
          ],
          answer: 0,
          why: 'The gap shows overfitting; constraining the tree reduces variance. Trees are unaffected by feature scaling.',
        },
      ],
    },
    {
      key: 'ml-fundamentals-validation',
      title: 'Cross-validation, bias-variance and tuning',
      min: 35,
      sum: 'One validation split can be lucky, so **k-fold cross-validation** averages scores over k different splits. The **bias-variance trade-off** explains under- and overfitting: learning curves show which one you have and whether more data would help. Tune hyperparameters with grid or random search inside cross-validation, then confirm once on the test set.',
      pts: [
        'Underfitting: both train and validation scores are poor (high bias).',
        'Overfitting: train score much better than validation score (high variance).',
        'Use StratifiedKFold for classification and TimeSeriesSplit for time-ordered data.',
        'Every preprocessing step must be fitted inside each fold, or the scores leak.',
      ],
      learn: [
        'k-fold cross-validation: k train/validation splits; report the mean and spread of the scores',
        'CV tools: cross_val_score and cross_validate with StratifiedKFold, GroupKFold or TimeSeriesSplit as cv',
        'Bias vs variance: too simple a model underfits, too flexible a model overfits',
        'Learning curves: train and validation score vs training size; a large stable gap means variance',
        'Validation curves: score vs one hyperparameter (for example max_depth) to find the sweet spot',
        'GridSearchCV and RandomizedSearchCV: param grids, scoring, best_params_, refit on all training data',
        'Data leakage: features that encode the target, or scaling fitted on all data before splitting',
      ],
      tasks: [
        {
          key: 'practice-gridsearch-forest',
          kind: 'practice',
          title:
            'Tune a random forest with RandomizedSearchCV and 5-fold stratified CV on the breast cancer dataset; test once',
          minutes: 40,
        },
        {
          key: 'practice-learning-curve',
          kind: 'practice',
          title:
            'Plot a learning curve for logistic regression and a deep decision tree and say which one would gain from more data',
          minutes: 25,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'Training accuracy is 62% and validation accuracy is 61%. The task should allow about 90%. What is the likely problem?',
          options: [
            'High variance (overfitting)',
            'Data leakage',
            'The test set is too small',
            'High bias (underfitting)',
          ],
          answer: 3,
          why: 'Both scores are low and close together, so the model is too simple to capture the pattern: high bias.',
        },
        {
          q: 'You standardise the whole dataset, then run 5-fold cross-validation. What is wrong?',
          options: [
            'Statistics from validation folds leak into training',
            'Standardising is never needed',
            'Cross-validation needs at least 10 folds',
            'Nothing is wrong',
          ],
          answer: 0,
          why: 'The scaler saw the validation rows; fit preprocessing inside each fold, which a Pipeline does for you.',
        },
      ],
    },
    {
      key: 'ml-fundamentals-features',
      title: 'Feature engineering and scikit-learn pipelines',
      depth: 'standard',
      min: 40,
      sum: 'Real data has missing values, categories and text, and models need numbers. Impute, encode and scale with transformers, and combine them per column type with a **ColumnTransformer** inside a **Pipeline**. The pipeline makes preprocessing part of the model, so cross-validation and deployment apply the exact same steps without leakage.',
      pts: [
        'One-hot encode nominal categories; ordinal encoding implies an order the model will use.',
        'Fit imputers, encoders and scalers on training data only; a Pipeline enforces this.',
        'Set handle_unknown="ignore" so categories unseen in training do not crash predictions.',
      ],
      learn: [
        'Missing values: SimpleImputer (median for numbers, most_frequent for categories) plus a missing flag',
        'Categorical encoding: OneHotEncoder(handle_unknown="ignore") for nominal, OrdinalEncoder for ordered',
        'Scaling: StandardScaler for linear models, SVMs and kNN; tree models do not need it',
        'Derived features: ratios, date parts (day of week, month), counts and log of skewed amounts',
        'ColumnTransformer: apply different steps to numeric and categorical columns by column name',
        'Pipeline: chain preprocessing and model; pass it to cross_val_score or GridSearchCV as one estimator',
        'Saving models: joblib.dump the fitted pipeline and joblib.load it to predict on new rows',
      ],
      tasks: [
        {
          key: 'build-titanic-pipeline',
          kind: 'build',
          title:
            'Build a ColumnTransformer + Pipeline for the Titanic dataset, cross-validate it and save it with joblib',
          minutes: 50,
        },
      ],
      quiz: [
        {
          q: 'Why put preprocessing inside a Pipeline rather than transforming the data beforehand?',
          options: [
            'It makes models train faster on a GPU',
            'It refits preprocessing per fold and applies identical steps at prediction time',
            'It removes the need for a test set',
            'It automatically picks the best model',
          ],
          answer: 1,
          why: 'A Pipeline fits transformers only on each training fold and bundles them with the model, preventing leakage and train/serve skew.',
        },
        {
          q: 'A "city" column has 30 unordered values. Which encoding suits a linear model best?',
          options: [
            'Map cities to integers 1 to 30',
            'Drop the column',
            'Scale it with StandardScaler',
            'One-hot encoding',
          ],
          answer: 3,
          why: 'Integer codes imply a false order and distance; one-hot gives each city its own weight.',
        },
      ],
    },
    {
      key: 'ml-fundamentals-unsupervised',
      title: 'Clustering with k-means and DBSCAN',
      depth: 'standard',
      min: 35,
      sum: 'Unsupervised learning finds structure without labels. **k-means** places k centroids and assigns each point to the nearest one, so it suits round, similar-sized clusters and needs scaled features. **DBSCAN** groups dense regions, finds clusters of any shape and labels outliers as noise. With no labels, judge clusters with the silhouette score and by whether they make sense.',
      pts: [
        'k-means needs k chosen in advance; try several and compare inertia (elbow) and silhouette.',
        'Scale features first: distance-based methods are dominated by large-valued features.',
        'DBSCAN needs eps and min_samples, not k, and marks outliers with the label -1.',
      ],
      learn: [
        'k-means algorithm: assign to nearest centroid, move centroids to the mean, repeat until stable',
        'k-means++ initialisation and n_init: several restarts avoid poor local solutions',
        'Choosing k: elbow plot of inertia_ and silhouette_score (from −1 to 1, higher is better)',
        'DBSCAN: core points have at least min_samples neighbours within eps; others are border or noise',
        'Hierarchical clustering: agglomerative merging and reading a dendrogram',
        'Uses: customer segmentation, anomaly detection, and cluster IDs as features for supervised models',
      ],
      tasks: [
        {
          key: 'practice-segment-customers',
          kind: 'practice',
          title:
            'Cluster a table of customer income and spending score with k-means, pick k by silhouette, describe each segment',
          minutes: 35,
        },
        {
          key: 'practice-moons-dbscan',
          kind: 'practice',
          title: 'Generate make_moons data and show that DBSCAN separates the two moons where k-means fails',
          minutes: 20,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'Your data forms two interlocking crescent shapes. Which method is most likely to separate them?',
          options: ['k-means with k = 2', 'DBSCAN', 'Linear regression', 'PCA with 2 components'],
          answer: 1,
          why: 'k-means assumes round clusters around centroids; DBSCAN follows dense regions of any shape.',
        },
        {
          q: 'Before k-means on age (years) and income (rupees), what should you do?',
          options: [
            'Scale both features',
            'One-hot encode income',
            'Remove age',
            'Nothing; k-means is scale-invariant',
          ],
          answer: 0,
          why: 'Income values are far larger, so unscaled Euclidean distance would be decided almost entirely by income.',
        },
      ],
    },
    {
      key: 'ml-fundamentals-classic-models',
      title: 'kNN, SVMs and Naive Bayes',
      depth: 'optional',
      min: 35,
      sum: "Three classic models still appear in interviews and small projects. **k-nearest neighbours** predicts from the closest training points, **support vector machines** find the widest-margin boundary and use kernels for curved boundaries, and **Naive Bayes** applies Bayes' theorem assuming independent features, which works well for text. Know when each fits and what to tune.",
      pts: [
        'kNN stores the training set; prediction is slow on large data and needs scaled features.',
        'SVM: C trades margin width against training errors; the RBF kernel gives non-linear boundaries.',
        'Naive Bayes is fast and strong for word-count text features despite its independence assumption.',
      ],
      learn: [
        'kNN: choose k by cross-validation; small k overfits, large k oversmooths; scale features first',
        'Distance metrics: Euclidean, Manhattan and cosine; the curse of dimensionality weakens distances',
        'Linear SVM: maximum-margin hyperplane, support vectors, hinge loss; C controls regularisation',
        'Kernel SVM: RBF kernel with gamma; large gamma gives wiggly boundaries that can overfit',
        'Naive Bayes: MultinomialNB for word counts, GaussianNB for continuous features; alpha smoothing',
        'Text classification: CountVectorizer or TfidfVectorizer followed by MultinomialNB or LinearSVC',
      ],
      tasks: [
        {
          key: 'practice-spam-classifier',
          kind: 'practice',
          title:
            'Build a spam classifier on the SMS spam collection with TfidfVectorizer and compare MultinomialNB with LinearSVC by F1',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'An RBF SVM fits training data perfectly but validates poorly. Which change helps most?',
          options: [
            'Increase gamma and C',
            'Remove feature scaling',
            'Switch to k = 1 nearest neighbour',
            'Decrease gamma and C',
          ],
          answer: 3,
          why: 'Lower gamma smooths the kernel and lower C allows more margin violations, both reducing overfitting.',
        },
        {
          q: 'Why is kNN slow at prediction time on a large dataset?',
          options: [
            'It retrains for every query',
            'It must compare the query with many stored training points',
            'It uses gradient descent',
            'It needs a GPU',
          ],
          answer: 1,
          why: 'kNN has no compact learned model: each prediction searches the stored training data for the nearest neighbours.',
        },
      ],
    },
  ],

  // ── Deep learning (40h) ─────────────────────────────────────────────────
  'deep-learning': [
    {
      key: 'deep-learning',
      title: 'Neural networks: neurons, layers and activations',
      min: 35,
      sum: 'A neural network stacks **layers**, each a linear transform followed by a non-linear **activation**. Without activations any stack of layers collapses into one linear model. The output layer and loss depend on the task: a single linear output with MSE for regression, logits with cross-entropy for classification.',
      pts: [
        'A dense layer computes activation(W x + b); W has shape (out_features, in_features) in PyTorch.',
        'Without non-linear activations, many layers are equivalent to one linear layer.',
        'ReLU is the default hidden activation; sigmoid and tanh saturate and pass small gradients.',
        'Softmax turns logits into class probabilities that sum to 1.',
      ],
      learn: [
        'Perceptron and neuron: weighted sum plus bias, then an activation; a layer is many neurons in parallel',
        'Multilayer perceptron: input, hidden and output layers; width = neurons per layer, depth = layers',
        'Activations: ReLU, Leaky ReLU, GELU, sigmoid and tanh; know their shapes and output ranges',
        'Why non-linearity: composing linear maps gives a linear map; activations let networks fit curves',
        'Output layers: linear for regression, one logit with sigmoid for binary, k logits with softmax',
        'Losses: MSE for regression, binary cross-entropy, categorical cross-entropy for multiclass',
        'Parameter count: a dense layer from n to m units has n × m weights plus m biases',
      ],
      tasks: [
        {
          key: 'practice-forward-pass-numpy',
          kind: 'practice',
          title:
            'Write the forward pass of a 2-layer MLP (ReLU hidden layer, softmax output) in NumPy for a batch of 8 inputs',
          minutes: 35,
        },
      ],
      quiz: [
        {
          q: 'How many parameters does a dense layer from 784 inputs to 128 outputs have, including biases?',
          options: ['100,352', '100,480', '912', '128'],
          answer: 1,
          why: '784 × 128 = 100,352 weights plus 128 biases gives 100,480 parameters.',
        },
        {
          q: 'What happens if you remove every activation from a 5-layer network?',
          options: [
            'It becomes equivalent to a single linear layer',
            'It trains faster and fits curves better',
            'It can no longer be trained',
            'It becomes a decision tree',
          ],
          answer: 0,
          why: 'A product of linear maps is itself linear, so the whole stack collapses into one linear transformation.',
        },
      ],
    },
    {
      key: 'deep-learning-backprop',
      title: 'Backpropagation and computational graphs',
      min: 35,
      sum: '**Backpropagation** computes the gradient of the loss with respect to every weight by applying the chain rule backwards through the **computational graph**. The forward pass stores intermediate values and the backward pass multiplies local derivatives from the loss to the inputs. Products of many small derivatives cause **vanishing gradients**, which shaped modern choices like ReLU and residual connections.',
      pts: [
        'Forward pass computes and caches values; backward pass applies the chain rule from the loss down.',
        'Each node only needs its local derivative; gradients are multiplied along paths and summed at joins.',
        'For softmax with cross-entropy, the gradient on the logits is simply p − y.',
      ],
      learn: [
        'Computational graph: nodes are operations, edges carry tensors; draw one for L = (w·x + b − y)²',
        'Forward pass: compute outputs and cache inputs needed for the derivatives',
        'Backward pass: start with dL/dL = 1 and multiply by local derivatives node by node',
        'Gradient at a branch: when a value feeds several nodes, add the gradients flowing back from each',
        'Dense layer gradients: dL/dW = δ xᵀ, dL/db = δ, dL/dx = Wᵀ δ where δ is the upstream gradient',
        'Softmax + cross-entropy: gradient with respect to the logits is p − y (predicted minus one-hot)',
        'Vanishing and exploding gradients: long chains of small or large factors; gradient clipping helps',
      ],
      tasks: [
        {
          key: 'build-micrograd-style',
          kind: 'build',
          title:
            'Build a tiny scalar autograd class in Python (add, multiply, ReLU, backward) and train a 2-layer net on XOR with it',
          minutes: 60,
        },
      ],
      quiz: [
        {
          q: 'In a computational graph, a value x feeds two later nodes. How is dL/dx computed?',
          options: [
            'Take the larger of the two gradients',
            'Multiply the two gradients',
            'Sum the gradients from both paths',
            'Use only the first path',
          ],
          answer: 2,
          why: 'By the multivariable chain rule, contributions from every path that uses x are added.',
        },
        {
          q: 'Why do deep networks with sigmoid activations often train slowly in early layers?',
          options: [
            'Sigmoid has no derivative',
            'Sigmoid derivatives are at most 0.25, so gradients shrink layer by layer',
            'Sigmoid outputs are negative',
            'Sigmoid doubles the learning rate',
          ],
          answer: 1,
          why: 'Multiplying many factors no larger than 0.25 makes gradients vanish before they reach the early layers.',
        },
      ],
    },
    {
      key: 'deep-learning-pytorch',
      title: 'PyTorch tensors, autograd and nn.Module',
      min: 40,
      sum: 'PyTorch represents data and weights as **tensors** that can live on a CPU or GPU. Setting `requires_grad=True` makes **autograd** record operations so `loss.backward()` fills in `.grad` for every parameter. Models are classes that subclass `nn.Module`, define layers in `__init__` and the computation in `forward`.',
      pts: [
        'Tensors and models must be on the same device; move both with .to(device).',
        'loss.backward() accumulates into .grad; it adds to old gradients rather than replacing them.',
        'Wrap inference in torch.no_grad() (or torch.inference_mode()) to skip graph building.',
        'Layers assigned as attributes in __init__ are registered, so model.parameters() finds them.',
      ],
      learn: [
        'Tensors: torch.tensor, zeros, randn, dtype (float32, int64), .shape, reshape and view, indexing',
        'Devices: torch.cuda.is_available(), device = "cuda" or "cpu", tensor.to(device), .cpu().numpy()',
        'Autograd: requires_grad=True, loss.backward(), reading .grad, and why .detach() stops tracking',
        'nn.Module: subclass it, create nn.Linear and activation layers in __init__, compute in forward',
        'Sequential and parameters: nn.Sequential for simple stacks; model.parameters() lists trainable weights',
        'Common shape bugs: batch dimension first, (N, features) for nn.Linear; check shapes with print',
        'Evaluation mode: torch.no_grad() or inference_mode() skip gradients; model.eval() vs model.train()',
      ],
      tasks: [
        {
          key: 'practice-autograd-check',
          kind: 'practice',
          title:
            'Use PyTorch autograd to compute the gradient of a small MSE loss and check it against your NumPy gradient',
          minutes: 30,
        },
        {
          key: 'practice-mlp-module',
          kind: 'practice',
          title:
            'Write an nn.Module MLP for 784-pixel inputs and 10 classes, pass a random batch through it and print every output shape',
          minutes: 25,
        },
      ],
      quiz: [
        {
          q: "You call loss.backward() twice without clearing gradients. What is in each parameter's .grad?",
          options: ['Only the second gradient', 'Zero', 'An error is always raised', 'The sum of both gradients'],
          answer: 3,
          why: 'PyTorch accumulates gradients into .grad, so without zeroing they add up across backward calls.',
        },
        {
          q: 'Your model is on the GPU but the input batch is on the CPU. What happens on the forward pass?',
          options: [
            'PyTorch raises a device mismatch error',
            'It runs on the CPU silently',
            'It runs on the GPU silently',
            'The output is all zeros',
          ],
          answer: 0,
          why: 'Operations need all tensors on the same device; PyTorch raises an error rather than moving data for you.',
        },
      ],
    },
    {
      key: 'deep-learning-training-loop',
      title: 'The training loop: data loaders, losses and optimisers',
      min: 40,
      sum: 'Training in PyTorch is a loop you write yourself: for each mini-batch from a **DataLoader**, run the forward pass, compute the loss, call `zero_grad()`, `backward()` and `step()`. After each epoch, evaluate on validation data in eval mode without gradients. Track both losses to see when the model starts overfitting.',
      pts: [
        'Per batch: optimizer.zero_grad(), outputs = model(x), loss = loss_fn(outputs, y), loss.backward(), optimizer.step().',
        'nn.CrossEntropyLoss expects raw logits and integer class labels; do not apply softmax first.',
        'Shuffle the training loader, not the validation loader.',
        'Switch to model.eval() and torch.no_grad() for validation, then back to model.train().',
      ],
      learn: [
        'Dataset and DataLoader: __len__ and __getitem__; batch_size, shuffle=True for training, num_workers',
        'torchvision datasets and transforms: load MNIST or Fashion-MNIST with ToTensor and Normalize',
        'Loss functions: nn.CrossEntropyLoss (logits, int labels), nn.BCEWithLogitsLoss, nn.MSELoss',
        'Optimisers: torch.optim.SGD with momentum and AdamW; learning rate and weight_decay arguments',
        'Loop order: zero_grad, forward, loss, backward, step; log the average loss per epoch',
        'Validation loop: model.eval(), torch.no_grad(), compute accuracy with argmax over logits',
        'Saving: torch.save(model.state_dict(), path); load with model.load_state_dict(torch.load(path))',
      ],
      tasks: [
        {
          key: 'build-mnist-mlp',
          kind: 'build',
          title:
            'Train an MLP on Fashion-MNIST with a train/validation loop, plot both loss curves and save the best weights',
          minutes: 60,
        },
      ],
      quiz: [
        {
          q: 'Which order of calls is correct inside a standard PyTorch training step?',
          options: [
            'backward, zero_grad, forward, step',
            'forward, step, backward, zero_grad',
            'zero_grad, forward, loss, backward, step',
            'step, forward, loss, backward',
          ],
          answer: 2,
          why: 'Clear old gradients, compute the loss, backpropagate to fill .grad, then let the optimiser update the weights.',
        },
        {
          q: 'You apply softmax to the outputs and then pass them to nn.CrossEntropyLoss. What is the issue?',
          options: [
            'Nothing, this is required',
            'CrossEntropyLoss already applies log-softmax, so softmax is applied twice',
            'CrossEntropyLoss needs one-hot float labels',
            'Softmax makes the loss negative',
          ],
          answer: 1,
          why: 'nn.CrossEntropyLoss combines log-softmax and negative log-likelihood, so it expects raw logits.',
        },
      ],
    },
    {
      key: 'deep-learning-regularisation',
      title: 'Training well: initialisation, normalisation, dropout',
      min: 40,
      sum: 'Getting a network to train well is mostly about a handful of tools. Good **initialisation** and **batch or layer normalisation** keep activations in a healthy range, **dropout**, weight decay, augmentation and **early stopping** fight overfitting, and **learning rate schedules** help convergence. Debug by first overfitting a tiny batch, then regularise.',
      pts: [
        'First check the model can overfit a single small batch; if it cannot, there is a bug.',
        'Dropout and BatchNorm behave differently in train and eval mode; always call model.eval() to evaluate.',
        'AdamW applies weight decay correctly for Adam; it is a strong default optimiser.',
        'Stop training when validation loss stops improving and keep the best checkpoint.',
      ],
      learn: [
        'Initialisation: He (Kaiming) for ReLU, Xavier (Glorot) for tanh; PyTorch layers have sensible defaults',
        'BatchNorm: normalises over the batch, uses running statistics in eval mode; LayerNorm normalises per example',
        'Dropout: randomly zeroes activations with probability p during training only; nn.Dropout(p=0.5)',
        'Weight decay: L2-style penalty that shrinks weights; set weight_decay in AdamW',
        'Early stopping: track the best validation loss, stop after a patience of a few epochs without gain',
        'Learning rate schedules: StepLR, CosineAnnealingLR and OneCycleLR; warm-up for large models',
        'Debugging recipe: overfit one batch, check the initial loss (about ln k for k classes), watch gradients',
      ],
      tasks: [
        {
          key: 'practice-overfit-one-batch',
          kind: 'practice',
          title:
            'Overfit one batch of 32 Fashion-MNIST images to near-zero loss, then add dropout and compare validation curves',
          minutes: 40,
        },
        {
          key: 'practice-lr-schedule',
          kind: 'practice',
          title:
            'Train the same model with a constant learning rate and with CosineAnnealingLR and compare final validation accuracy',
          minutes: 30,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'Validation accuracy changes every time you evaluate the same trained model on the same data. What is the likely cause?',
          options: [
            'The model is still in train mode, so dropout is active',
            'The learning rate is too low',
            'The validation set is shuffled',
            'Weight decay is too high',
          ],
          answer: 0,
          why: 'In train mode dropout randomly zeroes units, giving different outputs each run; call model.eval() before evaluating.',
        },
        {
          q: 'A freshly initialised 10-class classifier starts with a loss of about 2.3. What does that suggest?',
          options: [
            'The labels are wrong',
            'The model has already overfitted',
            'The learning rate is too high',
            'Initialisation is sensible: ln(10) ≈ 2.3 means near-uniform predictions',
          ],
          answer: 3,
          why: 'With uniform predictions over 10 classes, cross-entropy is −ln(1/10) ≈ 2.30, the expected starting value.',
        },
      ],
    },
    {
      key: 'deep-learning-cnns',
      title: 'Convolutional neural networks',
      depth: 'standard',
      min: 40,
      sum: 'A **convolution** slides small learned filters over an image, so the same weights detect a pattern anywhere. Stacking convolutions with **pooling** builds features from edges to textures to object parts while keeping the parameter count low. Know how kernel size, stride and padding change the output shape, because shape errors are the most common CNN bug.',
      pts: [
        'Output size per side = (W − K + 2P) / S + 1 for input W, kernel K, padding P, stride S.',
        'A Conv2d layer has K × K × C_in × C_out weights plus C_out biases, independent of image size.',
        'PyTorch images are (N, C, H, W): batch, channels, height, width.',
      ],
      learn: [
        'Convolution: a K×K filter slides over the input, computing dot products; weights are shared',
        'Channels: each filter spans all input channels and produces one output feature map',
        'Stride and padding: output = (W − K + 2P)/S + 1; padding="same" keeps the size with stride 1',
        'Pooling: MaxPool2d(2) halves height and width; global average pooling before the classifier head',
        'Receptive field: deeper layers see larger regions of the input image',
        'Conv2d in PyTorch: nn.Conv2d(in_channels, out_channels, kernel_size, stride, padding) on (N, C, H, W)',
        'A small CNN: [Conv-BatchNorm-ReLU-Pool] × 2 or 3, then flatten or pool, then a Linear head',
      ],
      tasks: [
        {
          key: 'build-cifar-cnn',
          kind: 'build',
          title:
            'Train a 3-block CNN on CIFAR-10 in PyTorch, report test accuracy and compare its parameter count with your MLP',
          minutes: 60,
        },
      ],
      quiz: [
        {
          q: 'A 32×32 input passes through a 3×3 convolution with stride 1 and padding 0. What is the output height and width?',
          options: ['32×32', '29×29', '30×30', '16×16'],
          answer: 2,
          why: '(32 − 3 + 0) / 1 + 1 = 30, so the output is 30×30.',
        },
        {
          q: 'How many weights (excluding biases) does nn.Conv2d(3, 16, kernel_size=3) have?',
          options: ['48', '432', '144', '27'],
          answer: 1,
          why: 'Each of the 16 filters is 3 × 3 × 3 = 27 weights, and 27 × 16 = 432.',
        },
      ],
    },
    {
      key: 'deep-learning-sequences',
      title: 'Sequence models: embeddings, RNNs, LSTMs and attention',
      depth: 'standard',
      min: 40,
      sum: 'Text and time series arrive as **sequences**. Tokens become dense vectors via an **embedding** layer, and **RNNs** read a sequence step by step while carrying a hidden state. **LSTMs** and GRUs add gates to keep information over longer spans. **Attention** lets every position look directly at every other one, which is why transformers replaced RNNs for most language work.',
      pts: [
        'nn.Embedding maps integer token IDs to learned vectors; it is a trainable lookup table.',
        'Plain RNNs struggle with long-range dependencies because of vanishing gradients.',
        'LSTM gates (input, forget, output) control what the cell state keeps or discards.',
        'Attention weights are softmax(QKᵀ / √d) and mix the value vectors.',
      ],
      learn: [
        'Tokenisation basics: map words or subwords to integer IDs; pad sequences to a fixed batch length',
        'Embeddings: nn.Embedding(vocab_size, dim); similar tokens end up with similar vectors',
        'RNN: h_t = tanh(W x_t + U h_(t−1) + b); same weights at every time step',
        'LSTM and GRU: gates and a cell state; nn.LSTM(batch_first=True) input shape (N, T, features)',
        'Sequence tasks: many-to-one (sentiment), many-to-many (tagging), sequence-to-sequence (translation)',
        'Scaled dot-product attention: softmax(QKᵀ/√d)V; queries, keys and values are learned projections',
        'Why transformers won: attention runs in parallel over positions and links distant tokens directly',
      ],
      tasks: [
        {
          key: 'build-lstm-sentiment',
          kind: 'build',
          title:
            'Train an embedding + LSTM sentiment classifier on the IMDB movie reviews dataset and report validation accuracy',
          minutes: 60,
        },
        {
          key: 'practice-attention-numpy',
          kind: 'practice',
          title:
            'Implement scaled dot-product attention for a 4-token toy sequence in NumPy and check each attention row sums to 1',
          minutes: 25,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'What is the main advantage of an LSTM over a plain RNN?',
          options: [
            'It has no parameters',
            'It does not need embeddings',
            'Its gates help keep information over long sequences',
            'It processes all time steps in parallel',
          ],
          answer: 2,
          why: 'Gated cell states let gradients flow over many steps, easing the vanishing-gradient problem of plain RNNs.',
        },
        {
          q: 'In scaled dot-product attention, why divide QKᵀ by √d?',
          options: [
            'To keep scores from growing with dimension and saturating the softmax',
            'To make the output a probability',
            'To reduce the number of parameters',
            'To make attention causal',
          ],
          answer: 0,
          why: 'Dot products grow with dimension d; scaling keeps the softmax out of its flat, small-gradient regions.',
        },
      ],
    },
    {
      key: 'deep-learning-efficient-training',
      title: 'GPU training, mixed precision and checkpoints',
      depth: 'optional',
      min: 35,
      sum: 'Real projects train for hours, so efficiency and robustness matter. Keep the GPU busy with a good DataLoader, use **mixed precision** to cut memory and speed up maths, and try `torch.compile` in PyTorch 2. Save full **checkpoints** (model, optimiser, epoch) so you can resume, and fix random seeds so experiments are reproducible.',
      pts: [
        'torch.autocast with bfloat16 or float16 runs most maths in lower precision; float16 needs a GradScaler.',
        'If the GPU runs out of memory, lower the batch size or use gradient accumulation.',
        'A checkpoint saves model and optimiser state_dicts plus the epoch, so training can resume.',
      ],
      learn: [
        'GPU utilisation: watch nvidia-smi; raise num_workers and set pin_memory=True if the GPU waits for data',
        'Mixed precision: torch.autocast(device_type="cuda", dtype=torch.bfloat16); torch.amp.GradScaler for float16',
        'torch.compile(model): compiles the model graph for speed; check correctness and time it',
        'Gradient accumulation: call step() every k batches to mimic a batch k times larger',
        'Gradient clipping: torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0)',
        'Checkpoints: save model, optimiser and scheduler state_dicts and the epoch; resume from them',
        'Reproducibility: torch.manual_seed, seeds for NumPy and Python random, and log every hyperparameter',
      ],
      tasks: [
        {
          key: 'practice-amp-checkpoint',
          kind: 'practice',
          title:
            'Add autocast mixed precision and resumable checkpoints to your CIFAR-10 CNN, then time one epoch with and without them',
          minutes: 45,
        },
      ],
      quiz: [
        {
          q: 'Training crashes with a CUDA out-of-memory error. Which change keeps the effective batch size the same?',
          options: [
            'Double the learning rate',
            'Halve the batch size and accumulate gradients over 2 steps',
            'Remove the validation loop',
            'Switch to float64',
          ],
          answer: 1,
          why: 'Gradient accumulation sums gradients over smaller batches before one optimiser step, matching the larger batch.',
        },
        {
          q: 'What must a checkpoint include to resume training exactly where it stopped?',
          options: [
            'Only the model weights',
            'Only the training data',
            'The final validation accuracy',
            'Model and optimiser state_dicts and the epoch number',
          ],
          answer: 3,
          why: 'Optimisers such as AdamW keep running statistics; without them and the epoch, resumed training behaves differently.',
        },
      ],
    },
  ],

  // ── Computer vision (20h) ───────────────────────────────────────────────
  'computer-vision': [
    {
      key: 'computer-vision',
      title: 'Images as arrays and classic image processing',
      min: 35,
      sum: 'A digital image is an array of pixel values: height × width × channels, usually 8-bit integers from 0 to 255. Before deep learning, vision used hand-made operations such as resizing, blurring, thresholding and edge detection, and these remain useful for preprocessing. **OpenCV** loads images in **BGR** order while most other libraries use RGB, a frequent source of bugs.',
      pts: [
        'OpenCV and NumPy use (H, W, C); PyTorch models expect (C, H, W) floats.',
        'cv2.imread returns BGR; convert with cv2.cvtColor(img, cv2.COLOR_BGR2RGB).',
        'Convolution with a small kernel is the core of blurring, sharpening and edge detection.',
      ],
      learn: [
        'Pixels and channels: grayscale (H, W), colour (H, W, 3); uint8 values 0 to 255',
        'Colour spaces: RGB vs BGR in OpenCV; HSV makes colour-based masking easier',
        'Basic operations: crop by array slicing, cv2.resize with interpolation, rotate and flip',
        'Filtering: Gaussian blur to remove noise; kernels are small matrices convolved with the image',
        'Thresholding and masks: cv2.threshold and Otsu method; combine masks with bitwise operations',
        'Edges and contours: cv2.Canny for edges, cv2.findContours for object outlines and bounding boxes',
        'Converting for models: to float, scale to 0–1, normalise, transpose to (C, H, W)',
      ],
      tasks: [
        {
          key: 'practice-opencv-basics',
          kind: 'practice',
          title:
            'Load a photo with OpenCV, fix the BGR order, blur it, find edges with Canny and draw the largest contours',
          minutes: 35,
        },
      ],
      quiz: [
        {
          q: 'An image loaded with cv2.imread and shown with matplotlib looks blue-tinted. Why?',
          options: [
            'The image is corrupted',
            'OpenCV stores channels as BGR, matplotlib expects RGB',
            'matplotlib cannot show uint8 images',
            'The image is grayscale',
          ],
          answer: 1,
          why: 'OpenCV loads channels in BGR order; swapping red and blue gives the tint until you convert to RGB.',
        },
        {
          q: 'A NumPy image has shape (224, 224, 3). What shape does a PyTorch CNN expect for a batch of one?',
          options: ['(224, 224, 3)', '(3, 224, 224)', '(1, 224, 224, 3)', '(1, 3, 224, 224)'],
          answer: 3,
          why: 'PyTorch uses (N, C, H, W): add a batch dimension and move channels first.',
        },
      ],
    },
    {
      key: 'computer-vision-architectures',
      title: 'Image classification and CNN architectures',
      min: 35,
      sum: 'Image classification assigns one label per image. Modern CNNs follow a few ideas: **VGG** showed that stacks of small 3×3 convolutions work well, **ResNet** added **skip connections** so very deep networks train, and efficient families such as MobileNet and EfficientNet trade a little accuracy for speed on phones. Know the ideas, and use pretrained implementations from torchvision rather than writing them.',
      pts: [
        'Residual block: output = F(x) + x, which lets gradients flow through very deep networks.',
        'Depthwise separable convolutions make MobileNet-style models much cheaper to run.',
        'Report top-1 accuracy on a held-out set and read the confusion matrix for confused classes.',
      ],
      learn: [
        'Classification pipeline: images, labels, train/val/test split, CNN, softmax over classes',
        'Stacks of 3×3 convolutions: two 3×3 layers see a 5×5 region with fewer weights than one 5×5',
        'ResNet: residual blocks with skip connections and BatchNorm; ResNet-18 and ResNet-50 are common',
        'Efficient models: depthwise separable convolutions (MobileNet) and compound scaling (EfficientNet)',
        'torchvision.models: load an architecture by name, inspect its layers and the final fc or classifier',
        'Evaluation: top-1 and top-5 accuracy, per-class accuracy and a confusion matrix of misclassified images',
      ],
      tasks: [
        {
          key: 'practice-resnet-inspect',
          kind: 'practice',
          title:
            "Load ResNet-18 from torchvision, count its parameters and trace each stage's output shape for a 224×224 input",
          minutes: 30,
        },
        {
          key: 'practice-error-gallery',
          kind: 'practice',
          title:
            'Show a grid of the 16 most confidently misclassified CIFAR-10 test images from your CNN and note any pattern',
          minutes: 25,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'What problem do ResNet skip connections mainly address?',
          options: [
            'They make models smaller',
            'They remove the need for labels',
            'Training very deep networks, where gradients would otherwise degrade',
            'They make convolutions faster',
          ],
          answer: 2,
          why: 'Adding the input to the block output gives gradients a direct path, so networks with many layers still train.',
        },
        {
          q: 'Why do architectures stack two 3×3 convolutions instead of one 5×5?',
          options: [
            'Same receptive field with fewer weights and an extra non-linearity',
            'It is required by PyTorch',
            'It removes the need for padding',
            'It produces larger feature maps',
          ],
          answer: 0,
          why: 'Two 3×3 layers cover a 5×5 region with 18 weights per channel pair instead of 25, plus an extra activation.',
        },
      ],
    },
    {
      key: 'computer-vision-transfer-learning',
      title: 'Transfer learning and data augmentation',
      min: 40,
      sum: 'With a few thousand images or fewer, start from a model **pretrained** on ImageNet instead of training from scratch. Replace the final layer, train only the new head first (**feature extraction**), then optionally unfreeze deeper layers with a small learning rate (**fine-tuning**). **Data augmentation** adds random flips, crops and colour changes to training images so the model generalises.',
      pts: [
        'Use the same resize and normalisation the pretrained weights were trained with.',
        'Freeze the backbone with requires_grad = False, train the new head, then fine-tune with a lower learning rate.',
        'Augment only the training set; validation and test use a fixed resize and centre crop.',
        'Choose augmentations that keep the label true: no vertical flips for digits or road signs.',
      ],
      learn: [
        'Why transfer works: early layers learn generic edges and textures that suit most photos',
        'Loading weights: models.resnet18(weights=ResNet18_Weights.DEFAULT) and weights.transforms()',
        'Replacing the head: model.fc = nn.Linear(model.fc.in_features, num_classes)',
        'Feature extraction vs fine-tuning: freeze all but the head, then unfreeze later layers at a lower LR',
        'Augmentation with torchvision.transforms.v2: RandomResizedCrop, RandomHorizontalFlip, ColorJitter',
        'ImageFolder: one sub-folder per class for train and val; DataLoader with shuffle for training only',
        'Signs of trouble: validation far below training means more augmentation or less unfreezing',
      ],
      tasks: [
        {
          key: 'build-transfer-classifier',
          kind: 'build',
          title: 'Fine-tune a pretrained ResNet-18 on the Oxford-IIIT Pet dataset and report validation accuracy',
          minutes: 60,
        },
      ],
      quiz: [
        {
          q: 'You have 800 labelled X-ray images. What is the best starting point?',
          options: [
            'Train a large CNN from random weights',
            'Use k-means on raw pixels',
            'Fine-tune a pretrained CNN with augmentation',
            'Train an MLP on flattened pixels',
          ],
          answer: 2,
          why: 'Pretrained features plus augmentation make good use of small datasets; training from scratch would overfit.',
        },
        {
          q: 'Which augmentation is a bad idea for classifying handwritten digits?',
          options: [
            'Small random rotations',
            'Random vertical or horizontal flips',
            'Slight random shifts',
            'Small changes in brightness',
          ],
          answer: 1,
          why: 'Flips change the meaning of some digits (a flipped 6 can look like a 9), so the label may no longer be true.',
        },
      ],
    },
    {
      key: 'computer-vision-detection',
      title: 'Object detection: boxes, IoU, NMS and YOLO',
      min: 40,
      sum: '**Object detection** finds every object in an image and returns a class and a **bounding box** for each. Boxes are compared with **IoU** (intersection over union), duplicate predictions are removed with **non-maximum suppression**, and detectors are scored with **mAP**. Two-stage detectors such as Faster R-CNN propose regions first; single-stage detectors such as the YOLO family predict boxes in one pass and suit real-time use.',
      pts: [
        'IoU = area of overlap / area of union; 0 means no overlap, 1 means identical boxes.',
        'NMS keeps the highest-scoring box and drops others that overlap it above an IoU threshold.',
        'mAP averages precision over recall levels and classes, at one or several IoU thresholds.',
        'Single-stage detectors trade a little accuracy for much faster inference.',
      ],
      learn: [
        'Box formats: (x_min, y_min, x_max, y_max) vs (x_center, y_center, width, height); convert carefully',
        'IoU: compute intersection and union areas by hand for two boxes; used for matching and evaluation',
        'Non-maximum suppression: sort by score, keep the best, drop overlaps above IoU 0.5; torchvision.ops.nms',
        'Two-stage vs single-stage: region proposals then classification (Faster R-CNN) vs one pass (YOLO)',
        'Anchors and anchor-free heads: predicting offsets from reference boxes vs predicting centres directly',
        'Metrics: precision and recall at an IoU threshold, AP per class, mAP@0.5 and mAP@0.5:0.95',
        'Annotations: COCO JSON and YOLO text formats; label consistently and keep a held-out test set',
      ],
      tasks: [
        {
          key: 'practice-iou-nms',
          kind: 'practice',
          title:
            'Write IoU and NMS functions from scratch in NumPy and check them against torchvision.ops.box_iou and nms',
          minutes: 35,
        },
        {
          key: 'build-pretrained-detector',
          kind: 'build',
          title:
            'Run a COCO-pretrained Faster R-CNN from torchvision on five of your photos and draw labelled boxes with scores',
          minutes: 30,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'Box A is 10×10 and box B is 10×10; they overlap in a 5×10 region. What is the IoU?',
          options: ['0.5', '0.25', '0.33', '0.67'],
          answer: 2,
          why: 'Intersection = 50, union = 100 + 100 − 50 = 150, so IoU = 50 / 150 ≈ 0.33.',
        },
        {
          q: 'A detector outputs three heavily overlapping boxes around one car. Which step fixes this?',
          options: [
            'Non-maximum suppression',
            'Data augmentation',
            'Lowering the score threshold',
            'Batch normalisation',
          ],
          answer: 0,
          why: 'NMS keeps the highest-scoring box and removes others that overlap it beyond an IoU threshold.',
        },
      ],
    },
    {
      key: 'computer-vision-segmentation',
      title: 'Semantic and instance segmentation',
      depth: 'standard',
      min: 35,
      sum: '**Segmentation** labels every pixel. **Semantic segmentation** gives each pixel a class (road, car, sky), while **instance segmentation** also separates individual objects (car 1, car 2). Encoder-decoder networks such as **U-Net** downsample to capture context and upsample with skip connections to recover detail; Mask R-CNN adds a mask head to a detector.',
      pts: [
        'Semantic segmentation ignores which object a pixel belongs to; instance segmentation does not.',
        'U-Net skip connections pass fine detail from the encoder to the decoder.',
        'Evaluate masks with IoU (Jaccard) or Dice; pixel accuracy misleads when the background dominates.',
      ],
      learn: [
        'Task types: semantic, instance and panoptic segmentation; output is a mask of shape (H, W)',
        'Encoder-decoder: downsample for context, upsample with transposed convolutions or interpolation',
        'U-Net: symmetric encoder and decoder with skip connections; strong on medical and satellite images',
        'Instance segmentation: Mask R-CNN predicts a box, a class and a per-object mask',
        'Losses: per-pixel cross-entropy, Dice loss, or both for small foreground regions',
        'Metrics: mean IoU across classes and the Dice coefficient = 2|A∩B| / (|A| + |B|)',
        'Augmenting masks: apply the same geometric transform to image and mask; never colour-jitter the mask',
      ],
      tasks: [
        {
          key: 'build-unet-pets',
          kind: 'build',
          title:
            'Train a small U-Net on the Oxford-IIIT Pet foreground masks and report mean IoU on the validation split',
          minutes: 60,
        },
      ],
      quiz: [
        {
          q: 'You need to count individual people in a crowd photo with a pixel mask for each. Which task is this?',
          options: ['Image classification', 'Semantic segmentation', 'Image captioning', 'Instance segmentation'],
          answer: 3,
          why: 'Instance segmentation separates each object of the same class into its own mask, so people can be counted.',
        },
        {
          q: 'Background is 95% of pixels. Why is pixel accuracy a poor metric here?',
          options: [
            'It cannot be computed for masks',
            'Predicting background everywhere already scores 95%',
            'It is always lower than IoU',
            'It needs bounding boxes',
          ],
          answer: 1,
          why: 'An empty prediction gets 95% pixel accuracy while finding nothing; IoU or Dice on the foreground expose this.',
        },
      ],
    },
    {
      key: 'computer-vision-vit-foundation',
      title: 'Vision transformers and foundation models',
      depth: 'optional',
      min: 35,
      sum: 'A **vision transformer (ViT)** cuts an image into fixed-size patches, embeds each patch as a token and runs a standard transformer over them. Pretrained at scale, ViTs match or beat CNNs. **Foundation models** reuse this idea: CLIP learns a shared image-text embedding for zero-shot classification and search, and promptable models such as Segment Anything produce masks from a point or box.',
      pts: [
        'ViT: image → patches (for example 16×16) → linear embeddings + position embeddings → transformer.',
        'ViTs have weaker built-in image assumptions than CNNs, so they need large pretraining or strong augmentation.',
        'CLIP scores images against text prompts, enabling classification without task-specific training.',
      ],
      learn: [
        'Patch embedding: a 224×224 image in 16×16 patches gives 196 tokens plus a class token',
        'Position embeddings: tell the transformer where each patch came from',
        'CNN vs ViT: convolutions build in locality; ViTs learn it from data and scale well with pretraining',
        'CLIP: contrastive training on image-caption pairs; zero-shot classification with "a photo of a {label}"',
        'Segment Anything style models: promptable segmentation from points, boxes or a rough mask',
        'Using pretrained ViTs: timm or torchvision vit_b_16 weights; fine-tune the head as in transfer learning',
      ],
      tasks: [
        {
          key: 'practice-clip-zero-shot',
          kind: 'practice',
          title:
            'Use a pretrained CLIP model to classify 20 of your own photos zero-shot with five text labels and note its mistakes',
          minutes: 35,
        },
        {
          key: 'practice-vit-finetune',
          kind: 'practice',
          title:
            'Fine-tune a pretrained ViT-B/16 head on CIFAR-10 and compare accuracy and training time with your ResNet-18',
          minutes: 50,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'How does a vision transformer turn an image into tokens?',
          options: [
            'One token per pixel',
            'It applies OCR first',
            'It splits the image into fixed-size patches and embeds each one',
            'It uses edge detection to find objects',
          ],
          answer: 2,
          why: 'ViTs cut the image into patches (for example 16×16), flatten and linearly embed each as a token.',
        },
        {
          q: 'What lets CLIP classify images into labels it was never explicitly trained on?',
          options: [
            'It compares image embeddings with text embeddings of label prompts',
            'It retrains on each new label automatically',
            'It uses k-means on pixels',
            'It stores every ImageNet image',
          ],
          answer: 0,
          why: 'CLIP embeds images and text in one space; the label prompt whose text embedding is closest to the image wins.',
        },
      ],
    },
  ],
};
