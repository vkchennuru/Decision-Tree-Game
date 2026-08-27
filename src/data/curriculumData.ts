import { LearningObjective, MisconceptionItem, Badge, Question, WeatherDataRow, StudentObservation, EvidenceItem } from '../types';

export const LEARNING_OBJECTIVES: LearningObjective[] = [
  {
    id: 'LO1',
    title: 'Supervised Learning & Classification',
    description: 'Explain the core principles of supervised machine learning and how classification maps input features to categorical target labels.',
    mappedActivities: ['Introduce Concept', 'Pre-Test Q1', 'Quick Check Q1'],
  },
  {
    id: 'LO2',
    title: 'Structure of a Decision Tree',
    description: 'Explain the hierarchical tree structure and the flow of logical decision-making from root to leaf.',
    mappedActivities: ['Decision Tree Anatomy', 'Tree Explorer', 'Quick Check Q2'],
  },
  {
    id: 'LO3',
    title: 'Tree Components Identification',
    description: 'Accurately distinguish between Root Node, Internal Nodes, Decision Branches, and Leaf Nodes.',
    mappedActivities: ['Tree Anatomy Clickable Nodes', 'Student Game Level 1', 'Quick Check Q3'],
  },
  {
    id: 'LO4',
    title: 'Trace a Classification Path',
    description: 'Follow step-by-step decision conditions down tree branches to determine the final class prediction for an observation.',
    mappedActivities: ['Interactive Path Simulator', 'Student Game Level 2', 'Quick Check Q4'],
  },
  {
    id: 'LO5',
    title: 'Concept & Intuition of Entropy',
    description: 'Explain entropy as a thermodynamic-inspired metric of impurity, disorder, and uncertainty in a subset of observations.',
    mappedActivities: ['Entropy Explorer Activity', 'Interactive Impurity Slider', 'Quick Check Q5'],
  },
  {
    id: 'LO6',
    title: 'Information Gain Concept & Formula',
    description: 'Explain Information Gain as the mathematical reduction in entropy achieved by partitioning data on a candidate feature.',
    mappedActivities: ['Information Gain Challenge', 'Mathematical Calculation Breakdown', 'Quick Check Q6'],
  },
  {
    id: 'LO7',
    title: 'Select Appropriate Splitting Feature',
    description: 'Evaluate candidate features (such as Outlook, Temperature, Wind) and select the feature yielding maximum Information Gain.',
    mappedActivities: ['Class Activity 1 (Tree Explorer)', 'Student Game Level 3', 'Quick Check Q7'],
  },
  {
    id: 'LO8',
    title: 'Construct a Simple Decision Tree',
    description: 'Assemble root nodes, splitting conditions, child branches, and leaf predictions systematically from training examples.',
    mappedActivities: ['Student Game Level 4 (Tree Builder)', 'Team Battle Arena', 'Quick Check Q8'],
  },
  {
    id: 'LO9',
    title: 'Classify New Unseen Observations',
    description: 'Apply a trained decision tree model to predict target categories for novel real-world or synthetic test cases.',
    mappedActivities: ['Student Game Level 5 (Master Challenge)', 'Quick Check Q9', 'Post-Test Q4'],
  },
  {
    id: 'LO10',
    title: 'Evaluate & Interpret Classification Results',
    description: 'Analyze classification accuracy, inspect misclassifications/errors, and evaluate the trade-offs of tree depth and splits.',
    mappedActivities: ['Confusion Matrix Inspection', 'Student Game Level 5', 'Quick Check Q10'],
  },
];

export const COMMON_MISCONCEPTIONS: MisconceptionItem[] = [
  {
    id: 'MISC-01',
    name: 'Root Node is Always Column 1',
    description: 'Belief that the root node is simply the first attribute/column in the dataset table.',
    correction: 'The algorithm evaluates ALL candidate features and chooses the one with the HIGHEST Information Gain (or Gini reduction) as the root, regardless of column order.',
    countEncountered: 0,
  },
  {
    id: 'MISC-02',
    name: 'Leaf Node Contains Another Decision',
    description: 'Confusing terminal leaf nodes with internal decision nodes.',
    correction: 'A leaf node is a terminal endpoint containing a class prediction (or probability distribution). It never splits into further branches.',
    countEncountered: 0,
  },
  {
    id: 'MISC-03',
    name: 'Higher Entropy Means Pure Data',
    description: 'Assuming high entropy numbers indicate clean, sorted, or pure data.',
    correction: 'Entropy measures impurity/uncertainty. A pure group (100% Pass or 100% Fail) has Entropy = 0. A maximum 50/50 mixed group has high Entropy = 1.0.',
    countEncountered: 0,
  },
  {
    id: 'MISC-04',
    name: 'Equal Branch Observation Myth',
    description: 'Assuming every branch exiting a decision node must have an identical number of samples.',
    correction: 'Branch sample sizes vary naturally depending on how many instances satisfy each condition in the training dataset.',
    countEncountered: 0,
  },
  {
    id: 'MISC-05',
    name: 'Manual Flowchart vs ML Decision Tree',
    description: 'Thinking a machine learning decision tree is just a hand-coded manual rules flowchart.',
    correction: 'An ML decision tree is automatically induced/learned from mathematical training data distributions using impurity reduction algorithms like ID3, C4.5, or CART.',
    countEncountered: 0,
  },
];

