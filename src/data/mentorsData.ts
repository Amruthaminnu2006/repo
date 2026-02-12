export interface Mentor {
    id: string;
    name: string;
    skills: string[];
    experience: string;
    domain: string;
    availability: string;
    avatar?: string;
}

export interface MentorRequest {
    id: string;
    teamName: string;
    hackathonName: string;
    domainHelp: string;
    description: string;
    status: 'Pending' | 'Accepted' | 'Completed';
}

export const mockMentors: Mentor[] = [
    {
        id: 'm1',
        name: 'David Chen',
        skills: ['Deep Learning', 'Computer Vision', 'TensorFlow'],
        experience: 'Senior ML Engineer @ Meta',
        domain: 'AI/ML',
        availability: 'Weekends 10 AM - 2 PM'
    },
    {
        id: 'm2',
        name: 'Elena Rodriguez',
        skills: ['React', 'Next.js', 'PostgreSQL'],
        experience: 'Founder of BuildFlow',
        domain: 'Full Stack Web',
        availability: 'Daily 6 PM - 8 PM'
    },
    {
        id: 'm3',
        name: 'Satoshi Nakamoto',
        skills: ['Solidity', 'Cryptography', 'Go'],
        experience: 'Core Dev @ Ethereum',
        domain: 'Blockchain',
        availability: 'On-demand'
    }
];

export const mockMentorRequests: MentorRequest[] = [
    {
        id: 'mr1',
        teamName: 'Neural Ninjas',
        hackathonName: 'AI Gen-Next Global',
        domainHelp: 'Model Fine-tuning',
        description: 'Need help optimizing our Llama-2 fine-tuning on consumer hardware.',
        status: 'Pending'
    }
];
