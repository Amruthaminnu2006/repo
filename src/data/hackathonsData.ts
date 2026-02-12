export interface Hackathon {
    id: string;
    name: string;
    mode: 'Online' | 'Offline';
    deadline: string;
    prizePool: string;
    description: string;
    domain: 'AI' | 'Web' | 'Open Innovation';
    location?: string;
    organizer: string;
    status: 'Active' | 'Upcoming' | 'Ending Soon';
}

export const mockHackathons: Hackathon[] = [
    {
        id: 'h1',
        name: 'AI Gen-Next Global',
        mode: 'Online',
        deadline: 'Feb 25, 2024',
        prizePool: '$50,000',
        description: 'Build the next generation of generative AI applications using multimodal models.',
        domain: 'AI',
        organizer: 'Tech giant Corp',
        status: 'Active'
    },
    {
        id: 'h2',
        name: 'Web3 Future Build',
        mode: 'Online',
        deadline: 'Mar 10, 2024',
        prizePool: '$30,000',
        description: 'Develop decentralized applications for the future of the open web.',
        domain: 'Web',
        organizer: 'Blockchain Foundation',
        status: 'Upcoming'
    },
    {
        id: 'h3',
        name: 'Urban Innovate 2024',
        mode: 'Offline',
        deadline: 'Feb 18, 2024',
        prizePool: '₹5,00,000',
        description: 'Solving urban challenges through hardware and software innovation.',
        domain: 'Open Innovation',
        location: 'Bangalore, India',
        organizer: 'City Council',
        status: 'Ending Soon'
    }
];
