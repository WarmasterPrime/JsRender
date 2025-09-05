import StackItem from "./StackItem.mjs";
import VArray from "./VArray.mjs";

export default class StackInfo {
	
	#items = new VArray();
	/**
	 * Gets the array of stack items.
	 * @type {VArray|TraceInfo}
	 */
	get items() {return this.#items;}
	
	/**
	 * Creates a new instance of the StackInfo object.
	 * @param {string} stackString The string obtained from the error object.
	 */
	constructor(stackString) {
		if(typeof(stackString)==="string") {
			let stackList = stackString.replaceAll(/[ ]{2,}/g, "").replaceAll(/[\n\r\f]+/g, "\n").split("\n");
			const patt = /^[\s]?at[\s]?(?<methodName>[^\s]+)[\s]+\(\<(?<source>[^\>]+)\>\:(?<lineNumber>\d+)\:(?<charPos>\d+)/gi
			for(let i=0;i<stackList.length;i++) {
				const sel = stackList[i];
				if(patt.test(sel)) {
					const m = patt.exec(sel);
					if(m.groups!==undefined && m.groups!==null) {
						const g = m.groups;
						this.items.add(new StackItem(g.methodName, g.source, g.lineNumber, g.charPos));
					}
				}
			}
		}
	}
	
}
