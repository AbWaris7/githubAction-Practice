function greet(name) {
    if (typeof name !== 'string' || name.trim() === '') {
        throw new Error('Name is required');
    }

    return `Hello, ${name}!`;
}

module.exports = { greet };
