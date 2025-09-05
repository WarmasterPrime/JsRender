import StackInfo from "./StackInfo.mjs";

export default class VError extends Error {
	
	
	
	
	#level;
	#stack;
	/**
	 * Gets the error level.
	 * @type {number}
	 */
	get level() {return this.#level;}
	/**
	 * Gets the stack information.
	 * @type {StackInfo}
	 */
	get stack() {return this.#stack;}
	
	/**
	 * Creates an new instance of the VError class.
	 * @param {string} message The error message.
	 * @param {number} level The severity level to use where 0 = warning (Code can continue without issues), 1 = error (Code execution will not continue), 2 = critical (All code execution will stop. Recommend that all stored data be cleared to resolve the issue).
	 * @param {ErrorOptions} errorOptions The error options to use.
	 */
	constructor(message, level=1, errorOptions=undefined) {
		super(message, errorOptions);
		this.#level = level;
		this.#stack = new StackInfo(this.stack);
	}
	
	
	/**
	 * Creates a parameter type error message.
	 * @param {string} paramName 
	 * @param {string} expectedTypeName 
	 * @param {*} paramValue 
	 * @returns {VError}
	 */
	static paramType(paramName, expectedTypeName, paramValue) {
		return new VError(`Invalid parameter data-type received! ${paramName} must be of type "${expectedTypeName}", but received "${typeof(paramValue)}" instead.`);
	}
	/**
	 * Creates an argument null error.
	 * @param {string} paramName The name of the parameter/argument.
	 * @returns {VError}
	 */
	static argumentNull(paramName) {
		return new VError(`Argument "${paramName}" cannot be null!`);
	}
	
}