export const BADGES: Badge[] = [
  {
    id: 'badge-1',
    name: '🌱 Tree Explorer',
    icon: 'Compass',
    description: 'Successfully identified all anatomy components (Root, Branch, Internal, Leaf).',
    unlocked: false,
  },
  {
    id: 'badge-2',
    name: '🌿 Tree Builder',
    icon: 'GitBranch',
    description: 'Constructed a valid decision tree and verified splitting conditions.',
    unlocked: false,
  },
  {
    id: 'badge-3',
    name: '🌳 Classification Expert',
    icon: 'Target',
    description: 'Traced multiple complex observation paths without making a wrong branch decision.',
    unlocked: false,
  },
  {
    id: 'badge-4',
    name: '🏆 Decision Tree Specialist',
    icon: 'Award',
    description: 'Mastered entropy reduction and calculated the optimal splitting feature.',
    unlocked: false,
  },
  {
    id: 'badge-5',
    name: '👑 Decision Tree Master',
    icon: 'Crown',
    description: 'Completed the Level 5 Comprehensive Challenge with high test accuracy.',
    unlocked: false,
  },
];

export const WEATHER_DATASET: WeatherDataRow[] = [
  { id: 1, outlook: 'Sunny', temperature: 'Hot', humidity: 'High', wind: 'Weak', play: 'No' },
  { id: 2, outlook: 'Sunny', temperature: 'Hot', humidity: 'High', wind: 'Strong', play: 'No' },
  { id: 3, outlook: 'Overcast', temperature: 'Hot', humidity: 'High', wind: 'Weak', play: 'Yes' },
  { id: 4, outlook: 'Rain', temperature: 'Mild', humidity: 'High', wind: 'Weak', play: 'Yes' },
  { id: 5, outlook: 'Rain', temperature: 'Cool', humidity: 'Normal', wind: 'Weak', play: 'Yes' },
  { id: 6, outlook: 'Rain', temperature: 'Cool', humidity: 'Normal', wind: 'Strong', play: 'No' },
  { id: 7, outlook: 'Overcast', temperature: 'Cool', humidity: 'Normal', wind: 'Strong', play: 'Yes' },
  { id: 8, outlook: 'Sunny', temperature: 'Mild', humidity: 'High', wind: 'Weak', play: 'Yes' },
];

export const STUDENT_OBSERVATIONS: StudentObservation[] = [
  { id: 101, name: 'Student Alpha', attendance: 82, studyHours: 6, assignmentsDone: 9, actualStatus: 'PASS' },
  { id: 102, name: 'Student Beta', attendance: 65, studyHours: 8, assignmentsDone: 7, actualStatus: 'FAIL' },
  { id: 103, name: 'Student Gamma', attendance: 90, studyHours: 3, assignmentsDone: 4, actualStatus: 'FAIL' },
  { id: 104, name: 'Student Delta', attendance: 88, studyHours: 7, assignmentsDone: 10, actualStatus: 'PASS' },
  { id: 105, name: 'Student Epsilon', attendance: 72, studyHours: 2, assignmentsDone: 3, actualStatus: 'FAIL' },
  { id: 106, name: 'Student Zeta', attendance: 95, studyHours: 9, assignmentsDone: 10, actualStatus: 'PASS' },
];

