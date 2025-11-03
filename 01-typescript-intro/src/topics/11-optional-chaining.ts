

export interface Passenger{
    name: string;
    children: string[];
}

const passenger1: Passenger = {
    name: 'Cesar',
    children: []
}

const passenger2: Passenger = {
    name: 'Manuel',
    children: ['Natalia', 'Mercedez'],
}

const getChildrenNumber = (passenger: Passenger): number => {
    // const howManyChildren = passenger.children?.length || 0;
    const howManyChildren = passenger.children!.length;

    console.log(passenger.name, howManyChildren);
    
    return howManyChildren;
}

getChildrenNumber(passenger1);