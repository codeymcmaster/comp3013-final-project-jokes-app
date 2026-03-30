import { ThumbsDown, ThumbsUp, Trash2 } from "lucide-react";
import type { JokeListItem } from "#/lib/jokes-functions";

type Props = {
  joke: JokeListItem;
  currentUserId: string | undefined;
  busy: boolean;
  onVote: (direction: "up" | "down") => void;
  onDelete: () => void;
};

export default function JokeCard({
  joke,
  currentUserId,
  busy,
  onVote,
  onDelete,
}: Props) {
  const canDelete = currentUserId && joke.authorId === currentUserId;

  return (
    <article className="feature-card rounded-2xl border border-(--line) p-4 sm:p-5">

      {/*display the joke text*/}
      <p className="m-0 whitespace-pre-wrap text-base leading-relaxed text-(--sea-ink)">
        {joke.content}
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-(--line) pt-4">
        {/* show name of user who posted the joke */}
        <p className="m-0 text-sm text-(--sea-ink-soft)">
          by <span className="font-medium text-(--sea-ink)">{joke.authorName}</span>
        </p>

        <div className="flex flex-wrap items-center gap-2">
          {/*show the score of the joke votes */}
          <span className="rounded-full border border-(--chip-line) bg-(--chip-bg) px-3 py-1 text-sm font-semibold text-(--sea-ink)">
            Score: {joke.score}
          </span>

          {/* thumbs up and down buttons that keep score*/}
          <div className="flex items-center gap-1">
            {/* thumbs up */}
            <button
              type="button"
              disabled={busy}
              onClick={() => onVote("up")}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-(--line) bg-(--surface-strong) text-(--lagoon-deep) transition hover:border-(--lagoon) disabled:opacity-50"
              aria-label="Upvote"
            >
              <ThumbsUp className="h-4 w-4" />
            </button>

            {/* thumbs down */}
            <button
              type="button"
              disabled={busy}
              onClick={() => onVote("down")}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-(--line) bg-(--surface-strong) text-(--sea-ink-soft) transition hover:border-(--lagoon) disabled:opacity-50"
              aria-label="Downvote"
            >
              <ThumbsDown className="h-4 w-4" />
            </button>
          </div>

          {/*show delete button if the joke belongs to the user */}
          {canDelete ? (
            <button
              type="button"
              disabled={busy}
              onClick={onDelete}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#c4a09a] bg-[#f5e0dc] px-3 py-1.5 text-sm font-medium text-[#6b2e28] transition hover:bg-[#edd5cf]"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
