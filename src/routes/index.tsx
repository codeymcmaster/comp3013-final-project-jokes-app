import { authClient } from "#/lib/auth-client";
import { deleteJoke, getJokes, voteJoke, type JokeListItem } from "#/lib/jokes-functions";
import JokeCard from "#/components/JokeCard";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";

//load jokes from the server when page is visited
export const Route = createFileRoute("/")({
  component: HomePage,
  loader: async () => {
    return getJokes();
  },
});

function HomePage() {
  //jokes data loaded from the route
  const jokes = Route.useLoaderData();

  // user session if user signed in
  const { data: session } = authClient.useSession();

  const router = useRouter();

  //server functions for voting and deleting jokes
  const voteFn = useServerFn(voteJoke);
  const deleteFn = useServerFn(deleteJoke);

  // tracks which joke is being updated with voting or deletion to show busy state
  const [busyId, setBusyId] = useState<number | null>(null);

  const currentUserId = session?.user.id;

  //refresh page data by invalidating the route loader
  const refresh = async () => {
    await router.invalidate();
  };

  const handleVote = async (j: JokeListItem, direction: "up" | "down") => {
    setBusyId(j.id);
    try {
      await voteFn({ data: { jokeId: j.id, direction } });
      await refresh();
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (j: JokeListItem) => {
    if (!confirm("Are you sure you want to delete this joke?")) return;
    setBusyId(j.id);
    try {
      const res = await deleteFn({ data: { jokeId: j.id } });
      if (!res.ok) {
        alert(res.error);
        return;
      }
      await refresh();
    } finally {
      setBusyId(null);
    }
  };

  // put popular jokes at the top 
  const topThree: JokeListItem[] = jokes.slice(0, 3);
  const more: JokeListItem[] = jokes.slice(3);

  return (
    <main className="page-wrap px-4 pb-28 pt-10 sm:pt-14">
      {/* intro section */}
      <section className="island-shell rise-in mb-10 rounded-2xl p-6 sm:p-8">
        <p className="island-kicker mb-2">DevJokes</p>
        <h1 className="display-title mb-3 text-3xl font-bold text-(--sea-ink) sm:text-4xl">
          Programmer humor, one punchline at a time
        </h1>
        <p className="m-0 max-w-2xl text-base leading-relaxed text-(--sea-ink-soft)">
          Welcome to a small community where developers share jokes. Browse the feed, vote up or down on any joke, and add your own when you are signed in. The top three jokes by score are highlighted below; everything else lives in &quot;More jokes.&quot;
        </p>
      </section>

      {/* if there are no jokes */}
      {jokes.length === 0 ? (
        <section className="island-shell rounded-2xl p-8 text-center">
          <p className="m-0 text-lg font-medium text-(--sea-ink)">No jokes found.</p>
          <p className="mt-2 m-0 text-sm text-(--sea-ink-soft)">
            Sign in and use Add joke to post the first one.
          </p>
        </section>
      ) : (
        <>
          {/* top 3 jokes*/}
          <section className="mb-10">
            <h2 className="display-title mb-4 text-2xl font-bold text-(--beige-deep)">
              Top 3 jokes
            </h2>
            <div className="flex flex-col gap-4">
              {topThree.map((j) => (
                <JokeCard
                  key={j.id}
                  joke={j}
                  currentUserId={currentUserId} // used to show delete button if user owns joke
                  busy={busyId === j.id} // disables buttons while server is processing
                  onVote={(dir) => handleVote(j, dir)}
                  onDelete={() => handleDelete(j)}
                />
              ))}
            </div>
          </section>

          {/* The rest of the jokes */}
          {more.length > 0 && (
            <section>
              <h2 className="display-title mb-4 text-2xl font-bold text-(--beige-deep)">
                More jokes
              </h2>
              <div className="flex flex-col gap-4">
                {more.map((j) => (
                  <JokeCard
                    key={j.id}
                    joke={j}
                    currentUserId={currentUserId}
                    busy={busyId === j.id}
                    onVote={(dir) => handleVote(j, dir)}
                    onDelete={() => handleDelete(j)}
                  />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </main>
  );
}
