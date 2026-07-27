import type { ConversationType } from "../utils/types";
import { createSlice ,type PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from ".";

export interface SelectedConversationTypeState {
    type: ConversationType;
}

const initialState: SelectedConversationTypeState = {
    type: 'private'
}

export const selectedConversationTypeSlice = createSlice({
    name: 'selectedConversationType',
    initialState,
    reducers: {
        updateType: (state: SelectedConversationTypeState, action: PayloadAction<ConversationType>) => {
            state.type = action.payload;
        }
    }
})

export const selectType = (state: RootState) => state.selectedConversationType.type;

export const { updateType } = selectedConversationTypeSlice.actions;
export default selectedConversationTypeSlice.reducer;