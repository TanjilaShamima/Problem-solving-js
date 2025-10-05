const findAllNullValue = (input, parentKey="") => {
	const paths = [];
	
	if(input === null) {
		paths.push(parentPath || "root");
		return paths
	}
	
	if(Array.isArray(input)) {
		for(let i = 0; i<input.length; i++) {
			const tempItem = input[i];
			const newPath = parentKey ? `${parentKey}[${i}]` : `[${i}]`;
			
			if(tempItem === null) {
				paths.push(newPath);
			}
			else if(tempItem && typeof tempItem === 'object' || Array.isArray(tempItem)){
				paths.push(...findAllNullValue(tempItem, newPath));
			}
		}
	}
	
	else if(typeof input === 'object') {
		const allKeys = Object.keys(input);
		for(const key of allKeys) {
			const temp = input[key];
			const tempPath = parentKey ? `${parentKey}.${key}` : key;
			
			if(temp === null) {
				paths.push(tempPath);
			} 
			else if(temp && typeof temp === 'object' || Array.isArray(temp)){
				paths.push(...findAllNullValue(temp, tempPath));
			}
		}
	}
	
	return paths;
}

const nullPaths = findAllNullValue(data);