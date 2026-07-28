import { createSelector, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ConversationMessage, DeleteMessageResponse, MessageEventPayload, MessageType } from "../../utils/types";
import { deleteMessageThunk, editMessageThunk, fetchMessageThunk } from "./messageThunk";
import type { RootState } from "..";

export interface MessageState {
    messages: ConversationMessage[],
    loading: boolean;
}

const initialState: MessageState = {
    messages: [],
    loading: false,
}

export const messagesSlice = createSlice({
    name: 'messages',
    initialState,
    reducers: {
        addMessage: (state, action: PayloadAction<MessageEventPayload>) => {
            console.log(state);
            console.log(action);
            const { conversation, message } = action.payload;
            const conversationMessage = state.messages.find((cm) => cm.id === conversation.id);
            conversationMessage?.messages.unshift(message);
        },
        deleteMessage: (state, action: PayloadAction<DeleteMessageResponse>) => {
            console.log('Inside deleteMessage reducer');
            const { payload } = action;
            const conversationMessages = state.messages.find((cm) => cm.id === payload.conversationId);
            if (!conversationMessages) return;
            const messageIndex = conversationMessages.messages.findIndex(
                (m) => m.id === payload.messageId
            )
            conversationMessages.messages.splice(messageIndex, 1);
        },
        editMessage: (state, action: PayloadAction<MessageType>) => {
            console.log('Edit messages');
            const message = action.payload;
            const conversationMessages = state.messages.find((cm) => cm.id === message.conversation.id);
            if (!conversationMessages) return;
            const messageIndex = conversationMessages.messages.findIndex((m) => m.id === message.id);
            conversationMessages.messages[messageIndex] = message;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchMessageThunk.fulfilled, (state, action) => {
                const { id, messages } = action.payload.data;
                const index = state.messages.findIndex((cm) => cm.id === id);
                const exists = state.messages.find((cm) => cm.id === id);
                if (exists) {
                    console.log('exists');
                    state.messages[index] = action.payload.data;
                } else {
                    state.messages.push(action.payload.data);
                }
            })
            .addCase(deleteMessageThunk.fulfilled, (state, action) => {
                const { data } = action.payload;
                const conversationMessages = state.messages.find((cm) => cm.id === data.conversationId);
                if (!conversationMessages) return;
                const messageIndex = conversationMessages.messages.findIndex(
                        (m) => m.id === data.messageId);
                conversationMessages?.messages.splice(messageIndex, 1);
            })
            .addCase(editMessageThunk.fulfilled, (state, action) => {
                console.log('editMessageThunk.fulfilled');
                const { data: message } = action.payload;
                const { id } = message.conversation;
                const conversationMessage = state.messages.find((cm) => cm.id === id);
                if (!conversationMessage) return;
                const messageIndex = conversationMessage.messages.findIndex((m) => m.id === message.id);
                console.log(messageIndex);
                conversationMessage.messages[messageIndex] = message;
                console.log('Updated Message');
            });
    }
});

const selectConversationMessages = (state: RootState) => state.messages.messages;
const selectConversationMessageId = (state: RootState, id: number) => id;

export const selectConversationMessa = createSelector(
    [selectConversationMessages, selectConversationMessageId],
    (conversationMessages, id) => conversationMessages.find((cm) => cm.id === id)
);

export const { addMessage, deleteMessage, editMessage } = messagesSlice.actions;

export default messagesSlice.reducer;