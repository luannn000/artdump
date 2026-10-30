import { Injectable } from '@nestjs/common';
import { WsResponse } from '@nestjs/websockets';
import { Socket } from 'net';

@Injectable()
export class RoomsService {
  async enterRoom(client: Socket, code: string): Promise<WsResponse<string>> {
    return { event: 'rooms.entered', data: 'Usuário entrou na sala' };
  }
}
