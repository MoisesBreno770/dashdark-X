import type { CardData } from '@/types/kanban';
import johnCarter from '../assets/images/tableUsers/1johnCarter.png';
import sophieMoore from '../assets/images/tableUsers/2sophieMoore.png';
import mattCannon from '../assets/images/tableUsers/3mattCannon.png';
import sandyHouston from '../assets/images/tableUsers/5sandyHouston.png';
import { formatDate } from '@/utils/formatDate';

export const authors = [
    { id: '1', name: 'John Carter', photoUrl: johnCarter },
    { id: '2', name: 'Sophie Moore', photoUrl: sophieMoore },
    { id: '3', name: 'Matt Cannon', photoUrl: mattCannon },
    { id: '4', name: 'Sandy Houston', photoUrl: sandyHouston },
];

export const arrayToDo: CardData[] = [
    {
        id: 'c1',
        title: 'Landing page design & development',
        description: 'Lorem ipsum dolor sit amet consectetur sed id massa morbi porta malesuada dictumst.',
        authors: [
            { id: '1', name: 'John Carter', photoUrl: johnCarter },
            { id: '2', name: 'Sophie Moore', photoUrl: sophieMoore },
            { id: '3', name: 'Matt Cannon', photoUrl: mattCannon },
            { id: '4', name: 'Sandy Houston', photoUrl: sandyHouston }
        ],
        comments: [
            { id: '1', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '2', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
        ],
        files: [
            { id: '1', name: 'Photo', url: '' },
            { id: '2', name: 'Photo', url: '' },
            { id: '3', name: 'Photo', url: '' },
            { id: '4', name: 'Photo', url: '' },
        ],
        checklist: [
            { id: '1', text: 'About page', done: true },
            { id: '2', text: 'Careers page', done: false },
        ],
        taskType: 'Development'
    },

    {
        id: 'c2',
        title: 'Landing page design',
        description: 'Lorem ipsum dolor sit amet consectetur sed id massa morbi porta malesuada dictumst.',
        authors: [
            { id: '1', name: 'Sophie Moore', photoUrl: sophieMoore },

        ],
        comments: [
            { id: '1', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '2', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '3', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '4', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '5', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '6', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '7', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '8', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
        ],
        files: [
            { id: '1', name: 'Photo', url: '' },
            { id: '2', name: 'Photo', url: '' },
            { id: '3', name: 'Photo', url: '' },
            { id: '4', name: 'Photo', url: '' },
            { id: '5', name: 'Photo', url: '' },
            { id: '6', name: 'Photo', url: '' },
        ],
        taskType: 'Design'
    }
];

export const arrayInProgress: CardData[] = [
    {
        id: 'c1',
        title: 'Mobile app UI/UX  design & development',
        description: 'Lorem ipsum dolor sit amet consectetur sed id massa morbi porta malesuada dictumst.',
        authors: [
            { id: '1', name: 'John Carter', photoUrl: johnCarter },
            { id: '2', name: 'Sophie Moore', photoUrl: sophieMoore },
            { id: '3', name: 'Matt Cannon', photoUrl: mattCannon },
            { id: '4', name: 'Sandy Houston', photoUrl: sandyHouston }
        ],
        comments: [
            { id: '1', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '2', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '3', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '4', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '5', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '6', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '7', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '8', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '9', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '10', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
        ],
        files: [
            { id: '1', name: 'Photo', url: '' },
            { id: '2', name: 'Photo', url: '' },
        ],
        taskType: 'Development'
    },

    {
        id: 'c2',
        title: 'Fix homepage bugs',
        description: 'Lorem ipsum dolor sit amet consectetur sed id massa morbi porta malesuada dictumst.',
        authors: [
            { id: '1', name: 'John Carter', photoUrl: johnCarter },
            { id: '2', name: 'Sophie Moore', photoUrl: sophieMoore },
            { id: '3', name: 'Matt Cannon', photoUrl: mattCannon },
            { id: '4', name: 'Sandy Houston', photoUrl: sandyHouston }
        ],
        comments: [
            { id: '1', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '2', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '3', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '4', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '5', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '6', authorId: '1', date: formatDate(new Date()), text: 'Comments' },

        ],
        files: [
            { id: '1', name: 'Photo', url: '' },
            { id: '2', name: 'Photo', url: '' },
            { id: '3', name: 'Photo', url: '' },
            { id: '4', name: 'Photo', url: '' },
            { id: '5', name: 'Photo', url: '' },
            { id: '6', name: 'Photo', url: '' },
            { id: '7', name: 'Photo', url: '' },
            { id: '8', name: 'Photo', url: '' },
            { id: '9', name: 'Photo', url: '' },
            { id: '10', name: 'Photo', url: '' },
            { id: '11', name: 'Photo', url: '' },
            { id: '12', name: 'Photo', url: '' },
        ],
        taskType: 'Development'
    },

    {
        id: 'c3',
        title: 'Landing page design',
        description: 'Lorem ipsum dolor sit amet consectetur sed id massa morbi porta malesuada dictumst.',
        authors: [
            { id: '1', name: 'John Carter', photoUrl: johnCarter },
            { id: '2', name: 'Sophie Moore', photoUrl: sophieMoore },
            { id: '3', name: 'Matt Cannon', photoUrl: mattCannon },
            { id: '4', name: 'Sandy Houston', photoUrl: sandyHouston }

        ],
        comments: [
            { id: '1', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '2', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '3', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '4', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
        ],
        files: [
            { id: '1', name: 'Photo', url: '' },
            { id: '2', name: 'Photo', url: '' },
            { id: '3', name: 'Photo', url: '' },
            { id: '4', name: 'Photo', url: '' },
            { id: '5', name: 'Photo', url: '' },
            { id: '6', name: 'Photo', url: '' },
            { id: '7', name: 'Photo', url: '' },
            { id: '8', name: 'Photo', url: '' },
        ],
        checklist: [
            { id: '1', text: 'Approved budget', done: true },
            { id: '2', text: 'Initial design review', done: false },
            { id: '3', text: 'First design concept', done: false },
            { id: '4', text: 'Second design concept', done: false },
        ],
        taskType: 'Development',
    }
];

export const arrayCompleted: CardData[] = [
    {
        id: 'c1',
        title: 'SEO campaign',
        description: 'Lorem ipsum dolor sit amet consectetur sed id massa morbi porta malesuada dictumst.',
        authors: [
            { id: '1', name: 'Sophie Moore', photoUrl: sophieMoore },
        ],
        comments: [
            { id: '1', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '2', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '3', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '4', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '5', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '6', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '7', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '8', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '9', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '10', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '11', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '12', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
        ],
        files: [
            { id: '1', name: 'Photo', url: '' },
            { id: '2', name: 'Photo', url: '' },
            { id: '3', name: 'Photo', url: '' },
            { id: '4', name: 'Photo', url: '' },
            { id: '5', name: 'Photo', url: '' },
            { id: '6', name: 'Photo', url: '' },
            { id: '7', name: 'Photo', url: '' },
            { id: '8', name: 'Photo', url: '' },
            { id: '9', name: 'Photo', url: '' },
            { id: '10', name: 'Photo', url: '' },
        ],
        taskType: 'Marketing'
    },

    {
        id: 'c2',
        title: 'Target definition meeting',
        description: 'Lorem ipsum dolor sit amet consectetur sed id massa morbi porta malesuada dictumst.',
        authors: [
            { id: '1', name: 'Matt Cannon', photoUrl: mattCannon },
            { id: '2', name: 'Sandy Houston', photoUrl: sandyHouston }
        ],
        comments: [
            { id: '1', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '2', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '3', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '4', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '5', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '6', authorId: '1', date: formatDate(new Date()), text: 'Comments' },

        ],
        files: [
            { id: '1', name: 'Photo', url: '' },
            { id: '2', name: 'Photo', url: '' },
            { id: '3', name: 'Photo', url: '' },
            { id: '4', name: 'Photo', url: '' },
            { id: '5', name: 'Photo', url: '' },
            { id: '6', name: 'Photo', url: '' },
            { id: '7', name: 'Photo', url: '' },
            { id: '8', name: 'Photo', url: '' },
            { id: '9', name: 'Photo', url: '' },
            { id: '10', name: 'Photo', url: '' },
            { id: '11', name: 'Photo', url: '' },
            { id: '12', name: 'Photo', url: '' },
            { id: '13', name: 'Photo', url: '' },
            { id: '14', name: 'Photo', url: '' },
        ],
        taskType: 'Marketing'
    },

    {
        id: 'c3',
        title: 'Launch product promotion',
        description: 'Lorem ipsum dolor sit amet consectetur sed id massa morbi porta malesuada dictumst.',
        authors: [
            { id: '1', name: 'John Carter', photoUrl: johnCarter },

        ],
        comments: [
            { id: '1', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '2', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '3', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '4', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '5', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '6', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '7', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '8', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
        ],
        files: [
            { id: '1', name: 'Photo', url: '' },
            { id: '2', name: 'Photo', url: '' },
        ],
        taskType: 'Marketing',
    },

    {
        id: 'c4',
        title: 'Landing page design',
        description: 'Lorem ipsum dolor sit amet consectetur sed id massa morbi porta malesuada dictumst.',
        authors: [
            { id: '1', name: 'Matt Cannon', photoUrl: mattCannon },
            { id: '2', name: 'Sandy Houston', photoUrl: sandyHouston }

        ],
        comments: [
            { id: '1', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
            { id: '2', authorId: '1', date: formatDate(new Date()), text: 'Comments' },
        ],
        files: [
            { id: '1', name: 'Photo', url: '' },
            { id: '2', name: 'Photo', url: '' },
            { id: '3', name: 'Photo', url: '' },
            { id: '4', name: 'Photo', url: '' },
            { id: '5', name: 'Photo', url: '' },
            { id: '6', name: 'Photo', url: '' },
            { id: '7', name: 'Photo', url: '' },
            { id: '8', name: 'Photo', url: '' },
            { id: '9', name: 'Photo', url: '' },
            { id: '10', name: 'Photo', url: '' },
            { id: '11', name: 'Photo', url: '' },
            { id: '12', name: 'Photo', url: '' },
        ],
        taskType: 'Development',
    }
];