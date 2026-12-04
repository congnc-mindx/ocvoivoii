import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useSearchParams } from "react-router-dom";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { CheckCircle2, Loader2 } from "lucide-react";
import { db } from "../../firebase";
import Fields from "./Fields";
import PageLayout from "../PageLayout";
import useCommunitySessions from "./useCommunitySessions";
import {
  COMMUNITY_EVENTS,
  EVENT_IDS,
  registrationFields,
  feedbackFields,
  validateAnswers,
  normalizeAnswers,
  communityError,
  formatTime,
} from "./model";

function SessionForm({ session, feedback }) {
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [slow, setSlow] = useState(false);
  const [receipt, setReceipt] = useState("");

  const lock = useRef(false);
  const form = useRef(null);
  const success = useRef(null);

  const fields = feedback
    ? feedbackFields(values.role)
    : registrationFields(session.eventId);

  const event = COMMUNITY_EVENTS.find((item) => item.id === session.eventId);

  const open = feedback ? session.feedbackOpen : session.registrationOpen;

  useEffect(() => {
    if (!busy) return;

    const timer = setTimeout(() => setSlow(true), 10000);

    return () => clearTimeout(timer);
  }, [busy]);

  useEffect(() => {
    if (receipt) success.current?.focus();
  }, [receipt]);

  function change(name, value) {
    setValues((current) => {
      const next = { ...current, [name]: value };

      if (name === "role") {
        for (const key of [
          "formatRating",
          "adminRating",
          "issues",
          "solutions",
          "streamRating",
          "casterRating",
          "retention",
        ]) {
          delete next[key];
        }
      }

      return next;
    });

    setErrors({});
    setError("");
  }

  async function submit(eventObject) {
    eventObject.preventDefault();

    if (lock.current) return;

    const problems = validateAnswers(fields, values, session.eventId, feedback);

    setErrors(problems);

    if (Object.keys(problems).length) {
      const first = form.current?.elements.namedItem(Object.keys(problems)[0]);
      (first instanceof RadioNodeList ? first[0] : first)?.focus?.();
      return;
    }

    if (!open) {
      setError("Đợt này đã đóng nhận biểu mẫu.");
      return;
    }

    if (!navigator.onLine) {
      setError("Vui lòng kết nối mạng trước khi gửi.");
      return;
    }

    lock.current = true;
    setBusy(true);
    setSlow(false);
    setError("");

    try {
      const target = feedback
        ? "event_feedback"
        : session.eventId === EVENT_IDS.NIGHT_MARKET
          ? "night_market_registrations"
          : "event_registrations";

      const payload = {
        schemaVersion: 1,
        sessionId: session.id,
        eventId: session.eventId,
        rulesVersion: session.rulesVersion,
        answers: normalizeAnswers(fields, values),
        createdAt: serverTimestamp(),
        ...(!feedback
          ? {
              status: "pending",
              roleVerified: false,
            }
          : {}),
      };

      const result = await addDoc(collection(db, target), payload);

      setReceipt(result.id);
    } catch (submissionError) {
      setError(communityError(submissionError));
    } finally {
      lock.current = false;
      setBusy(false);
      setSlow(false);
    }
  }

  if (receipt) {
    return (
      <div
        ref={success}
        tabIndex={-1}
        role="status"
        className="glass-panel p-6 sm:p-8"
      >
        <CheckCircle2 aria-hidden="true" className="h-8 w-8 text-emerald-300" />
        <h2 className="mt-4 font-display text-3xl font-extrabold text-white">
          Đã nhận {feedback ? "góp ý" : "đăng ký"} của bạn
        </h2>

        <p className="mt-3 max-w-[60ch] leading-7 text-slate-300">
          {feedback
            ? "Cảm ơn bạn đã giúp Ốc Thượng Đài tốt hơn."
            : "BTC sẽ kiểm tra thông tin. Thông báo này chưa phải xác nhận suất chính thức."}
        </p>

        <p className="my-6 text-sm text-slate-400">
          Mã biên nhận{" "}
          <span className="break-all font-mono text-slate-200 select-all">
            {receipt}
          </span>
          . Chụp lại mã này nếu cần đối chiếu với BTC.
        </p>

        <button
          type="button"
          className="btn-secondary"
          onClick={() => {
            setReceipt("");
            setValues({});
            setErrors({});
          }}
        >
          {feedback ? "Gửi thêm một góp ý" : "Gửi thêm một đăng ký"}
        </button>
      </div>
    );
  }

  return (
    <form
      ref={form}
      onSubmit={submit}
      noValidate
      id="session-form"
      className="glass-panel scroll-mt-24 space-y-6 p-5 sm:p-8"
      aria-busy={busy}
    >
      <div>
        <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
          {session.title}
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          Lịch thi đấu: {formatTime(session.startsAt)} (giờ Việt Nam)
        </p>
      </div>

      <p className="whitespace-pre-wrap leading-7 text-slate-300">
        {session.rulesSummary}
      </p>

      {!feedback && event?.kind === "tournament" && (
        <div className="notice space-y-2">
          Điều kiện xét cấp role <strong>Ốc Tráng Sĩ</strong>: level Discord tối
          thiểu <strong>{session.minimumDiscordLevel}</strong>, áp dụng theo quy
          chế {session.rulesVersion}.
          <p>
            Khai báo trong form cần được MOD kiểm tra trên Discord. Website chưa
            tự cấp role.
          </p>
          <Link
            to={event.rulesPath}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            Đọc quy chế giải đấu (tab mới, form vẫn giữ nguyên)
          </Link>
        </div>
      )}

      {!feedback && session.eventId === EVENT_IDS.NIGHT_MARKET && (
        <p className="notice notice-error">
          Bạn tự đăng nhập và chia sẻ màn hình qua Discord. Không gửi tài khoản,
          mật khẩu, mã OTP hoặc mã khôi phục trong biểu mẫu.
        </p>
      )}

      {!open && (
        <p role="alert" className="notice">
          Đợt này đã đóng nhận biểu mẫu.
        </p>
      )}

      <fieldset disabled={busy || !open} className="min-w-0 space-y-6">
        <legend className="sr-only">Thông tin biểu mẫu</legend>

        <p className="text-sm text-slate-400">
          Ô có dấu <span className="text-rose-300">*</span> là bắt buộc.
        </p>

        <Fields
          fields={fields}
          values={values}
          errors={errors}
          onChange={change}
        />

        <p className="text-sm leading-6 text-slate-400">
          Thông tin được gửi riêng đến BTC để xử lý{" "}
          {feedback ? "góp ý" : "đăng ký"}. Không nhập thông tin bảo mật tài
          khoản.
        </p>

        <button
          type="submit"
          className="btn-primary w-full"
          disabled={busy || !open}
        >
          {busy && (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          )}

          {busy ? "Đang gửi…" : feedback ? "Gửi đánh giá" : "Gửi đăng ký"}
        </button>
      </fieldset>

      {error && (
        <p role="alert" className="notice notice-error">
          {error}
        </p>
      )}

      <p role="status" className="text-sm text-slate-400">
        {busy
          ? slow
            ? "Kết nối đang chậm. Giữ trang mở và chờ xác nhận, đừng gửi lại."
            : "Đang chờ máy chủ xác nhận…"
          : ""}
      </p>
    </form>
  );
}

