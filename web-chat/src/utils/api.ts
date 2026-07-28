import axios, { type AxiosRequestConfig } from 'axios';
import { type EditMessagePayload, type DeleteMessageParams, type Conversation, type CreateConversationParams, type CreateUserParams, type FetchMessagePayload, type User, type UserCredentialsParams, type DeleteMessageResponse, type MessageType } from './types';

const API_URL = import.meta.env.VITE_APP_URL;

const axiosClient = axios.create({ baseURL: API_URL});
const config: AxiosRequestConfig = { withCredentials: true };

export const postRegisterUser = (data: CreateUserParams) => axiosClient.post('/auth/register', data, config);

export const postLoginUser = (data: UserCredentialsParams) =>
	axiosClient.post(`/auth/login`, data, config);

export const getAuthUser = () => axiosClient.get<User>(`/auth/status`, config);

export const searchUsers = (query: string) =>
	axiosClient.get<User[]>(`/users/search?query=${query}`, config);

export const checkUsernameExists = (username: string) => 
	axiosClient.get(`/users/check?username=${username}`, config);

export const getConversations = () => axiosClient.get<Conversation[]>(`/conversations`, config);

export const postNewConversation = (data: CreateConversationParams) => axiosClient.post<Conversation>(`/conversations`, data, config); 

export const getConversationById = (id: number) =>
	axiosClient.get<Conversation>(`/conversations/${id}`, config);

export const getConversationMessages = (conversationId: number) =>
	axiosClient.get<FetchMessagePayload>(
		`/conversations/${conversationId}/messages`,
		config
	);

export const deleteMessage = ({ id, messageId}: DeleteMessageParams) => 
	axiosClient.delete<DeleteMessageResponse>(
		`/conversations/${id}/messages/${messageId}`,
		config
	);

export const editMessage = ({ content, id, messageId }: EditMessagePayload) => 
	axiosClient.patch<MessageType>(
		`/conversations/${id}/messages/${messageId}`,
		{ content },
		config
	);