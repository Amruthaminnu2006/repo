export interface TeamMember {
    id: string;
    name: string;
    role: string;
    avatar?: string;
}

export interface TeamTask {
    id: string;
    title: string;
    status: 'Todo' | 'Doing' | 'Done';
    assignee: string;
}

export interface TeamResource {
    id: string;
    title: string;
    type: 'link' | 'doc';
    link: string;
}

export interface TeamRecruitment {
    id: string;
    hackathonName: string;
    requiredSkills: string[];
    teamSizeNeeded: number;
    currentMembers: number;
    description: string;
    author: string;
}

export interface TeamRoom {
    id: string;
    teamName: string;
    hackathonId: string;
    members: TeamMember[];
    tasks: TeamTask[];
    resources: TeamResource[];
}

export const mockRecruitments: TeamRecruitment[] = [
    {
        id: 'tr1',
        hackathonName: 'AI Gen-Next Global',
        requiredSkills: ['Python', 'PyTorch', 'FastAPI'],
        teamSizeNeeded: 4,
        currentMembers: 2,
        description: 'Looking for a backend dev and an ML engineer to build a RAG-based legal assistant.',
        author: 'Sarah J.'
    },
    {
        id: 'tr2',
        hackathonName: 'Web3 Future Build',
        requiredSkills: ['Solidity', 'React', 'Ethers.js'],
        teamSizeNeeded: 3,
        currentMembers: 1,
        description: 'Building a DAO governance tool. Need a smart contract wiz!',
        author: 'Alex P.'
    }
];

export const mockTeamRooms: Record<string, TeamRoom> = {
    't1': {
        id: 't1',
        teamName: 'Neural Ninjas',
        hackathonId: 'h1',
        members: [
            { id: 'u1', name: 'Sarah J.', role: 'Team Lead / ML' },
            { id: 'u2', name: 'Mike R.', role: 'Frontend' }
        ],
        tasks: [
            { id: 'tk1', title: 'Setup GitHub Repo', status: 'Done', assignee: 'Sarah J.' },
            { id: 'tk2', title: 'Design System Prompts', status: 'Doing', assignee: 'Sarah J.' },
            { id: 'tk3', title: 'Integration with Vector DB', status: 'Todo', assignee: 'Mike R.' }
        ],
        resources: [
            { id: 'res1', title: 'Project Proposal', type: 'doc', link: '#' },
            { id: 'res2', title: 'Model Architecture PDF', type: 'doc', link: '#' }
        ]
    }
};
