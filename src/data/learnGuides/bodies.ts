import type { LearnGuideId } from "./index";
import type { LearnGuideContent } from "./types";
import { AFFORDABLE } from "./affordable";
import { ANY_AGE } from "./anyAge";
import { START_BAND } from "./band";
import { BEGINNER_GUITAR } from "./beginnerGuitar";
import { CHOOSE_HARMONICA } from "./harmonica";
import { INSTRUMENTS } from "./instruments";
import { RESONATOR_VS_ELECTRIC } from "./resonator";
import { PLAY_SLOW_BLUES } from "./slowBlues";
import { PLAY_TOGETHER } from "./together";
import { TWELVE_WEEKS } from "./twelveWeeks";

export const LEARN_GUIDE_CONTENT: Record<LearnGuideId, LearnGuideContent> = {
  instruments: INSTRUMENTS,
  "best-blues-guitar-for-beginners": BEGINNER_GUITAR,
  "how-to-choose-a-blues-harmonica": CHOOSE_HARMONICA,
  "resonator-vs-electric-guitar-for-delta-blues": RESONATOR_VS_ELECTRIC,
  "affordable-blues-instruments": AFFORDABLE,
  "first-12-weeks": TWELVE_WEEKS,
  "how-to-play-slow-blues": PLAY_SLOW_BLUES,
  "start-blues-at-any-age": ANY_AGE,
  "playing-blues-together": PLAY_TOGETHER,
  "start-a-blues-band": START_BAND,
};
