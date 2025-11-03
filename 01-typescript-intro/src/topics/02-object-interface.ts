
const skill : string[] = ['bash', 'counter', 'healing'];

interface Character {
    name: string;
    hp: number;
    skills: string[];
    hometown?: string;
}

const Strider: Character = {
    name: 'Strider',
    hp: 100,
    skills: ['bash', 'counter'],
}

Strider.hometown = 'Rivendale';

console.table(Strider);






export{};