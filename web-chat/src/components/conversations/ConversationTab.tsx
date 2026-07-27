import { useDispatch, useSelector } from "react-redux"
import { selectType, updateType } from "../../store/selectedConversationType"
import { chatTypes } from "../../utils/constants"
import { ConversationTabItemStyle, ConversationTabStyle } from "../../utils/styles"
import { useNavigate } from "react-router-dom"
import type { AppDispatch } from "../../store"
import type { ConversationTypeData } from "../../utils/types"

export const ConversationTab = () => {
    const selectedType = useSelector(selectType);
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    const onSelectType = (chat: ConversationTypeData) => {
        dispatch(updateType(chat.type));
        if (chat.type === 'group') navigate('/groups');
        else navigate('/conversations');
    };

    return (
        <ConversationTabStyle>
            {chatTypes.map((chat) => (
                <ConversationTabItemStyle
                    selected={chat.type === selectedType}
                    key={chat.type}
                    onClick={() => onSelectType(chat)}
                >
                    {chat.label}
                </ConversationTabItemStyle>
            ))}
        </ConversationTabStyle>
    )
}