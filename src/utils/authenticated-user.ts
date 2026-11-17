import { NotAuthorizedError } from "../helpers/exceptions-errors";
import getAuthenticatedUserId from "../middlewares/getAuthenticateUserId";

export type UnauthorizedResponse = {
  error: true;
  result: {
    status: NotAuthorizedError["status"];
    errors: string[];
    data: null;
  };
};

export type AuthenticatedUserResult = string | UnauthorizedResponse;

export function getAuthenticatedUserIdOrResponse(
  authorization: string | undefined,
): AuthenticatedUserResult {
  try {
    return getAuthenticatedUserId(authorization);
  } catch (error) {
    if (error instanceof NotAuthorizedError) {
      return {
        error: true,
        result: {
          status: error.status,
          errors: [error.message],
          data: null,
        },
      };
    }
    throw error;
  }
}
