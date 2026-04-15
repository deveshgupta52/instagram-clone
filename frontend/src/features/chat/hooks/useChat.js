import { useDispatch } from "react-redux";
import { setInbox, setMessages, addMessage, setLoading, setError,setActiveConversation } from "../chat.slice";
import { getInbox,sendMessage,getMessages,markAsSeen } from "../services/chat.api"

export const useChat = () => {
    
    const dispatch=useDispatch()

    const handleGetInbox = async () => {
        try {
            dispatch(setLoading(true));
            const data = await getInbox();
            dispatch(setInbox(data.conversations));
        } catch (error) {
            dispatch(setError(error));
            
        }finally{
            dispatch(setLoading(false));
        }
    };

    const fetchMessages = async (conversationId) => {
        if (!conversationId) return;
        try {
            dispatch(setLoading(true));
            const data = await getMessages(conversationId);
            console.log("Fetched messages for:", conversationId, data.messages);
            dispatch(setMessages(data.messages || []));
        } catch (error) {
            console.error("Fetch messages failed:", error);
            dispatch(setError(error));
            dispatch(setMessages([]));
        } finally {
            dispatch(setLoading(false));
        }
    };

    const handleSendMessage = async (receiverId, content) => {
        try {
          
            const data = await sendMessage(receiverId, content);
            dispatch(addMessage(data.message));
        } catch (error) {
            dispatch(setError(error));
            
        }
    };

    const handleMarkAsSeen = async (conversationId) => {
        try {
            await markAsSeen(conversationId);
            // Do NOT replace messages here - just mark as seen silently
        } catch (error) {
            console.error("Mark as seen failed:", error);
        }
    };

    const handleSetActiveConversation = (conversation) => {
        dispatch(setActiveConversation(conversation));
    };

    return {
        handleGetInbox,
        fetchMessages,
        handleSendMessage,
        handleMarkAsSeen,
        handleSetActiveConversation
    };
}