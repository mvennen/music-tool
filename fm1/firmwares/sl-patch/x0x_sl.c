/* SPDX-License-Identifier: GPL-3.0-only — X0X + die Reglernamen fürs SL MkIII (musiktool) */
#include "x0x/web/emu/x0x_web.c"
__attribute__((used, visibility("default"))) unsigned char *sl_labels(void)
{
    char t[32];
    int i, pgi = cur_page();
    knob_tag(t);
    slc_s(slc_title, PART_N[ui.part], 12);
    { int n = 0; while (slc_title[n]) n++; slc_title[n++] = '|'; slc_s(slc_title + n, t, 32 - n); }
    for (i = 0; i < 4; i++) {
        pref_t r = pg.r[pgi][i];
        const x0x_param_t *d = pref_desc(r);
        char num[16], unit[8];
        int v;
        if (!d) { slc_col((unsigned)i, "", "", "", -1); continue; }
        v = pref_get(r);
        pref_value_of(r, v, num, unit);
        slc_col((unsigned)i, pref_name(r), num, unit, d->max ? v * 1000 / d->max : -1);
    }
    return slc_pack();
}
