"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AllRpcExceptionsFilter = void 0;
const common_1 = require("@nestjs/common");
const rxjs_1 = require("rxjs");
let AllRpcExceptionsFilter = class AllRpcExceptionsFilter {
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const status = exception?.statusCode || exception?.status || common_1.HttpStatus.INTERNAL_SERVER_ERROR;
        const message = exception?.message || 'Internal server error';
        response.status(status).json({
            statusCode: status,
            message: message,
            error: this.getErrorName(status)
        });
        return (0, rxjs_1.throwError)(() => exception);
    }
    getErrorName(status) {
        switch (status) {
            case 400:
                return 'Bad Request';
            case 401:
                return 'Unauthorized';
            case 403:
                return 'Forbidden';
            case 404:
                return 'Not Found';
            case 409:
                return 'Conflict';
            case 500:
                return 'Internal Server Error';
            default:
                return 'Error';
        }
    }
};
exports.AllRpcExceptionsFilter = AllRpcExceptionsFilter;
exports.AllRpcExceptionsFilter = AllRpcExceptionsFilter = __decorate([
    (0, common_1.Catch)()
], AllRpcExceptionsFilter);
//# sourceMappingURL=rpc-exception.filter.js.map