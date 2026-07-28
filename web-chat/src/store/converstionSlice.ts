import type { RootState } from ".";
import { getConversations, postNewConversation } from "../utils/api";
import type { Conversation, CreateConversationParams } from "../utils/types";
import { createSlice, type PayloadAction, createAsyncThunk, createSelector } from '@reduxjs/toolkit';

interface ConversationState {
    conversations: Conversation[];
    loading: boolean
}

const initialState: ConversationState = {
    conversations: [],
    loading: false
}

export const fetchConversationsThunk = createAsyncThunk('conversations/fetch', async () => {
    return getConversations();
});

export const createConversationThunk = createAsyncThunk('conversations/create', async (data: CreateConversationParams) => {
    return postNewConversation(data);
})

export const conversationSlice = createSlice({
    name: 'conversations',
    initialState,
    reducers: {
        addConversation: (state: ConversationState, action: PayloadAction<Conversation>) => {
            console.log('addConversation');
            state.conversations.unshift(action.payload);
        }
    },
    extraReducers: (builder) => {
        builder
        .addCase(fetchConversationsThunk.fulfilled, (state, action) => {
            state.conversations = action.payload.data;
            state.loading = false;
        })
        .addCase(fetchConversationsThunk.pending, (state, _) => {
            state.loading = true;
        })
        .addCase(createConversationThunk.fulfilled, (state, action) => {
            console.log('Fulfilled');
            console.log(action.payload.data);
            state.conversations.unshift(action.payload.data);
        })
    }
});

const selectConversations = (state: RootState) => state.conversation.conversations;
const selectConversationId = (state: RootState, id: number) => id;

export const selectConversationById = createSelector(
    [selectConversations, selectConversationId],
    (conversations, conversationId) => conversations.find((c) => c.id === conversationId)
);

export const { addConversation } = conversationSlice.actions;
export default conversationSlice.reducer;