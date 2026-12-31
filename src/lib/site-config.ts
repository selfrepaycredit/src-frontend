/**
 * Central place for the few values that change outside of design.
 *
 * APK_URL: the direct GitHub Release asset link of the latest APK. When you
 * publish a new release, update this and "apkUrl" in public/app-version.json.
 */
export const APK_URL =
  "https://github.com/Salvatore-droid/selfrepaycredit-flutter/releases/download/v1.2.3/selfrepaycredit.apk";
/**
 * Hero background video. Put the mp4 at public/videos/src-hero.mp4.
 */
export const HERO_VIDEO_URL = "/videos/src-hero.mp4";

export const APK_FILENAME = "selfrepaycredit.apk";

export const LEGAL_LAST_UPDATED = "5 November 2026";

/**
 * SRC value guide: SRC value as a share of the annual membership fee.
 * Drives both the range chart and the calculator in the Private Financing section.
 */
export const SRC_RATE = 0.195;

/** The printed SRC chart: membership fees from 500 to 10,000 in steps of 500. */
export const CHART_STEP = 500;
export const CHART_MAX = 10000;
