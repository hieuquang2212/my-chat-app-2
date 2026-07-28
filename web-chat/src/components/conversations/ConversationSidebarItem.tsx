import { useContext, type FC } from "react"
import type { Conversation } from "../../utils/types"
import { ConversationSidebarItemDetails, ConversationSidebarItemStyle } from "../../utils/styles"
import { useNavigate, useParams } from "react-router-dom"
import { getRecipientFromConversation } from "../../utils/helpers"
import { AuthContext } from "../../utils/context/AuthContext"
import { CDN_URL } from "../../utils/constants"
import defaultAvatar from "../../__assets__/default_avatar.jpg";

import styles from './index.module.scss';

type Props = {
    conversation: Conversation
}

 const MESSAGE_LENGTH_MAX = 50;

export const ConversationSidebarItem: FC<Props> = ({ conversation }) => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const recipient = getRecipientFromConversation(conversation, user);
    const lastMessageContent = () => {
        const { lastMessageSent } = conversation;
        if (lastMessageSent && lastMessageSent.content) {
            return lastMessageSent.content.length >= MESSAGE_LENGTH_MAX
             ? lastMessageSent.content.slice(0, MESSAGE_LENGTH_MAX).concat('...')
             : lastMessageSent.content;
        }
        return null;
    }
    
    const hasProfilePicture = () => recipient?.profile?.avatar;

    return (
        <>
            <ConversationSidebarItemStyle
                onClick={() => navigate(`/conversations/${conversation.id}`)}
                selected={parseInt(id!) === conversation.id}
            >
                <img
                    src={
                        hasProfilePicture() ? CDN_URL.BASE.concat(recipient?.profile?.avatar!) :
                        defaultAvatar
                    } 
                    alt="avatar"
                    className={styles.conversationAvatar}
                />
                <ConversationSidebarItemDetails>
                    <span className="conversationName">
                        {`${recipient?.firstName} ${recipient?.lastName}`}
                    </span>
                    <span className="conversationLastMessage">
                        {lastMessageContent()}
                    </span>
                </ConversationSidebarItemDetails>
            </ConversationSidebarItemStyle>
        </>
    )
} 