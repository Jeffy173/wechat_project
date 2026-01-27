function formated(template, ...args) {
    if (args.length === 0) return template;
    
    if (args.length === 1 && typeof args[0] === 'object' && !Array.isArray(args[0])) {
        const params = args[0];
        return template.replace(/\{(\w+)\}/g, (match, key) => {
            const value = params[key];
            return value !== undefined ? value : match;
        });
    }
    
    if (template.includes('{}')) {
        let index = 0;
        return template.replace(/{}/g, () => {
            return args[index++] !== undefined ? args[index-1] : '{}';
        });
    }
    
    return template.replace(/\{(\d+)\}/g, (match, num) => {
        const index = parseInt(num, 10);
        return args[index] !== undefined ? args[index] : match;
    });
}

window.functions={
    formated,
};
