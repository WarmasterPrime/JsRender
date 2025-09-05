
export default class StackItem {
	
	#method;
	#source;
	#line;
	#char;
	/**
	 * Gets the name of the method/function.
	 * @type {string}
	 */
	get method() {return this.#method;}
	/**
	 * Gets the source that invoked the method.
	 * @type {string}
	 */
	get source() {return this.#source;}
	/**
	 * Gets the line number.
	 * @type {number}
	 */
	get line() {return this.#line;}
	/**
	 * Gets the character position.
	 * @type {number}
	 */
	get char() {return this.#char;}
	
	/**
	 * Creates a new instance of the TraceInfo structured object.
	 * @param {string} methodName 
	 * @param {string} source 
	 * @param {number} lineNumber 
	 * @param {number} characterPosition 
	 */
	constructor(methodName, source, lineNumber, characterPosition) {
		this.#method = methodName;
		this.#source = source;
		this.#line = lineNumber;
		this.#char = characterPosition;
	}
	
}
