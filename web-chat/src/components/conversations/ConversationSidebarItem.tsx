import type { FC } from "react"
import type { Conversation } from "../../utils/types"
import { ConversationSidebarItemStyle } from "../../utils/styles"
import { useNavigate, useParams } from "react-router-dom"

type Props = {
    conversation: Conversation
}

export const ConversationSidebarItem: FC<Props> = ({ conversation }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    
    return (
        <>
            <ConversationSidebarItemStyle
                onClick={() => navigate(`conversations/${conversation.id}`)}
                selected={parseInt(id!) === conversation.id}
            >

            </ConversationSidebarItemStyle>
        </>
    )
} 