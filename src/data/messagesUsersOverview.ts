import johnCarter from '../assets/images/tableUsers/1johnCarter.png';
import woman from '../assets/images/woman.png';
import mattCannon from '../assets/images/tableUsers/3mattCannon.png';
import sandyHouston from '../assets/images/tableUsers/5sandyHouston.png';
import andySmith from '../assets/images/tableUsers/6andySmith.png';
import ernestHouston from '../assets/images/tableUsers/10ernestHouston.png';
import sophieMoore from '../assets/images/tableUsers/2sophieMoore.png';
import grahamHills from '../assets/images/tableUsers/4grahamHills.png';
import patrickMeyer from '../assets/images/tableUsers/8patrickMeyer.png';
import imgPcMessage from '../assets/images/imgPcMessage.png';

export interface Message {
  id: number;
  sender: string;
  text?: string;
  file?: string;
  image?: string;
  type: 'text' | 'file' | 'image';
  time: string;
}

export type MessagesByContact = {
  [contactId: number]: Message[];
};

export interface Contact {
  id: number;
  name: string;
  email: string;
  avatar: string;
  online: boolean
}

export const contacts: Contact[] = [
  { id: 1, name: "Sophie Moore", email: '@sophiemoore', avatar: sophieMoore, online: true },
  { id: 2, name: "John Carter", email: '@janesmith', avatar: johnCarter, online: true },
  { id: 3, name: "Woman", email: '@woman', avatar: woman, online: true },
  { id: 4, name: "Matt Cannon", email: '@mattCannon', avatar: mattCannon, online: true },
  { id: 5, name: "Sandy Houston", email: '@sandyHouston', avatar: sandyHouston, online: true },
  { id: 6, name: "andySmith", email: '@andySmith', avatar: andySmith, online: true },
  { id: 7, name: "Ernest Houston", email: '@ernestHouston', avatar: ernestHouston, online: true },
  { id: 8, name: "Patrick Meyer", email: '@patrickMeyer', avatar: patrickMeyer, online: true },
  { id: 9, name: "Graham Hills", email: '@grahamHills', avatar: grahamHills, online: true },
];

export const initialMessages: MessagesByContact = {
  1: [
    {
      id: 1,
      sender: "them",
      text: "Hello John! Hope you're doing well. I need your help with some reports, are you available for a call later today?",
      type: "text" as const,
      time: "10:39 AM"
    },
    {
      id: 2,
      sender: "them",
      text: "Thank you",
      type: "text" as const,
      time: "10:39 AM"
    },

    {
      id: 3,
      sender: "me",
      text: "Hey Sophie! How are you?",
      type: "text" as const,
      time: "10:40 AM"
    },

    {
      id: 4,
      sender: "me",
      text: "For sure, I’ll be free after mid-day, let me know what time works for you",
      type: "text" as const,
      time: "10:41 AM"
    },

    {
      id: 5,
      sender: "them",
      text: "What about 2:00 PM? Works for you? ",
      type: "text" as const,
      time: "10:41 AM"
    },

    {
      id: 6,
      sender: 'me',
      image: imgPcMessage,
      type: "image" as const,
      time: '10:42 AM'
    },

    {
      id: 7,
      sender: "them",
      file: "analytics-reports.pdf",
      type: "file" as const,
      time: "10:43 AM"
    },
  ],
  2: [
    {
      id: 1,
      sender: "them",
      text: "Oi! Está disponível para uma reunião hoje?",
      type: "text" as const,
      time: "09:30 AM"
    },
    {
      id: 2,
      sender: "me",
      text: "Sim, depois das 14h posso.",
      type: "text" as const,
      time: "09:35 AM"
    }
  ],

  3: [
    {
      id: 1,
      sender: "them",
      text: "Oi! Está disponível para uma reunião hoje?",
      type: "text" as const,
      time: "09:30 AM"
    },
    {
      id: 2,
      sender: "me",
      text: "Sim, depois das 14h posso.",
      type: "text" as const,
      time: "09:35 AM"
    }
  ],

  4: [
    {
      id: 1,
      sender: "them",
      text: "Oi! Está disponível para uma reunião hoje?",
      type: "text" as const,
      time: "09:30 AM"
    },
    {
      id: 2,
      sender: "me",
      text: "Sim, depois das 14h posso.",
      type: "text" as const,
      time: "09:35 AM"
    }
  ],

  5: [
    {
      id: 1,
      sender: "them",
      text: "Oi! Está disponível para uma reunião hoje?",
      type: "text" as const,
      time: "09:30 AM"
    },
    {
      id: 2,
      sender: "me",
      text: "Sim, depois das 14h posso.",
      type: "text" as const,
      time: "09:35 AM"
    }
  ],

  6: [
    {
      id: 1,
      sender: "them",
      text: "Oi! Está disponível para uma reunião hoje?",
      type: "text" as const,
      time: "09:30 AM"
    },
    {
      id: 2,
      sender: "me",
      text: "Sim, depois das 14h posso.",
      type: "text" as const,
      time: "09:35 AM"
    }
  ],

  7: [
    {
      id: 1,
      sender: "them",
      text: "Oi! Está disponível para uma reunião hoje?",
      type: "text" as const,
      time: "09:30 AM"
    },
    {
      id: 2,
      sender: "me",
      text: "Sim, depois das 14h posso.",
      type: "text" as const,
      time: "09:35 AM"
    }
  ],

  8: [
    {
      id: 1,
      sender: "them",
      text: "Oi! Está disponível para uma reunião hoje?",
      type: "text" as const,
      time: "09:30 AM"
    },
    {
      id: 2,
      sender: "me",
      text: "Sim, depois das 14h posso.",
      type: "text" as const,
      time: "09:35 AM"
    }
  ],

  9: [
    {
      id: 1,
      sender: "them",
      text: "Oi! Está disponível para uma reunião hoje?",
      type: "text" as const,
      time: "09:30 AM"
    },
    {
      id: 2,
      sender: "me",
      text: "Sim, depois das 14h posso.",
      type: "text" as const,
      time: "09:35 AM"
    }
  ]
};