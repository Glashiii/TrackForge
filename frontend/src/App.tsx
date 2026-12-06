import './App.css'
import {AppRouter} from "./app/router.tsx";
import Navigation from "./widgets/navigation/Navigation.tsx";
import {useLocation} from "react-router";
import {useSessionStore} from "./shared/auth/session-store.ts";

function App() {

    const {pathname} = useLocation();
    const status = useSessionStore((state) => state.status)

    return (
        <div className="flex flex-col items-center justify-start bg-gray-100 min-h-screen">
            {status !== 'restoring' &&
                <div className="flex flex-1 flex-col w-full">
                    {pathname !== '/login' && pathname !== '/register' && <Navigation/>}
                    <main className="flex flex-1 flex-col justify-start  px-4 ">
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
