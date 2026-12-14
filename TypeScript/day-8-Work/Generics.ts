function addition<M,N,O>(a: M, b: N, c:O): Object {

    return {
        aValue: a,
        bValue: b,
        cValue: c
    }
}   

console.log(addition<Number, String, string>(50,"sai","sai@gmail.com"));
// generics in class

class List<T> {
    data: T;
    list: T[];
    constructor(data: T) {
        this.data = data;
        this.list = [];
    }
    public pushElement(data:T){
        this.list.push(data);
        
    }
    getElement(): T[] {
        return this.list;
    }

    }
    let l1:List<number> =new List<number>(10);
    l1.pushElement(20)
