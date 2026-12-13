/* SPDX-License-Identifier: GPL-3.0-only — Felucca + die Reglernamen fürs SL MkIII (musiktool) */
#include "felucca/web/emu/felucca_web.c"
EXPORT unsigned char *sl_labels(void)
{
    char ti[24];
    const engine_t *e = ENGINES[TSEL->eng_req % NENGINES];
    if (ui.home) str_cpy(ti, "HOME", sizeof ti); else page_title(ti);
    slc_s(slc_title, e->name, 12);
    { int n = 0; while (slc_title[n]) n++; slc_title[n++] = '|'; slc_s(slc_title + n, ti, 32 - n); }
    return slc_pack();
}
