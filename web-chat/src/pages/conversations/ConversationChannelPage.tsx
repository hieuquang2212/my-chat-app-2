import { useParams } from "react-router-dom"
import { ConversationChannelPageStyle } from "../../utils/styles"
import { useContext, useEffect, useState } from "react";
import { SocketContext } from "../../utils/context/SocketContext";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store";
import { fetchMessageThunk } from "../../store/messages/messageThunk";
import { MessagePanel } from "../../components/messages/MessagePanel";

export const ConversationChannelPage = () => {
    const { id } = useParams();
    const socket = useContext(SocketContext);
    const dispatch = useDispatch<AppDispatch>();
    const [timer, setTimer] = useState<ReturnType<typeof setTimeout>>();
    const [isTyping, setIsTyping] = useState(false);
    const [isRecipientTyping, setIsRecipientTyping] = useState(false);

    useEffect(() => {
        const conversationId = parseInt(id!);
        dispatch(fetchMessageThunk(conversationId));
    }, [id]);

    return (
        <ConversationChannelPageStyle>
            <MessagePanel/>
        </ConversationChannelPageStyle>
    )
}