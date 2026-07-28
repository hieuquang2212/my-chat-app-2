import { useState, type PropsWithChildren } from "react";
import type { User } from "./utils/types";
import type React from "react";
import type { Socket } from "socket.io-client";
import { AuthContext } from "./utils/context/AuthContext";
import { socket, SocketContext } from "./utils/context/SocketContext";
import { Route, Routes } from "react-router-dom";
import { AuthenticatedRoute } from "./components/AuthenticatedRoute";
import LoginPage from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { AppPage } from "./pages/AppPage";
import { Provider as ReduxProvider } from "react-redux";
import { store } from "./store";
import { ConversationPage } from "./pages/conversations/ConversationPage";
import { ConversationPageGuard } from "./guards/ConversationPageGuard";
import { ConversationChannelPage } from "./pages/conversations/ConversationChannelPage";

type Props = {
  user?: User;
  setUser: React.Dispatch<React.SetStateAction<User | undefined>>;
  socket: Socket;
};

function AppWithProviders({
  children,
  user,
  setUser,
}: PropsWithChildren & Props) {
  return (
    <ReduxProvider store={store}>
      <AuthContext.Provider value={{ user, updateAuthUser: setUser }}>
        <SocketContext.Provider value={socket}>
          {children}
        </SocketContext.Provider>
      </AuthContext.Provider>
    </ReduxProvider>
  );
}

function App() {
  const [user, setUser] = useState<User>();
  return (
    <AppWithProviders user={user} setUser={setUser} socket={socket}>
      <Routes>
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          element={
            <AuthenticatedRoute children={<AppPage />}></AuthenticatedRoute>
          }
        >
          <Route path="conversations" element={<ConversationPage />}>
            <Route
              path=":id"
              element={<ConversationPageGuard children={
                <ConversationChannelPage/>
              } />}
            />
          </Route>
        </Route>
      </Routes>
    </AppWithProviders>
  );
}

export default App;
