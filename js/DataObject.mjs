
export default class DataObject {
	
	constructor(obj) {
		let key, value;
		this.KEYS = Object.keys(obj);
		for([key, value] of Object.entries(obj))
			this[key] = value;
	}
	
}
