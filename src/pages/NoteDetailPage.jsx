import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useLocale } from "../hooks";
import { archiveNote, deleteNote, getNote, unarchiveNote } from "../utils/api";
import Loading from "../components/Loading";

function formatDate(iso, locale) {
  try {
    return new Date(iso).toLocaleString(locale === "id" ? "id-ID" : "en-US", {
      dateStyle: "full",
      timeStyle: "short",
    });
  } catch {
    return iso;
  }
}

export default function NoteDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, locale } = useLocale();

  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const res = await getNote(id);
      if (!cancelled && res.status === "success" && res.data) {
        setNote(res.data);
      }
      if (!cancelled) setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm(t("confirmDelete"))) return;
    setActionLoading(true);
    const res = await deleteNote(id);
    setActionLoading(false);
    if (res.status === "success") {
      navigate(note?.archived ? "/archived" : "/", { replace: true });
    }
  };

  const handleArchiveToggle = async () => {
    if (!note) return;
    setActionLoading(true);
    const res = note.archived ? await unarchiveNote(id) : await archiveNote(id);
    setActionLoading(false);
    if (res.status === "success") {
      navigate(note.archived ? "/" : "/archived", { replace: true });
    }
  };

  if (loading) {
    return <Loading />;
  }

  if (!note) {
    return (
      <div className="page">
        <p className="page__empty">{t("error")}</p>
        <Link to="/">{t("back")}</Link>
      </div>
    );
  }

  return (
    <article className="note-detail page">
      <div className="note-detail__toolbar">
        <Link to={note.archived ? "/archived" : "/"} className="btn btn--ghost">
          ← {t("back")}
        </Link>
        <div className="note-detail__actions">
          <button
            type="button"
            className="btn btn--outline"
            onClick={handleArchiveToggle}
            disabled={actionLoading}
          >
            {note.archived ? t("unarchive") : t("archive")}
          </button>
          <button
            type="button"
            className="btn btn--danger"
            onClick={handleDelete}
            disabled={actionLoading}
          >
            {t("delete")}
          </button>
        </div>
      </div>
      <h1 className="note-detail__title">{note.title}</h1>
      <p className="note-detail__meta">
        {t("createdAt")}: {formatDate(note.createdAt, locale)}
      </p>
      <div className="note-detail__body">{note.body}</div>
    </article>
  );
}
