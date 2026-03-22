class Test{
  name: string;
  age: number;
  constructor(name:string, age:number)
  {
    this.name = name,
    this.age = age
  }

  isAdult():boolean{
    return this.age >= 20
  }
}

const uhyo = new Test("taro", 30)
console.log(uhyo.isAdult());