export const PRE_TEST_QUESTIONS: Question[] = [
  {
    id: 'pre-1',
    type: 'mcq',
    question: 'In Supervised Machine Learning, what distinguishes classification from unsupervised learning?',
    options: [
      'Classification algorithms do not use any training data.',
      'Training data includes known target category labels for each sample.',
      'Classification is only used for continuous floating point numerical values.',
      'Classification always requires manual rules written by human programmers.'
    ],
    correctIndex: 1,
    explanation: 'Supervised learning trains models on labeled historical examples where the correct target category is already known.',
    learningObjective: 'LO1',
  },
  {
    id: 'pre-2',
    type: 'mcq',
    question: 'In the anatomy of a Decision Tree, what is a "Leaf Node"?',
    options: [
      'The very first decision question at the top of the tree.',
      'An internal question that splits data into further branches.',
      'A terminal node that represents the final output class prediction.',
      'A connection line linking two decisions.'
    ],
    correctIndex: 2,
    explanation: 'Leaf nodes are terminal endpoints containing the final predicted class or target value. They do not split further.',
    learningObjective: 'LO3',
  },
  {
    id: 'pre-3',
    type: 'true_false',
    question: 'True or False: A group of samples containing 50% Class A and 50% Class B has the lowest possible entropy (highest purity).',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation: 'False! A 50/50 split represents maximum disorder/uncertainty (Entropy = 1.0). A 100% pure group has the lowest entropy (Entropy = 0).',
    learningObjective: 'LO5',
  },
  {
    id: 'pre-4',
    type: 'mcq',
    question: 'What is the primary role of "Information Gain" during decision tree induction?',
    options: [
      'To measure how much uncertainty/entropy decreases when splitting on a specific attribute.',
      'To speed up CPU clock frequency during training.',
      'To randomly select which branches to delete.',
      'To convert text data into decimal numbers.'
    ],
    correctIndex: 0,
    explanation: 'Information Gain measures the reduction in dataset entropy achieved by splitting on an attribute. The attribute with the highest gain is chosen.',
    learningObjective: 'LO6',
  },
  {
    id: 'pre-5',
    type: 'scenario',
    question: 'A student has Attendance = 80% and Study Hours = 4. The model rule says: If Attendance > 75% then check if Study Hours > 5. What is the predicted status?',
    options: ['PASS', 'FAIL', 'UNKNOWN', 'ERROR'],
    correctIndex: 1,
    explanation: 'Attendance 80% > 75% sends the student to the "Study Hours > 5" test. Since 4 is NOT > 5, the path reaches the FAIL leaf.',
    learningObjective: 'LO4',
  },
];

