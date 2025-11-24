import type { SimplexProblem } from '../App';

export interface SavedProblem {
  id: string;
  name: string;
  description: string;
  problem: SimplexProblem;
  category: 'basic' | 'intermediate' | 'advanced' | 'two-phase';
}

export const PROBLEM_LIBRARY: SavedProblem[] = [
  {
    id: 'basic-max-1',
    name: 'Basic Maximization',
    description: 'Simple 2-variable maximization problem',
    category: 'basic',
    problem: {
      objectiveCoefficients: [3, 5],
      constraints: [
        { coefficients: [1, 0], operator: '<=', rhs: 4 },
        { coefficients: [0, 2], operator: '<=', rhs: 12 },
        { coefficients: [3, 2], operator: '<=', rhs: 18 },
      ],
      isMaximization: true,
      numVariables: 2,
    },
  },
  {
    id: 'basic-min-1',
    name: 'Basic Minimization',
    description: 'Simple 2-variable minimization problem',
    category: 'basic',
    problem: {
      objectiveCoefficients: [2, 3],
      constraints: [
        { coefficients: [1, 1], operator: '>=', rhs: 5 },
        { coefficients: [2, 1], operator: '>=', rhs: 8 },
      ],
      isMaximization: false,
      numVariables: 2,
    },
  },
  {
    id: 'production-planning',
    name: 'Production Planning',
    description: 'Maximize profit from two products',
    category: 'intermediate',
    problem: {
      objectiveCoefficients: [40, 50],
      constraints: [
        { coefficients: [2, 3], operator: '<=', rhs: 120 },
        { coefficients: [4, 2], operator: '<=', rhs: 160 },
        { coefficients: [1, 1], operator: '<=', rhs: 50 },
      ],
      isMaximization: true,
      numVariables: 2,
    },
  },
  {
    id: 'diet-problem',
    name: 'Diet Problem',
    description: 'Minimize cost while meeting nutritional requirements',
    category: 'intermediate',
    problem: {
      objectiveCoefficients: [0.6, 0.35],
      constraints: [
        { coefficients: [2, 3], operator: '>=', rhs: 10 },
        { coefficients: [3, 1], operator: '>=', rhs: 8 },
        { coefficients: [1, 2], operator: '>=', rhs: 6 },
      ],
      isMaximization: false,
      numVariables: 2,
    },
  },
  {
    id: 'three-var-max',
    name: 'Three Variable Maximization',
    description: 'Maximization problem with 3 variables',
    category: 'intermediate',
    problem: {
      objectiveCoefficients: [5, 4, 3],
      constraints: [
        { coefficients: [2, 3, 1], operator: '<=', rhs: 5 },
        { coefficients: [4, 1, 2], operator: '<=', rhs: 11 },
        { coefficients: [3, 4, 2], operator: '<=', rhs: 8 },
      ],
      isMaximization: true,
      numVariables: 3,
    },
  },
  {
    id: 'mixed-constraints',
    name: 'Mixed Constraints',
    description: 'Problem with <=, >=, and = constraints (requires Two-Phase)',
    category: 'two-phase',
    problem: {
      objectiveCoefficients: [3, 2],
      constraints: [
        { coefficients: [1, 1], operator: '=', rhs: 4 },
        { coefficients: [2, 1], operator: '>=', rhs: 5 },
        { coefficients: [1, 2], operator: '<=', rhs: 6 },
      ],
      isMaximization: true,
      numVariables: 2,
    },
  },
  {
    id: 'equality-constraints',
    name: 'Equality Constraints Only',
    description: 'Problem with only equality constraints (requires Two-Phase)',
    category: 'two-phase',
    problem: {
      objectiveCoefficients: [2, 3, 1],
      constraints: [
        { coefficients: [1, 2, 1], operator: '=', rhs: 10 },
        { coefficients: [2, 1, 3], operator: '=', rhs: 15 },
      ],
      isMaximization: true,
      numVariables: 3,
    },
  },
  {
    id: 'resource-allocation',
    name: 'Resource Allocation',
    description: 'Allocate resources to maximize output',
    category: 'advanced',
    problem: {
      objectiveCoefficients: [60, 50, 40],
      constraints: [
        { coefficients: [8, 6, 1], operator: '<=', rhs: 48 },
        { coefficients: [4, 2, 1.5], operator: '<=', rhs: 20 },
        { coefficients: [2, 1.5, 0.5], operator: '<=', rhs: 8 },
        { coefficients: [1, 1, 1], operator: '<=', rhs: 5 },
      ],
      isMaximization: true,
      numVariables: 3,
    },
  },
  {
    id: 'transportation',
    name: 'Small Transportation Problem',
    description: 'Minimize transportation costs',
    category: 'advanced',
    problem: {
      objectiveCoefficients: [4, 7, 3, 8, 2, 5],
      constraints: [
        { coefficients: [1, 1, 1, 0, 0, 0], operator: '<=', rhs: 20 },
        { coefficients: [0, 0, 0, 1, 1, 1], operator: '<=', rhs: 30 },
        { coefficients: [1, 0, 0, 1, 0, 0], operator: '>=', rhs: 15 },
        { coefficients: [0, 1, 0, 0, 1, 0], operator: '>=', rhs: 20 },
        { coefficients: [0, 0, 1, 0, 0, 1], operator: '>=', rhs: 15 },
      ],
      isMaximization: false,
      numVariables: 6,
    },
  },
];

export const CATEGORY_LABELS = {
  basic: 'Basic Problems',
  intermediate: 'Intermediate Problems',
  advanced: 'Advanced Problems',
  'two-phase': 'Two-Phase Method',
} as const;
