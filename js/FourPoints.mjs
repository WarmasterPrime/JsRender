
export default class FourPoints {
	
	static #typeInvalidError = new Error("Value must be of type \"number\".");
	
	#top=0;
	#bottom=0;
	#left=0;
	#right=0;
	/**
	 * Gets/Sets the border size.
	 * @type {number}
	 */
	get top() {return this.#top;}
	/**
	 * Gets/Sets the border size.
	 * @type {number}
	 */
	set top(value) {
		if(typeof(value)!=="number")
			throw BorderSize.#typeInvalidError;
		this.#top = value;
	}
	
	/**
	 * Gets/Sets the border size.
	 * @type {number}
	 */
	get bottom() {return this.#bottom;}
	/**
	 * Gets/Sets the border size.
	 * @type {number}
	 */
	set bottom(value) {
		if(typeof(value)!=="number")
			throw BorderSize.#typeInvalidError;
		this.#bottom = value;
	}
	
	/**
	 * Gets/Sets the border size.
	 * @type {number}
	 */
	get left() {return this.#left;}
	/**
	 * Gets/Sets the border size.
	 * @type {number}
	 */
	set left(value) {
		if(typeof(value)!=="number")
			throw BorderSize.#typeInvalidError;
		this.#left = value;
	}
	
	/**
	 * Gets/Sets the border size.
	 * @type {number}
	 */
	get right() {return this.#right;}
	/**
	 * Gets/Sets the border size.
	 * @type {number}
	 */
	set right(value) {
		if(typeof(value)!=="number")
			throw BorderSize.#typeInvalidError;
		this.#right = value;
	}
	
	/**
	 * Creates a new structured object that managed four points.
	 * @param {number} top 
	 * @param {number} bottom 
	 * @param {number} left 
	 * @param {number} right 
	 */
	constructor(top, bottom, left, right) {
		this.top = top;
		this.bottom = bottom;
		this.left = left;
		this.right = right;
	}
	
}
