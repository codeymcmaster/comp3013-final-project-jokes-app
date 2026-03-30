import { authClient } from "#/lib/auth-client";
import { createJoke } from "#/lib/jokes-functions";
import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";

export const Route = createFileRoute("/add-joke")({
  component: AddJokePage,
});

function AddJokePage() {
  //get the current user session
  const { data: session, isPending } = authClient.useSession();

  const navigate = useNavigate();
  const router = useRouter();
  const createFn = useServerFn(createJoke);

  //state varibales
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  //loading message when checking session
  if (isPending) {
    return (
      <main className="page-wrap px-4 pb-28 pt-10 sm:pt-14">
        <p className="text-(--sea-ink-soft)">Loading…</p>
      </main>
    );
  }

  //if user not logged in show message and re-direct with links
  if (!session) {
    return (
      <main className="page-wrap px-4 pb-28 pt-10 sm:pt-14">
        <section className="island-shell mx-auto max-w-lg rounded-2xl p-8 text-center">
          <h1 className="display-title mb-3 text-2xl font-bold text-(--sea-ink)">
            Sign in required
          </h1>
          <p className="m-0 text-(--sea-ink-soft)">
            You need to be signed in to add a joke. Please log in and try again.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/login" className="nav-link rounded-xl border border-(--line) bg-(--chip-bg) px-4 py-2 no-underline">
              Log in
            </Link>
            <Link to="/" className="nav-link rounded-xl px-4 py-2">
              Back to home
            </Link>
          </div>
        </section>
      </main>
    );
  }

  //handle form submission
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {e.preventDefault();

    setError(null);
    setSubmitting(true);

    try {
      //call server function to create joke
      const result = await createFn({ data: { content } });

      //check if server successfully created the joke
      if (!result.ok) {
        setError(result.error);
        return;
      }

      // reset form and refresh 
      setContent("");
      await router.invalidate();

      //re-direct user back to homepage
      await navigate({ to: "/" });

    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page-wrap px-4 pb-28 pt-10 sm:pt-14">
      <section className="island-shell mx-auto max-w-xl rounded-2xl p-6 sm:p-8">

        <p className="island-kicker mb-2">Add a joke</p>
        <h1 className="display-title mb-4 text-2xl font-bold text-(--sea-ink) sm:text-3xl">
          Share something funny
        </h1>

        {/* display user's name that is making the post */}
        <p className="mb-6 text-sm text-(--sea-ink-soft)">
          Posting as <span className="font-medium text-(--sea-ink)">{session.user.name}</span>
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* joke text area */}
          <label className="flex flex-col gap-2 text-sm font-medium text-(--sea-ink)">
            Joke
            <textarea
              name="content"
              rows={6}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Add your joke here."
              className="w-full resize-y rounded-xl border border-(--line) bg-(--surface-strong) px-3 py-2 text-base font-normal text-(--sea-ink) placeholder:text-(--sea-ink-soft)"
              required
            />
          </label>
          
          {/* handle error if joke was not created */}
          {error ? (
            <p className="m-0 text-sm text-[#8b3a32]" role="alert">
              {error}
            </p>
          ) : null}

          {/* submit button*/}
          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center rounded-xl border border-(--lagoon-deep) bg-(--lagoon) px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 disabled:opacity-60"
            >
              {submitting ? "Saving…" : "Add joke"}
            </button>

            {/* cancel button that re-directs user to home */}
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-xl border border-(--line) bg-(--chip-bg) px-5 py-2.5 text-sm font-semibold text-(--sea-ink) no-underline transition hover:bg-(--link-bg-hover)"
            >
              Cancel
            </Link>
          </div>
        </form>
      </section>
    </main>
  );
}
