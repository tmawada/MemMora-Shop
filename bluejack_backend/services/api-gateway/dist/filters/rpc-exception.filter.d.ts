import { RpcExceptionFilter, ArgumentsHost } from '@nestjs/common';
import { Observable } from 'rxjs';
export declare class AllRpcExceptionsFilter implements RpcExceptionFilter {
    catch(exception: any, host: ArgumentsHost): Observable<any>;
    private getErrorName;
}
