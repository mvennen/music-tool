/* SPDX-License-Identifier: GPL-3.0-only — LCD-4 + die Reglernamen fürs SL MkIII (musiktool) */
#include "lcd4/web/emu/lcd4_web.c"
__attribute__((used, visibility("default"))) unsigned char *sl_labels(void)
{
    int i, held = steps_held() != 0;
    static const char *const TN[4] = {"DRUMS", "TRACK 2", "TRACK 3", "TRACK 4"};
    slc_s(slc_title, TN[proj.track & 3], 12);
    { int n = 0; while (slc_title[n]) n++; slc_title[n++] = '|';
      slc_s(slc_title + n, held ? (is_drum() ? "Step lock" : "Step") : VIEW_NAME[ui.view], 32 - n); }
    for (i = 0; i < 4; i++) {
        int k = held && (ui.view == V_STEPS || ui.view == V_SOUND || (is_drum() && ui.view != V_MIX))
                    ? (is_drum() ? (i < 2 ? (int)(K_STEP | i) : K_NONE) : (int)(K_STEP | i))
                    : VIEW_KNOB[ui.view][i];
        int lo, hi, v;
        char tt[24];
        if (k == K_NONE) { slc_col((unsigned)i, "", "", "", -1); continue; }
        knob_range(k, &lo, &hi);
        v = knob_get(k);
        tt[0] = 0;
        knob_text(k, tt);
        slc_col((unsigned)i, knob_label(k), tt, "", hi > lo ? (v - lo) * 1000 / (hi - lo) : -1);
    }
    return slc_pack();
}
