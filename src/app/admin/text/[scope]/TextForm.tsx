"use client";

import { useActionState, useMemo, useState } from "react";
import { saveTextAction } from "../../actions";
import { PagePreview, type PreviewChange } from "../../PagePreview";

/** original = teks awal di kode; value = isi draf; live = yang sekarang tampil di situs (terbit). */
export type Side = { original: string; value: string; live: string };
export type Field = { path: string; en: Side; id: Side };

const humanize = (path: string) =>
  path
    .split(".")
    .map((s, i, all) => (/^\d+$/.test(s) ? `nomor ${Number(s) + 1}` : s.replace(/([a-z])([A-Z])/g, "$1 $2")) + (i === all.length - 1 ? "" : " ›"))
    .join(" ");

function Box({
  name,
  side,
  label,
  value,
  onChange,
  onFocus,
  onShow,
  canPreview,
}: {
  name: string;
  side: Side;
  label: string;
  value: string;
  onChange: (v: string) => void;
  onFocus: () => void;
  onShow: () => void;
  canPreview: boolean;
}) {
  const changed = value !== side.original;
  return (
    <div className={changed ? "changed" : undefined}>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <label htmlFor={name} className="lang" style={{ marginBottom: 0 }}>
          {label}
        </label>
        <span className="row" style={{ gap: "0.35rem" }}>
          {canPreview && (
            <button type="button" className="btn small" onClick={onShow}>
              Lihat di halaman
            </button>
          )}
          {changed && (
            <button type="button" className="btn small" onClick={() => onChange(side.original)}>
              Kembalikan
            </button>
          )}
        </span>
      </div>
      <textarea
        id={name}
        name={`t:${name}`}
        value={value}
        rows={Math.min(14, Math.max(2, Math.ceil(side.original.length / 55)))}
        onChange={(e) => onChange(e.target.value)}
        onFocus={onFocus}
      />
    </div>
  );
}

export function TextForm({ scope, fields, pages }: { scope: string; fields: Field[]; pages: string[] }) {
  const [state, action, pending] = useActionState(saveTextAction.bind(null, scope), undefined);
  // Terkendali di sini agar pratinjau bisa memakai isi yang sedang diketik.
  const [vals, setVals] = useState<Record<string, string>>(() =>
    Object.fromEntries(fields.flatMap((f) => [[`en.${f.path}`, f.en.value], [`id.${f.path}`, f.id.value]])),
  );
  const [open, setOpen] = useState(false);
  const [focus, setFocus] = useState<{ key: string; lang: "en" | "id" } | null>(null);
  const canPreview = pages.length > 0;

  const sections = useMemo(() => {
    const map = new Map<string, Field[]>();
    for (const f of fields) {
      const head = f.path.split(".")[0];
      map.set(head, [...(map.get(head) ?? []), f]);
    }
    return [...map];
  }, [fields]);

  const lang = focus?.lang ?? "id";
  const changes = useMemo<PreviewChange[]>(
    () =>
      fields.flatMap((f) => {
        const key = `${lang}.${f.path}`;
        const side = f[lang];
        const to = vals[key] ?? side.value;
        // Hanya yang berubah dari tampilan situs sekarang, atau yang sedang dipilih (untuk disorot).
        if (to === side.live && key !== focus?.key) return [];
        return [{ kind: "text" as const, key, from: [side.live, side.original, side.value], to }];
      }),
    [fields, vals, lang, focus],
  );

  const show = (key: string, l: "en" | "id") => {
    setFocus({ key, lang: l });
    setOpen(true);
  };

  return (
    <div className={open ? "split" : undefined}>
      <form action={action}>
        {sections.map(([head, list], i) => {
          const edited = list.filter((f) => vals[`en.${f.path}`] !== f.en.original || vals[`id.${f.path}`] !== f.id.original).length;
          return (
            <details key={head} className="sec" open={i === 0 || edited > 0}>
              <summary>
                {head.replace(/([a-z])([A-Z])/g, "$1 $2")} <span className="muted small">({list.length} teks)</span>{" "}
                {edited > 0 && <span className="badge">{edited} diubah</span>}
              </summary>
              <div className="body">
                {list.map((f) => (
                  <div key={f.path} className="field">
                    <div className="path">{humanize(f.path)}</div>
                    <div className="pair">
                      <Box
                        name={`en.${f.path}`}
                        side={f.en}
                        label="English"
                        value={vals[`en.${f.path}`]}
                        onChange={(v) => setVals((s) => ({ ...s, [`en.${f.path}`]: v }))}
                        onFocus={() => open && setFocus({ key: `en.${f.path}`, lang: "en" })}
                        onShow={() => show(`en.${f.path}`, "en")}
                        canPreview={canPreview && !f.path.startsWith("meta")}
                      />
                      <Box
                        name={`id.${f.path}`}
                        side={f.id}
                        label="Indonesia"
                        value={vals[`id.${f.path}`]}
                        onChange={(v) => setVals((s) => ({ ...s, [`id.${f.path}`]: v }))}
                        onFocus={() => open && setFocus({ key: `id.${f.path}`, lang: "id" })}
                        onShow={() => show(`id.${f.path}`, "id")}
                        canPreview={canPreview && !f.path.startsWith("meta")}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </details>
          );
        })}
        <div className="sticky">
          <button className="btn primary" type="submit" disabled={pending}>
            {pending ? "Menyimpan…" : "Simpan draf"}
          </button>
          {state?.message && (
            <span className={state.ok ? "" : "note bad"} role="status">
              {state.message}
            </span>
          )}
          {state?.errors && (
            <ul className="small" style={{ margin: 0 }}>
              {state.errors.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          )}
        </div>
      </form>
      {open && <PagePreview pages={pages} initialLang={lang} changes={changes} focusKey={focus?.key ?? null} onClose={() => setOpen(false)} />}
    </div>
  );
}
