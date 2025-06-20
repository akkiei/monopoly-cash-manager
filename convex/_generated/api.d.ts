/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";
import type * as constants_ALL_COLORS from "../constants/ALL_COLORS.js";
import type * as functions_createGame from "../functions/createGame.js";
import type * as functions_game from "../functions/game.js";
import type * as functions_getGameResult from "../functions/getGameResult.js";
import type * as functions_joinGame from "../functions/joinGame.js";
import type * as functions_player from "../functions/player.js";
import type * as functions_transactions from "../functions/transactions.js";

/**
 * A utility for referencing Convex functions in your app's API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
declare const fullApi: ApiFromModules<{
  "constants/ALL_COLORS": typeof constants_ALL_COLORS;
  "functions/createGame": typeof functions_createGame;
  "functions/game": typeof functions_game;
  "functions/getGameResult": typeof functions_getGameResult;
  "functions/joinGame": typeof functions_joinGame;
  "functions/player": typeof functions_player;
  "functions/transactions": typeof functions_transactions;
}>;
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;
