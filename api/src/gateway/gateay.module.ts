import { Module } from '@nestjs/common';
import { MessageGateway } from './gateway';
import { Services } from 'src/utils/constant';
import { GatewaySessionManager } from './gateway.session';

@Module({
    imports: [],
    providers: [
        MessageGateway,
        {
            provide: Services.GATEWAY_SESSION_MANAGER,
            useClass: GatewaySessionManager,
        },
    ],
    exports: [
        MessageGateway,
        {
            provide: Services.GATEWAY_SESSION_MANAGER,
            useClass: GatewaySessionManager,
        },
    ],
})
export class GatewayModule { }