import { useState } from "react";
import type { RootState } from "../../store";
import { selectType } from "../../store/selectedConversationType";
import { ConversationSearchbar, ScrollableContainer, SidebarContainerStyle, SidebarHeader, SidebarStyle } from "../../utils/styles"
import { ConversationSidebarItem } from "../conversations/ConversationSidebarItem";
import { ConversationTab } from "../conversations/ConversationTab"
import { useSelector } from "react-redux";
import { CreateConversationModal } from "../modals/CreateConversationModal";
import { ChatAdd } from "akar-icons";
import { AiOutlineUsergroupAdd } from "react-icons/ai";

export const ConversationSidebar = () => {
    const [showModal, setShowModal] = useState(false);


    const conversationType = useSelector(selectType);
    const conversations = useSelector((state: RootState) => state.conversation.conversations);
    return (
        <>
            {showModal && conversationType === 'private' && (
                <CreateConversationModal setShowModal={setShowModal} />
            )}
            <SidebarStyle>
                <SidebarHeader>
                    <ConversationSearchbar placeholder="Search for Conversations" />
                    {
                        conversationType === 'private' ?
                            <ChatAdd
                                size={30}
                                cursor="pointer"
                                onClick={() => setShowModal(true)}
                            /> :
                            <AiOutlineUsergroupAdd
                                size={30}
                                cursor="pointer"
                                onClick={() => setShowModal(true)}
                            />
                    }
                </SidebarHeader>
                <ConversationTab />
                <ScrollableContainer>
                    <SidebarContainerStyle>
                        {
                            conversationType === 'private'
                                ? conversations.map((conversation) => (
                                    <ConversationSidebarItem
                                        key={conversation.id}
                                        conversation={conversation}
                                    />
                                ))
                                : <div>Groups Conversation</div>


                        }
                    </SidebarContainerStyle>
                </ScrollableContainer>
            </SidebarStyle>
        </>

    )
}