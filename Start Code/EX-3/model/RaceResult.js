import { Duration } from "./Duration.js";

/**
 * This class handles a single race time for a given participant and sport type.
 */
export class RaceResult {
  /**
   * Participant ID.
   * @type {string}
   */
  participant_id;

  /**
   * Sport type.
   * @type {string}
   */
  sport;

  /**
   * Race duration.
   * @type {Duration}
   */
  time;

  /**
   * Creates a new race result.
   * @param {string} participant_id - Participant ID.
   * @param {string} sport - Sport type.
   * @param {Duration} time - Race duration.
   */
  constructor(participant_id, sport, time) {
    this.participant_id = participant_id;
    this.sport = sport;
    this.time = time;
  }
}
