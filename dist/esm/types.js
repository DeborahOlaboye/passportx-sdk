export class PassportXError extends Error {
    constructor(message, code, statusCode, details) {
        super(message);
        this.code = code;
        this.statusCode = statusCode;
        this.details = details;
        this.name = 'PassportXError';
        Object.setPrototypeOf(this, PassportXError.prototype);
    }
}
//# sourceMappingURL=types.js.map