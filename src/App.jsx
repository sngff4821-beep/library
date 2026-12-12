
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import AppRoutes from "./routes/AppRoutes";

function App() {

    return (
        <BrowserRouter>

            {/* Share authentication with all pages */}
            <AuthProvider>

                <AppRoutes />

            </AuthProvider>

        </BrowserRouter>
    );
}

export default App;
