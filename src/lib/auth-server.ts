import { getRequest } from "@tanstack/react-start/server";
import { auth } from "#/lib/auth";

export async function getServerSession() {
  const request = getRequest();
  return auth.api.getSession({ headers: request.headers });
}
