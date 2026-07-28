// import { useState, type FC } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { AppDispatch, type RootState } from "../../store";
// import { MessagePanelBody, MessagePanelStyle } from "../../utils/styles";
// import { selectConversationById } from "../../store/converstionSlice";
// import { useParams } from "react-router-dom";

import type { FC } from "react";
import { MessagePanelStyle } from "../../utils/styles";

type Props = {
    sendTypingStatus: () => void;
    isRecipientTyping: boolean;
}

export const MessagePanel: FC = ({
    // isRecipientTyping,
    // sendTypingStatus
}) => {
    // const toastId = 'rateLimitToast';
    // const dispatch = useDispatch<AppDispatch>();
    // const { id: routerId } = useParams();

    // const [content, setContent] = useState('');
    // const conversation = useSelector((state: RootState) =>
    //     selectConversationById(state, parseInt(routerId!))
    // );
    // const selectedType = useSelector(
    //     (state: RootState) => state.selectedConversationType.type
    // )

    return (
        <>
            <MessagePanelStyle>
            </MessagePanelStyle>
        </>
    )
}