export default function CommunityPortal({ feedback = false }) {
  const { items, loading, error } = useCommunitySessions();
  const [searchParams, setSearchParams] = useSearchParams();
  const [pickedId, setPickedId] = useState(() => searchParams.get("dot") ?? "");

  const sessions = items.filter((session) =>
    feedback
      ? session.eventId !== EVENT_IDS.NIGHT_MARKET && session.feedbackOpen
      : session.registrationOpen,
  );

  const selected =
    sessions.find((session) => session.id === pickedId) ??
    (sessions.length === 1 ? sessions[0] : undefined);

  function pick(id) {
    setPickedId(id);
    const next = new URLSearchParams(searchParams);
    next.set("dot", id);
    setSearchParams(next, { replace: true, preventScrollReset: true });
    if (window.matchMedia("(max-width: 1023px)").matches) {
      window.requestAnimationFrame(() =>
        document
          .getElementById("session-form")
          ?.scrollIntoView({ block: "start" }),
      );
    }
  }

  return (
    <PageLayout
      title={feedback ? "Góp ý cho Ốc Thượng Đài" : "Chọn kèo. Ghi tên. Lên sàn."}
      description={
        feedback
          ? "Chia sẻ trải nghiệm để BTC làm các giải Ốc Thượng Đài sau tốt hơn."
          : "Chọn một đợt đang mở, điền thông tin và chờ BTC xác nhận suất."
      }
      actions={
        <nav aria-label="Hoạt động cộng đồng" className="segmented">
          <NavLink
            to="/register"
            end
            className={({ isActive }) =>
              `nav-link ${isActive ? "nav-link-active" : ""}`
            }
          >
            Đăng ký tham gia
          </NavLink>
          <NavLink
            to="/feedback"
            end
            className={({ isActive }) =>
              `nav-link ${isActive ? "nav-link-active" : ""}`
            }
          >
            Gửi góp ý sau giải
          </NavLink>
        </nav>
      }
    >
      {loading && (
        <p role="status" className="flex items-center gap-2 text-slate-300">
          <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
          Đang tải các đợt hoạt động…
        </p>
      )}

      {error && (
        <p role="alert" className="notice notice-error max-w-2xl">
          {error}
        </p>
      )}

      {!loading && !error && sessions.length === 0 && (
        <div className="glass-panel max-w-2xl p-6 sm:p-8">
          <h2 className="font-display text-3xl font-extrabold text-white">
            {feedback ? "Chưa mở góp ý" : "Chưa có đợt nào đang mở"}
          </h2>
          <p className="mt-3 leading-7 text-slate-300">
            {feedback
              ? "Biểu mẫu góp ý sẽ mở sau mỗi giải. Theo dõi Discord của Hang Ocvoivoii để nhận thông báo."
              : "Đợt đăng ký tiếp theo sẽ được thông báo trên Discord và Facebook của Ốc. Trong lúc chờ, đọc trước quy chế để sẵn sàng lên sàn."}
          </p>
          <Link to="/rules" className="btn-secondary mt-6">
            Đọc quy chế giải
          </Link>
        </div>
      )}

      {sessions.length > 0 && (
        <div className="grid items-start gap-6 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-8">
          <div>
            <h2 className="mb-3 text-sm font-semibold text-slate-400">
              {sessions.length > 1
                ? `${sessions.length} đợt đang mở`
                : "Đợt đang mở"}
            </h2>
            <ul className="space-y-2">
              {sessions.map((session) => (
                <li key={session.id}>
                  <button
                    type="button"
                    aria-pressed={session.id === selected?.id}
                    onClick={() => pick(session.id)}
                    className="session-option"
                  >
                    <span className="block text-sm text-cyan-300">
                      {
                        COMMUNITY_EVENTS.find(
                          (event) => event.id === session.eventId,
                        )?.title
                      }
                    </span>
                    <span className="mt-1 block font-semibold text-white">
                      {session.title}
                    </span>
                    <span className="mt-1 block text-sm text-slate-400">
                      {formatTime(session.startsAt)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            {selected ? (
              <SessionForm
                key={`${selected.id}-${selected.rulesVersion}-${feedback}`}
                session={selected}
                feedback={feedback}
              />
            ) : (
              <p className="glass-panel p-6 text-slate-300 sm:p-8">
                Chọn một đợt trong danh sách để mở biểu mẫu.
              </p>
            )}
          </div>
        </div>
      )}
    </PageLayout>
  );
}
