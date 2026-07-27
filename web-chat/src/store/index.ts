import { configureStore } from "@reduxjs/toolkit";
import settingsReducer from './settings/settingsSlice';
import selectedConversationTypesReducer from "./selectedConversationType";
import conversationReducer from "./converstionSlice";

export const store = configureStore({
    reducer: {
        settings: settingsReducer,
        selectedConversationType: selectedConversationTypesReducer,
        conversation: conversationReducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({ serializableCheck: false }),
    devTools: true,
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
