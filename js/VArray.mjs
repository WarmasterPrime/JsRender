
export default class VArray {
	
	#length = 0;
	
	get length() {return this.#length;}
	
	constructor() {
		this.#length = 0;
	}
	
	/**
	 * Adds an interest.
	 * @param {Interest|string} value The interest to add.
	 */
	add(value) {
		this[this.#length] = value;
		this.#length++;
	}
	/**
	 * Determines if the value exists within this collection.
	 * @param {*} value 
	 * @returns 
	 */
	contains(value) {
		for(let i=0;i<this.#length;i++)
			if(this[i]===value)
				return true;
		return false;
	}
	/**
	 * Removes a value from the collection.
	 * @param {*} value 
	 */
	remove(value) {
		for(let i=0;i<this.#length;i++)
			if(this[i]===value) {
				delete this[i];
				this.#length--;
			}
	}
	/**
	 * Removes the value at the given index position.
	 * @param {number} index 
	 */
	removeAt(index) {
		for(let i=0;i<this.#length;i++)
			if(i===index) {
				delete this[i];
				this.#length--;
			}
	}
	/**
	 * Purges the contents of this array.
	 */
	clear() {
		for(let i=0;i<this.length;i++) {
			delete this[i];
			this.#length--;
		}
	}
	/**
	 * Gets the index position of the first occurence of an item that passes the predicate function.
	 * @param {Function} predicate The predicate function to run on each item in the array.
	 * @returns {number}
	 */
	indexOf(predicate) {
		if(!(predicate instanceof Function))
			throw new Error("The predicate value must be of type Function.");
		for(let i=0;i<this.length;i++)
			if(predicate.call(this, this[i]))
				return i;
		return -1;
	}
	/**
	 * Determines if any of the items in the array pass the predicate.
	 * @param {Function} predicate The predicate function to run on each item in the array.
	 * @returns {boolean}
	 */
	any(predicate) {
		if(!(predicate instanceof Function))
			throw new Error("The predicate value must be of type Function.");
		for(let i=0;i<this.length;i++)
			if(predicate.call(this, this[i]))
				return true;
		return false;
	}
	/**
	 * Determines if all of the items in the array pass the predicate.
	 * @param {Function} predicate The predicate function to run on each item in the array.
	 * @returns {boolean}
	 */
	all(predicate) {
		if(!(predicate instanceof Function))
			throw new Error("The predicate value must be of type Function.");
		for(let i=0;i<this.length;i++)
			if(!predicate.call(this, this[i]))
				return false;
		return true;
	}
	/**
	 * Iterates through the items in the array (Designed to be used for mass modifications).
	 * @param {Function} predicate The predicate function to run on each item in the array.
	 */
	iterate(predicate) {
		if(!(predicate instanceof Function))
			throw new Error("The predicate value must be of type Function.");
		for(let i=0;i<this.length;i++)
			predicate.call(this, i);
	}
	/**
	 * Copies the contents from one VArray object to this one.
	 * @param {VArray} arrayObject 
	 */
	copyFrom(arrayObject) {
		for(let i=0;i<arrayObject.length;i++)
			this.add(arrayObject[i]);
	}
	/**
	 * Gets the first item that passes the predicate function.
	 * @param {Function} predicate The predicate function to run on each item in the array.
	 * @return {*|undefined}
	 */
	first(predicate) {
		if(!(predicate instanceof Function))
			throw new Error("The predicate value must be of type Function.");
		for(let i=0;i<this.length;i++)
			if(predicate.call(this, this[i]))
				return this[i];
		return undefined;
	}
	
}
