export interface Member {
    id: string;
    name: string;
    avatar?: string;
    role: 'admin' | 'member' | 'mentor';
}

export interface Message {
    id: string;
    text: string;
    author: string;
    timestamp: string;
}

export interface Doubt {
    id: string;
    question: string;
    author: string;
    replies: { text: string; author: string; timestamp: string }[];
}

export interface Resource {
    id: string;
    title: string;
    type: 'link' | 'file';
    link: string;
}

export interface Group {
    id: string;
    name: string;
    category: 'DSA' | 'Web Development' | 'Machine Learning' | 'AI' | 'College Subjects' | 'Hackathons' | 'Open Study' | 'Other';
    description: string;
    membersCount: number;
    maxMembers: number;
    isAdmin: boolean;
    isMentorLed: boolean;
    mentorName?: string;
    mentorSkills?: string[];
    sessionFrequency?: string;
    tags: string[];
    isJoined: boolean;
}

export const mockGroups: Group[] = [
    {
        id: 'g1',
        name: 'DSA Mastery 2024',
        category: 'DSA',
        description: 'Solving 2 matching problems daily from Striver A2Z sheet. Join for daily accountability!',
        membersCount: 45,
        maxMembers: 100,
        isAdmin: false,
        isMentorLed: false,
        tags: ['LeetCode', 'Striver', 'Daily'],
        isJoined: true
    },
    {
        id: 'g2',
        name: 'React Advanced Patterns',
        category: 'Web Development',
        description: 'Deep dive into specialized hooks, performance optimization, and clean architecture.',
        membersCount: 28,
        maxMembers: 50,
        isAdmin: true,
        isMentorLed: false,
        tags: ['React', 'Frontend'],
        isJoined: true
    },
    {
        id: 'm1',
        name: 'AI/ML Career Track',
        category: 'Machine Learning',
        description: 'Intensive mentorship batch for folks transitioning to AI/ML roles.',
        membersCount: 12,
        maxMembers: 15,
        isAdmin: false,
        isMentorLed: true,
        mentorName: 'Dr. Arjun Sharma',
        mentorSkills: ['PyTorch', 'Computer Vision', 'NLP'],
        sessionFrequency: '2 sessions/week',
        tags: ['Career', 'Mentorship'],
        isJoined: false
    },
    {
        id: 'g3',
        name: 'Semester 4 Exam Prep',
        category: 'College Subjects',
        description: 'Preparing for DBMS and OS finals. Shared notes and PYQs available.',
        membersCount: 150,
        maxMembers: 500,
        isAdmin: false,
        isMentorLed: false,
        tags: ['Exams', 'DBMS', 'OS'],
        isJoined: false
    },
    {
        id: 'm2',
        name: 'Full Stack Mentorship',
        category: 'Web Development',
        description: 'Zero to Hero in MERN stack with real-world production projects.',
        membersCount: 8,
        maxMembers: 20,
        isAdmin: false,
        isMentorLed: true,
        mentorName: 'Sarah Jenkins',
        mentorSkills: ['Node.js', 'Next.js', 'AWS'],
        sessionFrequency: 'Daily check-ins',
        tags: ['Mentorship', 'MERN'],
        isJoined: false
    }
];

export const mockDiscussions: Record<string, Message[]> = {
    'g1': [
        { id: '1', author: 'Rahul S.', text: 'Did anyone solve the 3-sum problem today?', timestamp: '2:30 PM' },
        { id: '2', author: 'Priya K.', text: 'Yes! The sorting + two-pointer approach worked perfectly.', timestamp: '2:45 PM' },
        { id: '3', author: 'Rahul S.', text: 'Nice, I was getting TLE with nested loops.', timestamp: '2:47 PM' }
    ],
    'g2': [
        { id: '1', author: 'Admin', text: 'Welcome to the React group! Tomorrow we discuss useSyncExternalStore.', timestamp: '10:00 AM' }
    ]
};

export const mockDoubts: Record<string, Doubt[]> = {
    'g1': [
        {
            id: 'd1',
            question: 'Why is time complexity of Merge Sort O(N log N)?',
            author: 'Amit V.',
            replies: [
                { author: 'Sonal M.', text: 'Because it divides the array into half at each step (log N) and takes O(N) to merge them.', timestamp: '1 hour ago' }
            ]
        }
    ]
};

export const mockResources: Record<string, Resource[]> = {
    'g1': [
        { id: 'r1', title: 'Striver A2Z Sheet PDF', type: 'file', link: '#' },
        { id: 'r2', title: 'Dynamic Programming Patterns', type: 'link', link: 'https://leetcode.com/discuss/general-discussion/458695/dynamic-programming-patterns' }
    ]
};
