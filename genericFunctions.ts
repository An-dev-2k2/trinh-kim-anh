function lastElement<T>(arr: T[]): T | undefined {
  return arr.length ? arr[arr.length - 1] : undefined;
}

console.log(lastElement([1, 2, 3]));

function wrapInArray<T>(value: T): T[] {
  return [value];
}
console.log(wrapInArray("hello"));

const mergeObjects = <T, U>(obj1: T, obj2: U): T & U => {
  return {...obj1, ...obj2};
}