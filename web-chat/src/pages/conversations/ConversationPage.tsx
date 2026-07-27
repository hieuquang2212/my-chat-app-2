import { Outlet } from "react-router-dom";
import { ConversationSidebar } from "../../components/sidebars/ConversationSidebar";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store";
import { updateType } from "../../store/selectedConversationType";
import { fetchConversationsThunk } from "../../store/converstionSlice";

export const ConversationPage = () => {
    const dispatch = useDispatch<AppDispatch>();

    useEffect(() => {
        dispatch(updateType('private'));
        dispatch(fetchConversationsThunk());
        
    }, []);
    return (
        // <ConversationPageContainer>
        //     <h1>Conversation List</h1>
        //     <button onClick={handleToggleTheme}>Toggle Theme</button>
        // </ConversationPageContainer>
        <>
            <ConversationSidebar/>
            <Outlet/>
        </>
    )
}