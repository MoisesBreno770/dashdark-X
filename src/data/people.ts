import eddie from '../assets/images/searchPeople/eddie.png';
import alexey from '../assets/images/searchPeople/alexey.png';
import anton from '../assets/images/searchPeople/anton.png';

export type ArrayPeople = {
    img: string;
    name: string;
    email: string;
}

export const peopleSearchBar: ArrayPeople[] = [
    { img: eddie, name: 'Eddie Lobanovskiy', email: 'laboanovskiy@gmail.com' },
    { img: alexey, name: 'Alexey Stave', email: 'alexeyst@gmail.com' },
    { img: anton, name: 'Anton Tkacheve', email: 'tkacheveanton@gmail.com' },
]