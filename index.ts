// let a = 1;
// const b: [number] = [1]
// const func = (x:number):number => x * 2;
// console.log(func(a))

// //hàm trả về lời hứa (promise)
// const fetData = async (url: string): Promise<string> => {
//   try{
//     const res = await fetch(url);
//     return url
//   }
//   catch(err){
//     return "error"
//   }
// };
// fetData('andev')
// //----------------------------------------

// // thuộc tính tùy chọn (optional properties)
// const op = (obj: {a?: number, b?: number}) =>{
//   if(obj.b) obj.b += 1
// }
// op({a: 1})

// const printId = ({id} :{id: string | number}) => "Your ID is: " + id;
// console.log(printId({id: 200}));


// //type alias
// type User = {
//   username: string,
//   id: number
// };
// const print2 = (username: string): User => ({username, id: 1});
// console.log(print2("anddev"))

// type ID = User & {role: string}
// const print3 = (username: string, role: string): ID => ({username, id: 1, role});
// console.log(print3("anddev", "admin"))

// //----------------------------------------

// // interface
// interface UserInterface {
//   username: string,
//   id: number
// }

// interface AdminInterface extends UserInterface {
//   role: string
// }
// interface AdminInterface {
//   isAdmin: boolean
// }
// const print4 = (username: string): UserInterface => ({username, id: 1});

// //hàm chung (Generic Functions)
// const s = <T>(arr: T[]): T | undefined => arr[0];
// console.log(s([1,2,3]))
// console.log(s(["a","b","c"]))

// const map = <T, U>(arr: T[], fn: (x: T) => U): U[] => {
//   return arr.map(fn)
// }
// console.log(map([1,2,3], x => x.toString()))


function padleft(padding: string | number, input: string): string {
  if( typeof padding === "number") {
    return " ".repeat(padding) + input;
  }
  return padding + input;
}

console.log(padleft(4, "hello"));

function printAll(strs: string | string[] | null) {
  if (strs && typeof strs === "object") {
    for (const s of strs) {
      console.log(s);
    }
  } else if (typeof strs === "string") {
    console.log(strs);
  }
}
printAll(["a", "b", "c"]);
printAll("hello");
// printAll(null);

function multyplyAll(values: number[] | null, factor: number): number[] | null {
  if(!values) {
    return values;
  } else {
    return values.map(v => v * factor);
  }
}