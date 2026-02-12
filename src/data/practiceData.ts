export interface Problem {
    id: string;
    name: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    topic: string;
    status: 'Solved' | 'Unsolved' | 'In Progress';
    link?: string;
}

export interface Sheet {
    id: string;
    name: string;
    description: string;
    icon: string;
    totalProblems: number;
    solvedProblems: number;
    topics: {
        name: string;
        problems: Problem[];
    }[];
}

export const practiceSheets: Sheet[] = [
    {
        id: 'a2z-dsa',
        name: 'A2Z DSA Sheet',
        description: 'Comprehensive guide covering everything from basics to advanced DSA.',
        icon: 'BookOpen',
        totalProblems: 450,
        solvedProblems: 0,
        topics: [
            {
                name: 'Basics',
                problems: [
                    { id: 'a2z-1', name: 'User Input/Output', difficulty: 'Easy', topic: 'Basics', status: 'Unsolved', link: 'https://www.geeksforgeeks.org/problems/search-query-for-strings/1' },
                    { id: 'a2z-2', name: 'Data Types', difficulty: 'Easy', topic: 'Basics', status: 'Unsolved', link: 'https://www.geeksforgeeks.org/problems/data-type-1662982761/1' },
                    { id: 'a2z-3', name: 'If Else statements', difficulty: 'Easy', topic: 'Basics', status: 'Unsolved', link: 'https://www.geeksforgeeks.org/problems/java-if-else-decision-making1226/1' },
                ]
            },
            {
                name: 'Arrays',
                problems: [
                    { id: 'a2z-10', name: 'Largest Element in Array', difficulty: 'Easy', topic: 'Arrays', status: 'Unsolved', link: 'https://www.geeksforgeeks.org/problems/largest-element-in-array1533/1' },
                    { id: 'a2z-11', name: 'Second Largest Element', difficulty: 'Easy', topic: 'Arrays', status: 'Unsolved', link: 'https://www.geeksforgeeks.org/problems/second-largest3735/1' },
                    { id: 'a2z-12', name: 'Check if Array is Sorted', difficulty: 'Easy', topic: 'Arrays', status: 'Unsolved', link: 'https://www.geeksforgeeks.org/problems/check-if-array-is-sorted0115/1' },
                ]
            }
        ]
    },
    {
        id: 'sde-sheet',
        name: 'Striver SDE Sheet',
        description: 'Top 180+ problems for high-level software engineering interviews.',
        icon: 'Code2',
        totalProblems: 180,
        solvedProblems: 0,
        topics: [
            {
                name: 'Arrays',
                problems: [
                    { id: 'sde-1', name: 'Set Matrix Zeroes', difficulty: 'Medium', topic: 'Arrays', status: 'Unsolved', link: 'https://leetcode.com/problems/set-matrix-zeroes/' },
                    { id: 'sde-2', name: "Pascal's Triangle", difficulty: 'Easy', topic: 'Arrays', status: 'Unsolved', link: 'https://leetcode.com/problems/pascals-triangle/' },
                    { id: 'sde-3', name: 'Next Permutation', difficulty: 'Medium', topic: 'Arrays', status: 'Unsolved', link: 'https://leetcode.com/problems/next-permutation/' },
                ]
            }
        ]
    },
    {
        id: 'blind-75',
        name: 'Blind 75',
        description: 'The most essential 75 LeetCode problems for quick prep.',
        icon: 'Zap',
        totalProblems: 75,
        solvedProblems: 0,
        topics: [
            {
                name: 'Two Sum',
                problems: [
                    { id: 'blind-1', name: 'Two Sum', difficulty: 'Easy', topic: 'Arrays', status: 'Unsolved', link: 'https://leetcode.com/problems/two-sum/' },
                    { id: 'blind-2', name: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', topic: 'Arrays', status: 'Unsolved', link: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/' },
                ]
            }
        ]
    },
    {
        id: 'neetcode-150',
        name: 'NeetCode 150',
        description: 'A curated list of 150 problems to master algorithms.',
        icon: 'Trophy',
        totalProblems: 150,
        solvedProblems: 0,
        topics: [
            {
                name: 'Hashing',
                problems: [
                    { id: 'neet-1', name: 'Contains Duplicate', difficulty: 'Easy', topic: 'Hashing', status: 'Unsolved', link: 'https://leetcode.com/problems/contains-duplicate/' },
                    { id: 'neet-2', name: 'Valid Anagram', difficulty: 'Easy', topic: 'Hashing', status: 'Unsolved', link: 'https://leetcode.com/problems/valid-anagram/' },
                ]
            }
        ]
    },
    {
        id: 'company-wise',
        name: 'Company-wise Sheet',
        description: 'Problems categorized by top tech companies like Google, Amazon.',
        icon: 'Library',
        totalProblems: 200,
        solvedProblems: 0,
        topics: [
            {
                name: 'Google',
                problems: [
                    { id: 'comp-1', name: 'Unique Paths', difficulty: 'Medium', topic: 'Dynamic Programming', status: 'Unsolved', link: 'https://leetcode.com/problems/unique-paths/' },
                    { id: 'comp-2', name: 'Jump Game', difficulty: 'Medium', topic: 'Greedy', status: 'Unsolved', link: 'https://leetcode.com/problems/jump-game/' },
                ]
            }
        ]
    }
];
