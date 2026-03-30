import { createServerFn } from "@tanstack/react-start";
import { and, desc, eq, sql } from "drizzle-orm";
import { db } from "#/db";
import { joke, user } from "#/db/schema";
import { getServerSession } from "#/lib/auth-server";

export type JokeListItem = {
  id: number;
  content: string;
  score: number;
  authorId: string;
  authorName: string;
};

// Get all jokes
export const getJokes = createServerFn({ method: "GET" }).handler(async (): Promise<JokeListItem[]> => {
    const rows = await db.select({
        id: joke.id,
        content: joke.content,
        score: joke.score,
        authorId: joke.userId,
        authorName: user.name,
      })
      .from(joke)
      .innerJoin(user, eq(joke.userId, user.id))
      .orderBy(desc(joke.score), desc(joke.id));

    return rows;
  },
);

// Create joke
export const createJoke = createServerFn({ method: "POST" })
  .inputValidator((data: { content: string }) => data)
  .handler(async ({data,}): Promise<{ ok: true } | { ok: false; error: string }> => {

    // check if user logged in otherwise the cannot add a joke
      const session = await getServerSession();
      if (!session || !session.user) {
        return { ok: false, error: "You must be signed in to add a joke." };
      }

    //check and validate joke input 
      const content = data.content.trim();
      if (!content) {
        return { ok: false, error: "Joke content cannot be empty." };
      }

    //insert joke into database
      await db.insert(joke).values({
        content,
        userId: session.user.id,
        score: 0,
      });

      return { ok: true };
    },
  );

  //Delete joke
export const deleteJoke = createServerFn({ method: "POST" })
  .inputValidator((data: { jokeId: number }) => data)
  .handler(async ({data,}): Promise<{ ok: true } | { ok: false; error: string }> => {

    // check if user logged in otherwise they cannot delete their joke
      const session = await getServerSession();
      if (!session || !session.user) {
        return { ok: false, error: "You must be signed in to delete a joke." };
      }

    //allow delete joke if it belongs to the signed in user
      const deleted = await db.delete(joke)
        .where(and(eq(joke.id, data.jokeId), eq(joke.userId, session.user.id)))
        .returning({ id: joke.id });

    //check if delete worked 
      if (deleted.length === 0) {
        return {
          ok: false,
          error: "Joke not found or you cannot delete it.",
        };
      }
      return { ok: true };
    }
  );

//Vote joke
export const voteJoke = createServerFn({ method: "POST" })
  .inputValidator((data: { jokeId: number; direction: "up" | "down" }) => data)
  .handler(async ({ data }) => {

    //vote score change
    let change = 0;

    if (data.direction === "up") {
      change = 1;
    } else {
      change = -1;
    }

    //update score in database
    await db.update(joke)
      .set({ score: sql`${joke.score} + ${change}` })
      .where(eq(joke.id, data.jokeId));
      
    return { ok: true as const };
  });