export const FORMATIVE_QUICK_CHECK: Question[] = [
  {
    id: 'qc-1',
    type: 'mcq',
    question: 'Which of the following is a classic example of a Supervised Classification problem?',
    options: [
      'Predicting tomorrow exact stock price in continuous dollars.',
      'Clustering customers into 4 unspecified behavioral clusters without labels.',
      'Predicting whether an email is "Spam" or "Not Spam".',
      'Compressing a high-resolution image file.'
    ],
    correctIndex: 2,
    explanation: 'Spam classification maps emails to discrete categorical target labels (Spam vs. Not Spam) using labeled training examples.',
    learningObjective: 'LO1',
  },
  {
    id: 'qc-2',
    type: 'tree_id',
    question: 'How is a Decision Tree structured hierarchically?',
    options: [
      'It starts from multiple root nodes and merges into a single master leaf.',
      'It starts at a single Root Node, branches via Internal Nodes, and terminates at Leaf Nodes.',
      'It is a cyclic circular graph where branches loop back continuously.',
      'It is a flat 1-dimensional array of if-else statements without hierarchy.'
    ],
    correctIndex: 1,
    explanation: 'A decision tree is an upside-down hierarchical tree starting with one Root Node, branching through Internal Nodes, and terminating at Leaf Nodes.',
    learningObjective: 'LO2',
  },
  {
    id: 'qc-3',
    type: 'mcq',
    question: 'What is the top-most decision node in a decision tree called?',
    options: ['Branch Node', 'Root Node', 'Leaf Node', 'Forest Node'],
    correctIndex: 1,
    explanation: 'The top-most node where data first splits is called the Root Node.',
    learningObjective: 'LO3',
  },
  {
    id: 'qc-4',
    type: 'path_tracing',
    question: 'Given the tree: [Root: Attendance > 75% -> (YES) -> [Study > 5? -> (YES: PASS, NO: FAIL)], (NO) -> FAIL]. Trace a student with Attendance = 90% and Study = 7 hours.',
    options: [
      'Attendance > 75 (NO) -> FAIL',
      'Attendance > 75 (YES) -> Study > 5 (NO) -> FAIL',
      'Attendance > 75 (YES) -> Study > 5 (YES) -> PASS',
      'The tree cannot evaluate this student.'
    ],
    correctIndex: 2,
    explanation: 'Attendance 90 > 75 (YES) leads to internal node. Study 7 > 5 (YES) reaches the PASS leaf node.',
    learningObjective: 'LO4',
  },
  {
    id: 'qc-5',
    type: 'scenario',
    question: 'A classroom subset contains 10 students who ALL passed the exam (10 PASS, 0 FAIL). What is the Shannon Entropy H(S) of this subset?',
    options: ['1.0 (Maximum impurity)', '0.0 (Completely pure)', '0.5 (Semi-mixed)', '10.0 (Proportional to count)'],
    correctIndex: 1,
    explanation: 'A completely homogeneous/pure subset has an entropy of 0.0 because there is zero uncertainty in predicting the outcome.',
    learningObjective: 'LO5',
  },
  {
    id: 'qc-6',
    type: 'mcq',
    question: 'In the Information Gain formula IG(S, A) = H(S) - ∑ (|S_v|/|S|) * H(S_v), what does ∑ (|S_v|/|S|) * H(S_v) represent?',
    options: [
      'The number of leaf nodes in the tree.',
      'The weighted average entropy of the child subsets after the split.',
      'The test set classification error rate.',
      'The maximum depth of the decision tree.'
    ],
    correctIndex: 1,
    explanation: 'It represents the weighted average entropy across all child branches generated by splitting on attribute A.',
    learningObjective: 'LO6',
  },
  {
    id: 'qc-7',
    type: 'scenario',
    question: 'When evaluating features to split a dataset, Feature X gives Information Gain = 0.45 and Feature Y gives Information Gain = 0.12. Which feature should be chosen as the split?',
    options: [
      'Feature Y because lower gain means fewer branches.',
      'Feature X because higher information gain reduces more impurity.',
      'Neither, because continuous features cannot be split.',
      'Feature Y because it retains more randomness.'
    ],
    correctIndex: 1,
    explanation: 'Decision tree algorithms greedily pick the feature that provides the MAXIMUM Information Gain (greatest reduction in uncertainty).',
    learningObjective: 'LO7',
  },
  {
    id: 'qc-8',
    type: 'true_false',
    question: 'True or False: The Root Node of a machine learning decision tree must always be the first column in the CSV/dataset.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation: 'False! The algorithm calculates information gain across all candidate features and selects the feature with highest gain, regardless of column position.',
    learningObjective: 'LO8',
    misconceptionAlert: 'MISC-01',
  },
  {
    id: 'qc-9',
    type: 'path_tracing',
    question: 'Suppose a decision tree predicts Play Tennis = Yes when Outlook = Overcast. A new sample arrives with Outlook = Overcast, Temperature = Cool, Wind = Strong. What will the tree predict?',
    options: ['Yes', 'No', 'Cannot decide without Wind', 'Undefined'],
    correctIndex: 0,
    explanation: 'If the Overcast branch directly terminates in a "Yes" leaf, any observation with Outlook = Overcast is immediately classified as "Yes", regardless of other features.',
    learningObjective: 'LO9',
  },
  {
    id: 'qc-10',
    type: 'scenario',
    question: 'A decision tree correctly classifies 18 out of 20 test students. What is the test classification accuracy?',
    options: ['80%', '85%', '90%', '95%'],
    correctIndex: 2,
    explanation: 'Accuracy = (Correct Predictions / Total Samples) * 100 = (18 / 20) * 100 = 90%.',
    learningObjective: 'LO10',
  },
];

export const POST_TEST_QUESTIONS: Question[] = [
  {
    id: 'post-1',
    type: 'mcq',
    question: 'How does a Decision Tree classifier categorize a new, unseen instance?',
    options: [
      'By computing Euclidean distance to all neighbor points in a high-dimensional space.',
      'By routing the instance along branching conditional paths from Root to a terminal Leaf Node.',
      'By taking random votes without using training features.',
      'By converting all categories into linear regression slopes.'
    ],
    correctIndex: 1,
    explanation: 'Decision trees classify new observations by testing conditions starting from the root node down branches until reaching a leaf node prediction.',
    learningObjective: 'LO4',
  },
  {
    id: 'post-2',
    type: 'mcq',
    question: 'If a dataset has 8 PASS and 8 FAIL instances (50/50 split), what is its Shannon Entropy H(S)?',
    options: ['0.0', '0.5', '1.0', '16.0'],
    correctIndex: 2,
    explanation: 'A balanced 50/50 binary distribution has maximum impurity/uncertainty, which corresponds exactly to an entropy of 1.0.',
    learningObjective: 'LO5',
  },
  {
    id: 'post-3',
    type: 'mcq',
    question: 'Why does a decision tree algorithm prefer a split that produces pure leaf subsets?',
    options: [
      'Pure subsets provide clear, unambiguous class predictions with zero remaining entropy.',
      'Pure subsets require the tree to grow infinitely deep.',
      'Pure subsets make the dataset size double.',
      'Pure subsets eliminate the need for validation data.'
    ],
    correctIndex: 0,
    explanation: 'Pure subsets mean that every observation in that group belongs to the exact same class, resulting in 100% certainty (0 entropy).',
    learningObjective: 'LO6',
  },
  {
    id: 'post-4',
    type: 'scenario',
    question: 'You are deciding between Split A (Child subsets have average entropy = 0.2) and Split B (Child subsets have average entropy = 0.8). Which split gives higher Information Gain?',
    options: [
      'Split B',
      'Split A',
      'Both yield identical information gain',
      'Cannot be determined without knowing dataset size'
    ],
    correctIndex: 1,
    explanation: 'Split A reduces remaining child entropy down to 0.2 (much lower than 0.8), which means it removes far more uncertainty and yields higher Information Gain.',
    learningObjective: 'LO7',
  },
  {
    id: 'post-5',
    type: 'mcq',
    question: 'What is the role of the terminal "Leaf Node" in a machine learning classification tree?',
    options: [
      'It contains another question or test condition.',
      'It acts as the root of a second sub-tree.',
      'It outputs the final predicted class label or outcome.',
      'It stores the list of unused column names.'
    ],
    correctIndex: 2,
    explanation: 'The leaf node is the terminal output holding the model prediction for any observation that reaches it.',
    learningObjective: 'LO3',
  },
];

