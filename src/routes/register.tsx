import { authClient } from "#/lib/auth-client";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

//route for the register page
export const Route = createFileRoute("/register")({
  component: RegisterPage,
});

function RegisterPage() {
  const navigate = useNavigate();

  //form input states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // error message if registration fails
  const [error, setError] = useState<string | null>(null);

  //tracks if form is currently submitting
  const [submitting, setSubmitting] = useState(false);

  // stop page refresh
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {e.preventDefault();

    setError(null); //clear previous errors
    setSubmitting(true); //disable button while processing

    try {
      //call auth function to register user
      const result = await authClient.signUp.email({ email, name, password });

      //if registration fails show error message
      if (result.error) {
        setError(result.error.message ?? "Could not register.");
        return;
      }

      // if registration is suceessful re-direct to home page
      await navigate({ to: "/" });

    } finally {
      //success or error button re-enabled
      setSubmitting(false);
    }
  };

  return (
    <main className="page-wrap px-4 pb-28 pt-10 sm:pt-14">
      <section className="island-shell mx-auto max-w-md rounded-2xl p-6 sm:p-8">

        {/* page heading */}
        <p className="island-kicker mb-2">Account</p>
        <h1 className="display-title mb-6 text-2xl font-bold text-(--sea-ink)">Register</h1>

        {/* registration form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          {/*name input */}
          <label className="flex flex-col gap-1.5 text-sm font-medium text-(--sea-ink)">
            Name
            <input
              type="text"
              name="name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="rounded-xl border border-(--line) bg-(--surface-strong) px-3 py-2 text-base font-normal"
            />
          </label>

          {/* email input */}
          <label className="flex flex-col gap-1.5 text-sm font-medium text-(--sea-ink)">
            Email
            <input
              type="email"
              name="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="rounded-xl border border-(--line) bg-(--surface-strong) px-3 py-2 text-base font-normal"
            />
          </label>

          {/* password input */}
          <label className="flex flex-col gap-1.5 text-sm font-medium text-(--sea-ink)">
            Password
            <input
              type="password"
              name="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="rounded-xl border border-(--line) bg-(--surface-strong) px-3 py-2 text-base font-normal"
            />
          </label>

          {/* error message display */}
          {error && (
            <p className="m-0 text-sm text-[#8b3a32]" role="alert">
              {error}
            </p>
          )}

          {/* submit button */}
          <button
            type="submit"
            disabled={submitting}
            className="mt-2 inline-flex justify-center rounded-xl border border-(--lagoon-deep) bg-(--lagoon) px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
          >
            {submitting ? "Creating account…" : "Register"}
          </button>
        </form>

        {/* link to login page */}
        <p className="mt-6 text-center text-sm text-(--sea-ink-soft)">
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-(--lagoon-deep)">
            Log in
          </Link>
        </p>
      </section>
    </main>
  );
}
