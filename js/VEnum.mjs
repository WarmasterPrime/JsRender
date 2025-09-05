
export default class VEnum {
	
	constructor(...values) {
		for(let i=0;i<values.length;i++) {
			Object.defineProperty(this, values[i].toString(), {
				value:Math.pow(2, i),
				writable: false,
				configurable: false,
				enumerable: false,
			});
			Object.defineProperty(this.constructor, values[i].toString(), {
				value:Math.pow(2, i),
				writable: false,
				configurable: false,
				enumerable: false,
			});
		}
	}
	
}
