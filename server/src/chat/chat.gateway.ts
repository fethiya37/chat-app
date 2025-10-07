import {
  WebSocketGateway, SubscribeMessage, WebSocketServer,
  OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service';

@WebSocketGateway({ cors: { origin: '*' } })
export class ChatGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() server: Server;

  constructor(private chatService: ChatService) { }

  afterInit() {
    console.log('✅ Socket gateway initialized');
  }

  handleConnection(client: Socket) {
    console.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('send_message')
  async handleSendMessage(
    client: Socket,
    payload: { sender: string; content: string },
  ) {
    const msg = await this.chatService.saveMessage(payload.sender, payload.content);
    this.server.emit('receive_message', msg);
  }

  @SubscribeMessage('load_messages')
  async handleLoadMessages() {
    const msgs = await this.chatService.getMessages();
    this.server.emit('load_messages', msgs);
  }

}
