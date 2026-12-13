/* SPDX-License-Identifier: GPL-3.0-only — Melodee + die Reglernamen fürs SL MkIII (musiktool) */
#include "melodee/web/emu/melodee_web.c"
EXPORT(sl_labels) unsigned char *sl_labels(void)
{
    char ti[24];
    uint32_t e = TSEL->eng_req % NENGINES;
    head_chip_text(ti);
    slc_s(slc_title, ENGINES[eng_idx(e)]->name, 12);
    { int n = 0; while (slc_title[n]) n++; slc_title[n++] = '|'; slc_s(slc_title + n, ti, 32 - n); }
    return slc_pack();
}
