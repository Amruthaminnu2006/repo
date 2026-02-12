export interface MLExample {
    title: string;
    description: string;
    code: string;
    library: 'scikit-learn' | 'tensorflow' | 'pytorch';
}

export interface MLTopic {
    id: string;
    title: string;
    category: string;
    explanation: string;
    mathIntuition: string;
    useCases: string[];
    intuition: string;
    summary: string[];
    visualId: string;
    recommendedNext: string[];
    examples: MLExample[];
}

export const ML_TOPICS: MLTopic[] = [
    {
        id: 'ml-basics',
        title: 'Machine Learning Basics',
        category: 'Foundations',
        explanation: 'Machine Learning is a subset of AI that focuses on building systems that learn from data to improve their performance on a specific task without being explicitly programmed.',
        mathIntuition: 'At its heart, ML is about finding a function f(x) that maps input x to output y with minimum error. We use an "objective function" (Loss) and optimization (like Calculus) to find the best parameters.',
        useCases: [
            'Spam detection in emails',
            'Product recommendations (Amazon/Netflix)',
            'Early disease diagnosis'
        ],
        intuition: 'Think of ML as a student learning from past exam papers. Instead of memorizing answers, the student finds patterns to solve new, unseen problems.',
        summary: [
            'Learn from data patterns',
            'No explicit programming required',
            'Focuses on prediction and decision making'
        ],
        visualId: 'training-flow',
        recommendedNext: ['supervised-learning'],
        examples: [
            {
                title: 'Simple Data Loading',
                description: 'Loading a dataset using Pandas.',
                library: 'scikit-learn',
                code: `import pandas as pd
from sklearn.datasets import load_iris

# Load the classic Iris dataset
iris = load_iris()
df = pd.DataFrame(data=iris.data, columns=iris.feature_names)
print(df.head())`
            }
        ]
    },
    {
        id: 'supervised-learning',
        title: 'Supervised Learning',
        category: 'Learning Paradigms',
        explanation: 'Supervised Learning uses labeled datasets to train algorithms that classify data or predict outcomes accurately. The model "learns" the mapping from inputs to outputs.',
        mathIntuition: 'The model learns a set of weights W and bias b such that the output Y ≈ WX + b. We use Gradient Descent to update W and b by calculating the partial derivative of the error.',
        useCases: [
            'Predicting house prices (Regression)',
            'Image classification (Classification)',
            'Credit scoring'
        ],
        intuition: 'Imagine a teacher showing a child flashcards with pictures of animals and labels (Dog, Cat). The child learns to associate the features of the animal with the label.',
        summary: [
            'Requires labeled data',
            'Input-Output mapping',
            'Primary tasks: Regression & Classification'
        ],
        visualId: 'supervised-pipeline',
        recommendedNext: ['linear-regression', 'logistic-regression'],
        examples: [
            {
                title: 'Classification Example',
                description: 'A basic logistic regression classifier.',
                library: 'scikit-learn',
                code: `from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split

# Split data
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

# Train model
model = LogisticRegression()
model.fit(X_train, y_train)

# Evaluate
accuracy = model.score(X_test, y_test)
print(f"Accuracy: {accuracy}")`
            }
        ]
    },
    {
        id: 'linear-regression',
        title: 'Linear Regression',
        category: 'Algorithms',
        explanation: 'Regression is a type of supervised learning focused on predicting a continuous numerical value (e.g., price, weight, temperature).',
        mathIntuition: 'y = β0 + β1x + ε. β0 is the intercept, β1 is the slope, and ε is the error term. We minimize the Mean Squared Error (MSE): Σ(y_actual - y_pred)² / n.',
        useCases: [
            'Stock market prediction',
            'Forecasting sales growth',
            'Estimating battery life'
        ],
        intuition: 'Drawing the "best fit" line through a cloud of data points so you can predict the Y-value for any given X-value.',
        summary: [
            'Predicts continuous values',
            'Minimizes the error between actual and predicted points',
            'Linear relationship assumption'
        ],
        visualId: 'decision-boundary',
        recommendedNext: ['model-evaluation'],
        examples: [
            {
                title: 'Linear Regression',
                description: 'Predicting values based on a linear relationship.',
                library: 'scikit-learn',
                code: `from sklearn.linear_model import LinearRegression

model = LinearRegression()
model.fit(X_train, y_train)

# Make a prediction
prediction = model.predict([[5.0]])
print(f"Predicted value: {prediction[0]}")`
            }
        ]
    },
    {
        id: 'logistic-regression',
        title: 'Logistic Regression',
        category: 'Algorithms',
        explanation: 'Despite the name, Logistic Regression is used for classification. It predicts the probability of an instance belonging to a specific class.',
        mathIntuition: 'Uses the Sigmoid function σ(z) = 1 / (1 + e^-z), where z = WX + b. It maps any real value into a range between 0 and 1.',
        useCases: [
            'Spam vs Not Spam',
            'Tumor classification',
            'Default vs No Default prediction'
        ],
        intuition: 'Instead of a straight line, we use an S-shaped curve to decide the boundary between two classes.',
        summary: [
            'Used for binary classification',
            'Outputs probabilities',
            'Log-Loss function optimization'
        ],
        visualId: 'decision-boundary',
        recommendedNext: ['decision-trees'],
        examples: [
            {
                title: 'Binary Classifier',
                description: 'Using Logistic Regression for binary class prediction.',
                library: 'scikit-learn',
                code: `from sklearn.linear_model import LogisticRegression

# Create and fit the model
clf = LogisticRegression()
clf.fit(X_train, y_train)

# Predict probabilities
probs = clf.predict_proba(X_test)
print(f"Probabilities: {probs[0]}")`
            }
        ]
    },
    {
        id: 'decision-trees',
        title: 'Decision Trees',
        category: 'Algorithms',
        explanation: 'Decision Trees split data into branches based on feature values to reach a classification or regression decision.',
        mathIntuition: 'Uses Entropy or Gini Impurity to determine the best split. Information Gain = Entropy(Parent) - [Σ (Weight * Entropy(Child))].',
        useCases: [
            'Credit risk assessment',
            'Customer churn prediction',
            'Medical diagnosis'
        ],
        intuition: 'A series of "Yes/No" questions. If the animal has wings, then is it a bird? If yes, can it fly?',
        summary: [
            'Hierarchical structure',
            'Easy to visualize and interpret',
            'Pruning is used to prevent overfitting'
        ],
        visualId: 'supervised-pipeline',
        recommendedNext: ['unsupervised-learning'],
        examples: [
            {
                title: 'Decision Tree Classifier',
                description: 'Training a tree-based model.',
                library: 'scikit-learn',
                code: `from sklearn.tree import DecisionTreeClassifier

tree = DecisionTreeClassifier(max_depth=5)
tree.fit(X_train, y_train)

# Get feature importance
importances = tree.feature_importances_
print(f"Importances: {importances}")`
            }
        ]
    },
    {
        id: 'unsupervised-learning',
        title: 'Unsupervised Learning',
        category: 'Learning Paradigms',
        explanation: 'Unsupervised Learning involves training models on data without explicit labels. The system tries to learn the patterns and structure from the data on its own.',
        mathIntuition: 'Identifies clusters by minimizing the "Within-cluster sum of squares" or finds low-dimensional representations via Eigenvalues in PCA.',
        useCases: [
            'Customer segmentation',
            'Anomaly detection in banking',
            'Genetic clustering'
        ],
        intuition: 'Imagine being given a box of mixed puzzle pieces without the box cover. You start grouping them by color or shape because they look similar.',
        summary: [
            'No labeled data',
            'Discover hidden patterns',
            'Primary tasks: Clustering & Association'
        ],
        visualId: 'clustering-bubbles',
        recommendedNext: ['clustering'],
        examples: [
            {
                title: 'K-Means Clustering',
                description: 'Grouping data points into K clusters.',
                library: 'scikit-learn',
                code: `from sklearn.cluster import KMeans

# Initialize the model
kmeans = KMeans(n_clusters=3)

# Fit to data
kmeans.fit(X)

# Get cluster centers
centers = kmeans.cluster_centers_
print(centers)`
            }
        ]
    },
    {
        id: 'neural-networks',
        title: 'Neural Networks',
        category: 'Deep Learning',
        explanation: 'Neural Networks are inspired by the human brain. They consist of layers of interconnected nodes (neurons) that process information in a hierarchical way.',
        mathIntuition: 'Forward pass: a = σ(Wx + b). Backward pass: Backpropagation using the chain rule to calculate derivatives of the loss with respect to each weight.',
        useCases: [
            'Facial recognition',
            'Voice assistants (Siri/Alexa)',
            'Self-driving cars'
        ],
        intuition: 'Each layer looks for increasingly complex patterns. The first layer might find edges, the second shapes, and the third actual objects.',
        summary: [
            'Input, Hidden, and Output layers',
            'Weights, Biases, Activation functions',
            'Learns complex non-linear relationships'
        ],
        visualId: 'neural-net-diagram',
        recommendedNext: ['cnn-basics'],
        examples: [
            {
                title: 'Keras Sequential Model',
                description: 'Building a simple neural network with TensorFlow/Keras.',
                library: 'tensorflow',
                code: `import tensorflow as tf
from tensorflow.keras import layers

model = tf.keras.Sequential([
    layers.Dense(64, activation='relu', input_shape=(10,)),
    layers.Dense(32, activation='relu'),
    layers.Dense(1, activation='sigmoid')
])

model.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])`
            }
        ]
    },
    {
        id: 'cnn-basics',
        title: 'CNN (Convolutional Neural Networks)',
        category: 'Deep Learning',
        explanation: 'CNNs are specialized neural networks for processing structured arrays of data, such as images.',
        mathIntuition: 'Convolution operation: (f * g)(t) = Σ f(τ)g(t-τ). In images, this is a sliding window dot product (Filter Kernel matrix * Pixel matrix).',
        useCases: [
            'Object detection',
            'Medical image analysis',
            'Video surveillance'
        ],
        intuition: 'Like looking through a small magnifying glass and moving it across an image to find specific features like corners or eyes.',
        summary: [
            'Convolutional layers for feature extraction',
            'Pooling layers for spatial reduction',
            'Fully connected layers for classification'
        ],
        visualId: 'neural-net-diagram',
        recommendedNext: ['nlp-intro'],
        examples: [
            {
                title: 'Simple CNN Architecture',
                description: 'Image classification model using TensorFlow.',
                library: 'tensorflow',
                code: `model = tf.keras.Sequential([
    layers.Conv2D(32, (3, 3), activation='relu', input_shape=(28, 28, 1)),
    layers.MaxPooling2D((2, 2)),
    layers.Flatten(),
    layers.Dense(10, activation='softmax')
])

model.compile(optimizer='adam', loss='sparse_categorical_crossentropy')`
            }
        ]
    },
    {
        id: 'nlp-intro',
        title: 'NLP Basics',
        category: 'Applications',
        explanation: 'Natural Language Processing (NLP) enables computers to understand, interpret, and generate human language.',
        mathIntuition: 'Uses Word Embeddings (Word2Vec/GloVe) where words are mapped to high-dimensional vectors. Attention: Softmax(QKᵀ / √d_k)V.',
        useCases: [
            'Sentiment analysis',
            'Language translation (Google Translate)',
            'Chatbots and LLMs'
        ],
        intuition: 'Teaching a computer to read between the lines, understand context, and detect sarcasm.',
        summary: [
            'Tokenization & Stemming',
            'Word Embeddings & Vectors',
            'Transformers & Attention mechanism'
        ],
        visualId: 'neural-net-diagram',
        recommendedNext: ['ml-basics'],
        examples: [
            {
                title: 'Sentiment Pipeline',
                description: 'Conceptual NLP flow for sentiment prediction.',
                library: 'pytorch',
                code: `# Conceptual NLP Flow
import torch
import torch.nn as nn

class SimpleRNN(nn.Module):
    def __init__(self, vocab_size, emb_dim):
        super().__init__()
        self.embedding = nn.Embedding(vocab_size, emb_dim)
        self.rnn = nn.RNN(emb_dim, 128)
        self.fc = nn.Linear(128, 1)

    def forward(self, x):
        return self.fc(self.rnn(self.embedding(x))[0])`
            }
        ]
    }
];
