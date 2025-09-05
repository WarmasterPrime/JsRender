import BorderType from "./BorderType.mjs";

export default class BorderStyle {
	
	#borderType;
	
	get borderType() {return this.#borderType;}
	/**
	 * 
	 * @type {BorderType}
	 */
	set borderType(value) {
		if(!(value instanceof BorderType))
			throw new Error("Value must be of type BorderType.");
		this.#borderType = value;
	}
	
	constructor() {
		
	}
	
}
