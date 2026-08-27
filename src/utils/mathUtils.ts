/**
 * Mathematical utilities for Decision Tree calculations (Entropy, Information Gain, Accuracy).
 * All formulas handle edge cases (p=0, empty sets) safely without producing NaN, Infinity, or undefined.
 */

/**
 * Calculates Shannon Entropy for binary class counts (e.g. Pass/Fail, Yes/No).
 * Formula: H(S) = - sum(p_i * log2(p_i))
 * If count is 0, p * log2(p) is taken as 0 by limit definition.
 */
export function calculateBinaryEntropy(countA: number, countB: number): number {
  const total = countA + countB;
  if (total === 0) return 0;
  if (countA === 0 || countB === 0) return 0; // Completely pure set has 0 entropy

  const pA = countA / total;
  const pB = countB / total;

  const termA = pA > 0 ? pA * Math.log2(pA) : 0;
  const termB = pB > 0 ? pB * Math.log2(pB) : 0;

  const entropy = -(termA + termB);
  // Round to 4 decimal places for clean UI display
  return Math.round(entropy * 10000) / 10000;
}

/**
 * Calculates Entropy for an arbitrary distribution of classes.
 */
export function calculateMultiClassEntropy(counts: number[]): number {
  const total = counts.reduce((sum, c) => sum + c, 0);
  if (total === 0) return 0;

  let entropy = 0;
  for (const count of counts) {
    if (count > 0) {
      const p = count / total;
      entropy -= p * Math.log2(p);
    }
  }
  return Math.round(entropy * 10000) / 10000;
}

/**
 * Calculates Information Gain:
 * IG(S, A) = H(S) - sum_v ( (|S_v| / |S|) * H(S_v) )
 */
export interface SubsetDistribution {
  name: string;
  countA: number; // e.g. Positive/Pass
  countB: number; // e.g. Negative/Fail
}

export function calculateInformationGain(
  parentCountA: number,
  parentCountB: number,
  subsets: SubsetDistribution[]
): {
  parentEntropy: number;
  weightedChildEntropy: number;
  informationGain: number;
  subsetCalculations: Array<{
    name: string;
    total: number;
    weight: number;
    entropy: number;
    weightedEntropy: number;
  }>;
} {
  const parentEntropy = calculateBinaryEntropy(parentCountA, parentCountB);
  const totalParent = parentCountA + parentCountB;

  if (totalParent === 0) {
    return {
      parentEntropy: 0,
      weightedChildEntropy: 0,
      informationGain: 0,
      subsetCalculations: [],
    };
  }

  let weightedChildEntropy = 0;
  const subsetCalculations = subsets.map((sub) => {
    const subTotal = sub.countA + sub.countB;
    const weight = subTotal / totalParent;
    const entropy = calculateBinaryEntropy(sub.countA, sub.countB);
    const weighted = weight * entropy;
    weightedChildEntropy += weighted;

    return {
      name: sub.name,
      total: subTotal,
      weight: Math.round(weight * 1000) / 1000,
      entropy,
      weightedEntropy: Math.round(weighted * 10000) / 10000,
    };
  });

  const rawIG = parentEntropy - weightedChildEntropy;
  const informationGain = Math.max(0, Math.round(rawIG * 10000) / 10000);

  return {
    parentEntropy,
    weightedChildEntropy: Math.round(weightedChildEntropy * 10000) / 10000,
    informationGain,
    subsetCalculations,
  };
}

/**
 * Classifies an observation based on student attendance and study hours tree.
 */
export function traceStudentDecisionTree(
  attendance: number,
  studyHours: number
): {
  prediction: 'PASS' | 'FAIL';
  path: Array<{
    node: string;
    condition: string;
    value: number;
    decision: 'YES' | 'NO';
  }>;
} {
  const path: Array<{
    node: string;
    condition: string;
    value: number;
    decision: 'YES' | 'NO';
  }> = [];

  // Root Node: Attendance > 75
  const rootDecision = attendance > 75 ? 'YES' : 'NO';
  path.push({
    node: 'Root Node (Attendance > 75?)',
    condition: 'Attendance > 75',
    value: attendance,
    decision: rootDecision,
  });

  if (rootDecision === 'NO') {
    return {
      prediction: 'FAIL',
      path,
    };
  }

  // Internal Node: Study Hours > 5
  const internalDecision = studyHours > 5 ? 'YES' : 'NO';
  path.push({
    node: 'Internal Node (Study Hours > 5?)',
    condition: 'Study Hours > 5',
    value: studyHours,
    decision: internalDecision,
  });

  return {
    prediction: internalDecision === 'YES' ? 'PASS' : 'FAIL',
    path,
  };
}

/**
 * Formats numbers into clean string representation.
 */
export function formatNum(num: number, decimals: number = 2): string {
  if (isNaN(num) || !isFinite(num)) return '0';
  return num.toFixed(decimals);
}
