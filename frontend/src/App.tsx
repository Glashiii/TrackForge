import './App.css'
import {AppRouter} from "./app/router.tsx";
import Navigation from "./widgets/navigation/Navigation.tsx";
import {useLocation} from "react-router";
import {useSessionStore} from "./shared/auth/session-store.ts";

function App() {

    const {pathname} = useLocation();
    const status = useSessionStore((state) => state.status)

    return (
        <div className="flex flex-col items-center justify-start bg-white min-h-screen">
            {status !== 'restoring' &&
                <div className="flex flex-1 flex-col px-4 max-w-6xl w-full">
                    {pathname !== '/login' && <Navigation/>}
                    <main className="flex flex-1 flex-col justify-start bg-white">
                        <AppRouter/>
                    </main>
                </div>
            }

            {status === 'restoring' &&
            <div className="flex flex-1 justify-center items-center">
                <p>Restoring...</p>
            </div>

            }

        </div>

    )
}

export default App
