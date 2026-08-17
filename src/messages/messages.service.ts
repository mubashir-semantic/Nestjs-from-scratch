import { Injectable } from '@nestjs/common';

@Injectable()
export class MessagesService {
    findAll() {
        return "Here are the messages";
    }

    findOne(id: string) {
        return `Here is the message with ID: ${id}`;
    }
}
