import {type FormEvent, useState} from "react";
import {useSessionStore} from "../../shared/auth/session-store.ts";
import {Link, Navigate, useNavigate} from "react-router";
import {register} from "../../shared/api/auth-api.ts";

export default function RegisterPage() {

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const status = useSessionStore((state) => state.status)
    const navigate = useNavigate();

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (isSubmitting) return;

        setIsSubmitting(true);
        setError(null);

        try {
            const response = await register({username, email, password});

            if (response === "User with this email already exists") {
                throw new Error(response);
            }
            setPassword('');

            navigate("/login");

        }
        catch (error) {
            if (error instanceof Error) {
                setError(error.message);
            }
            else {
                setError("An unexpected error occurred")
            }
        }
        finally {
            setIsSubmitting(false);
        }
    }

    if (status === "authenticated") {
        return (
            <Navigate to="/projects" replace></Navigate>
        )
    }

    return (
        <div className="flex flex-1 flex-col items-center justify-center pb-15 ">
            <h1 className="font-bold text-2xl my-5">TrackForge</h1>
            <form className="flex flex-col "
                  onSubmit={handleSubmit}>
                <label htmlFor={"username"}>Username:</label>
                <input className="app-input" id="username" type="text" onChange={(e) => setUsername(e.target.value)} value={username} required />
                <label htmlFor={"email"}>Email:</label>
                <input className="app-input" id="email" type="email" onChange={(e) => setEmail(e.target.value)} value={email} required />
                <label htmlFor={"password"}>Password:</label>
                <input className="app-input" id="password" type="password" onChange={(e) => setPassword(e.target.value)} value={password} required />
                <button className="app-button app-button--primary self-center text-white bg-blue-400 hover:bg-blue-500 duration-150 mt-6 w-30
                    h-10"
                        type="submit" disabled={isSubmitting}>{isSubmitting ? "Signing up..." : "Sign up"}</button>
            </form>

            <Link className="app-link" to="/login">Already have an account?</Link>

            {error && <p className="text-red-500" role="alert">{error}</p>}
        </div>
    )
}