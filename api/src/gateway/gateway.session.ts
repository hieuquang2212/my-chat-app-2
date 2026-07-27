import { Injectable } from "@nestjs/common";
import { AuthenticatedSocket } from "src/utils/interface";

export interface IGatewaySessionManager {
    getUserSocket(id: number): AuthenticatedSocket | undefined;
    setUserSocket(id: number, socket: AuthenticatedSocket): void;
    removeUserSocket(id: number): void;
    getSockets(): Map<number, AuthenticatedSocket>;
}

@Injectable()
export class GatewaySessionManager implements IGatewaySessionManager {
    private readonly sessions: Map<number, AuthenticatedSocket> = new Map();

    getUserSocket(id: number): AuthenticatedSocket | undefined {
        return this.sessions.get(id);
    }

    setUserSocket(userId: number, socket: AuthenticatedSocket): void {
        this.sessions.set(userId, socket)
    }

    removeUserSocket(id: number): void {
        this.sessions.delete(id);
    }

    getSockets(): Map<number, AuthenticatedSocket> {
        return this.sessions;
    }
}