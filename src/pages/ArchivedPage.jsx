import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLocale } from "../hooks";
import { getArchivedNotes } from "../utils/api";
import Loading from "../components/Loading";

function formatDate(iso, locale) {
  try {
    return new Date(iso).toLocaleString(locale === "id" ? "id-ID" : "en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return iso;
  }
}

export default function ArchivedPage() {
  const { t, locale } = useLocale();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const res = await getArchivedNotes();
      if (!cancelled && res.status === "success" && Array.isArray(res.data)) {
        setNotes(res.data);
      }
      if (!cancelled) setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="page">
      <h1 className="page__title">{t("archivedNotes")}</h1>
      {notes.length === 0 ? (
        <p className="page__empty">{t("emptyArchived")}</p>
      ) : (
        <ul className="note-list">
          {notes.map((note) => (
            <li key={note.id}>
              <Link to={`/notes/${note.id}`} className="note-card">
                <span className="note-card__title">{note.title}</span>
                <span className="note-card__meta">
                  {formatDate(note.createdAt, locale)}
                </span>
                <span className="note-card__preview">{note.body}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
