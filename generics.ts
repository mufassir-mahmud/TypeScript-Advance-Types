type GenericArray<T> = Array<T>

const friends : GenericArray<string> = ["Mr.X", "Mr.Y", "Mr.Z"];
const roll : GenericArray<number> = [1,2,3];
const isEligableList : GenericArray<boolean> = [true,false];

type Coordinates<X,Y> = [X,Y];

const coordinates1: Coordinates<number,number> = [20,30];
const coordinates2: Coordinates<string,string> = ["20","30"];

const userList: GenericArray<{name: string; age: number}> = [
    {
        name: 'Mr.X',
        age: 23
    },
    {
          name: 'Mr.Y',
        age: 4
    }
]