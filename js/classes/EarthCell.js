import { Cell } from './Cell.js';

export class EarthCell extends Cell {  // ← Ключевое слово export
    constructor(x, y) {
        super('earth', x, y);
        this.moisture = 10;
    }
}