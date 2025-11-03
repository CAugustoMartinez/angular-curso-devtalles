
function classDecorator<T extends {new (...args:any[]): {} }>(
    constructor: T
){
    return class extends constructor{
        newProperty = 'New Property';
        hello = 'override';
    }
}

@classDecorator
export class SuperClass {
    public myProperty: string = 'abcdefg';

    print(){
        console.log('Hola Mundo');
        
    }
}

const myClass = new SuperClass();
console.log(myClass);
