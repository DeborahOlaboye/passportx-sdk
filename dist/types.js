"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PassportXError = void 0;
class PassportXError extends Error {
    constructor(message, code, statusCode, details) {
        super(message);
        this.code = code;
        this.statusCode = statusCode;
        this.details = details;
        this.name = 'PassportXError';
        Object.setPrototypeOf(this, PassportXError.prototype);
    }
}
exports.PassportXError = PassportXError;
//# sourceMappingURL=types.js.map