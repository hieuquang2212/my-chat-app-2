import { Outlet } from "react-router-dom";
import { ConversationSidebar } from "../../components/sidebars/ConversationSidebar";
import { useContext, useEffect } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store";
import { updateType } from "../../store/selectedConversationType";
import { addConversation, fetchConversationsThunk } from "../../store/converstionSlice";
import { SocketContext } from "../../utils/context/SocketContext";
import type { Conversation } from "../../utils/types";

export const ConversationPage = () => {
    const dispatch = useDispatch<AppDispatch>();
    const socket = useContext(SocketContext);
    useEffect(() => {
        dispatch(updateType('private'));
        dispatch(fetchConversationsThunk());
    }, []);

    useEffect(() => {   
        socket.on('onConversation', (payload: Conversation) => {
            console.log('Received onConversation Event');
            console.log(payload);
            dispatch(addConversation(payload))
        })
    });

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