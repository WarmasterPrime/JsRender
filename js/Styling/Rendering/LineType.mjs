
import VEnum from "../../VEnum.mjs";

export default class LineType extends VEnum {
	
	static get line() {return 0x00;}
	
	static get arc() {return 0x01;}
	
	static get arcTo() {return 0x02;}
	
	static get bezier() {return 0x04;}
	
	static get quadratic() {return 0x08;}
	
	constructor() {
		super("line", "arc", "bezier", "quadratic");
	}
	
}
