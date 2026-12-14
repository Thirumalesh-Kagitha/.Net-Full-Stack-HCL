
export class Storage<T> {
    private items: T[] = [];

    addItem(item: T): void {
        this.items.push(item);
        console.log("Item added to storage.");
    }

    getItem(index: number): T | undefined {
        return this.items[index];
    }

    getAllItems(): T[] {
        return [...this.items];
    }
}
