import { SyllabusCouncil2872Abi, SyllabusCouncil2872Address } from "../contracts";
import { chain } from "../lib/chain";
import { toHex } from "viem";
import type { Action, Field, Snapshot } from "./types";
import { amount, integer, text, walletAddress } from "./types";

export const address = SyllabusCouncil2872Address[chain.id];
export const abi = SyllabusCouncil2872Abi;
export const display = {
  "note": "Proposals are advisory and expire after three days. Each wallet gets one public vote per proposal. The union follows up on the outcome off-chain.",
  "empty": "There are no motions yet. Put your first idea on the floor.",
  "ledger": "Motions on the floor",
  "actionTitle": "Assembly desk",
  "metricLabels": [
    "Motions",
    "Latest for",
    "Latest against"
  ],
  "rowUnit": "count",
  "states": [
    "Open",
    "Closed"
  ],
  "mark": "◉"
};
export function actions(data: Snapshot, account: string): Action[] {
  const result: Action[] = [{ button: "Put forward a motion", done: "Motion opened", method: "putMotion",
    fields: [{ key: "title", label: "Title", kind: "text" }], args: (v) => [text(v.title)] }];
  if (data.rows.some((row) => row.state === 0)) result.push(
    ...["for", "against", "abstain"].map((label, choice) => ({ button: "Vote " + label, done: "Assembly vote recorded", method: "vote",
      fields: [{ key: "id", label: "Record number", kind: "integer", example: "1" }] as Field[], args: (v: Record<string, string>) => [integer(v.id), choice] })));
  return result;
}
