import { Controller, Get, Param } from '@nestjs/common';

@Controller('messages')
export class MessagesController {
    @Get()
    listMessages() {
        return "Here are 1 messages";
    }

    @Get('new')
    getNewMessages() {
        return "Here are 1 new messages";
    }

    @Get(':id/:userId/:action')
    getMessage(@Param('id') id: string, @Param('userId') userId: string, @Param('action') action: string) {
        return `<h1>Message ID: ${id}, belonging to User ID: ${userId}, Action: ${action}</h1>`;
    }
}
