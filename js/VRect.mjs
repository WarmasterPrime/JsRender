import VPoint from "./VPoint.mjs";
import VSize from "./VSize.mjs";

export default class VRect {
	
	#location = new VPoint(0, 0);
	#size = new VSize(0, 0);
	
	get location() {return this.#location;}
	
	get top() {return this.location.y;}
	
	set top(value) {
		if(typeof(value)!=="number")
			throw new Error("Value must be of type number.");
		this.location.y = value;
	}
	
	get left() {return this.location.x;}
	
	set left(value) {
		if(typeof(value)!=="number")
			throw new Error("Value must be of type number.");
		this.location.x = value;
	}
	
	get size() {return this.#size;}
	
	get width() {return this.#size.width;}
	
	set width(value) {
		if(typeof(value)!=="number")
			throw new Error("Value must be of type number.");
		this.#size.width = value;
	}
	
	get height() {return this.#size.height;}
	
	set height(value) {
		if(typeof(value)!=="number")
			throw new Error("Value must be of type number.");
		this.#size.height = value;
	}
	
	constructor(x, y, width, height) {
		this.#location.x = x;
		this.#location.y = y;
		this.#size.width = width;
		this.#size.height = height;
	}
	
}
