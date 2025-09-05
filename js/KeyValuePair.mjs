
export default class KeyValuePair {
	
	#key;
	#value;
	/**
	 * Gets the associated key.
	 * @type {string}
	 */
	get key() {return this.#key;}
	/**
	 * Gets the associated value.
	 * @type {*}
	 */
	get value() {return this.#value;}
	
	/**
	 * Creates a new KeyValuePair structured object.
	 * @param {string} key The key/name to associate the value to.
	 * @param {*} value The value to associate to the key.
	 */
	constructor(key, value) {
		this.#key = key;
		this.#value = value;
	}
	
}