export const DEFAULT_EVIDENCE_INDEX: EvidenceItem[] = [
  {
    id: 'DT-01',
    name: 'Lesson Plan',
    description: 'Detailed 60-minute active learning lesson plan on Decision Tree Classification in Supervised ML.',
    status: 'Available',
    referenceText: 'Mapped to Curriculum Unit: Supervised Learning & Classification Algorithms.',
  },
  {
    id: 'DT-02',
    name: 'Classroom Activity Record',
    description: 'Interactive Tree Explorer, Entropy Explorer, and Information Gain feature splitting exercises.',
    status: 'Completed',
    referenceText: 'Executed live with visual manipulation of sample distributions.',
  },
  {
    id: 'DT-03',
    name: 'Interactive Game Logs',
    description: 'Gamified 5-level Decision Tree Quest (Tree Explorer to Master Challenge) student progression.',
    status: 'Completed',
    referenceText: 'XP, Streak, Lives, and Badge unlock milestones captured in memory.',
  },
  {
    id: 'DT-04',
    name: 'Formative Assessment (Quick Check)',
    description: '10-Question formative assessment covering all 10 Course Learning Objectives (LO1–LO10).',
    status: 'Completed',
    referenceText: 'Immediate pedagogical feedback with misconception remediation.',
  },
  {
    id: 'DT-05',
    name: 'Pre/Post Diagnostic Assessment',
    description: '5-question diagnostic baseline vs. 5-question summative post-test with Learning Improvement metric.',
    status: 'Completed',
    referenceText: 'Classroom Learning Indicator percentage point delta measured.',
  },
  {
    id: 'DT-06',
    name: 'Student Anonymous Feedback',
    description: '4-item Likert engagement survey and qualitative student reflection summaries.',
    status: 'Completed',
    referenceText: 'Collected anonymously in-app with 1-5 confidence metrics.',
  },
  {
    id: 'DT-07',
    name: 'Classroom Photograph Index',
    description: 'Lecturer verification of active student participation, group battle rounds, and interactive engagement.',
    status: 'Available',
    referenceText: 'Departmental active learning archive ref: CS/AL/2026/DT-01.',
  },
  {
    id: 'DT-08',
    name: 'Application Screenshots',
    description: 'Visual evidence of tree construction, entropy curve visualization, and decision path tracing.',
    status: 'Available',
    referenceText: 'Exported from Decision Tree Quest app session.',
  },
  {
    id: 'DT-09',
    name: 'Student Work Samples',
    description: 'Interactive custom decision trees built during Level 4 and Level 5 challenges.',
    status: 'Completed',
    referenceText: 'Tree topology: Root feature split, branch threshold, and test set accuracy %.',
  },
  {
    id: 'DT-10',
    name: 'Faculty Reflection',
    description: '7-point structured pedagogical self-appraisal of classroom dynamics, misconceptions, and efficacy.',
    status: 'Completed',
    referenceText: 'Documented by Dr. C V Krishnaveni for continuous quality improvement.',
  },
  {
    id: 'DT-11',
    name: 'Comprehensive Session Report',
    description: 'Consolidated Institutional IQAC Evidence Document for innovative teaching-learning practice.',
    status: 'Completed',
    referenceText: 'Formal academic quality report with full learning outcome mapping.',
  },
];
