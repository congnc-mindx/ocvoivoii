// src/pages/Home.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Loader2, Play } from "lucide-react";
import useYouTubeVideos from "../../hooks/useYouTubeVideos";
import useBrands from "../../hooks/useBrands";
import useCommunitySessions from "../community/useCommunitySessions";
import { COMMUNITY_EVENTS } from "../community/model";
import { defaultBrands, getGamingChannels } from "../../data/ecosystem";
import ExternalLink from "../ExternalLink";
import PlatformIcon from "../icons/PlatformIcon";
import EcosystemPreview from "../ecosystem/EcosystemPreview";

const TIME_ZONE = "Asia/Ho_Chi_Minh";

function shortTime(value) {
  if (!value?.toDate) return "Sắp chốt giờ";
  return value
    .toDate()
    .toLocaleString("vi-VN", {
      timeZone: TIME_ZONE,
      weekday: "short",
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
}

function KeoBoard() {
  const { items, loading, error } = useCommunitySessions();
  const open = items.filter((session) => session.registrationOpen);

  return (
    <aside aria-labelledby="keo-heading" className="keo-board p-6 sm:p-8">
      <h2 id="keo-heading" className="keo-board-title">
        Bảng kèo
      </h2>
      <p className="mt-3 text-sm text-slate-400">
        Các đợt đang nhận đăng ký, giờ Việt Nam.
      </p>

      {loading ? (
        <p
          role="status"
          className="mt-6 flex items-center gap-2 text-sm text-slate-300"
        >
          <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
          Đang xem quán có kèo gì…
        </p>
      ) : error || !open.length ? (
        <p className="mt-6 text-[0.9375rem] leading-7 text-slate-200">
          {error
            ? "Chưa tải được bảng kèo. Mở mục Giải đấu để xem trực tiếp."
            : "Hôm nay quán chưa lên kèo mới. Theo dõi Discord và Facebook của Ốc để biết đợt tiếp theo."}
        </p>
      ) : (
        <ul className="keo-list mt-4">
          {open.slice(0, 4).map((session) => {
            const event = COMMUNITY_EVENTS.find(
              (item) => item.id === session.eventId,
            );
            return (
              <li key={session.id}>
                <Link
                  to={`/register?dot=${encodeURIComponent(session.id)}`}
                  className="keo-row"
                >
                  <span className="keo-name">
                    {session.title}
                    {event?.subtitle && <small>{event.subtitle}</small>}
                  </span>
                  <span aria-hidden="true" className="keo-leader" />
                  <span className="keo-time">{shortTime(session.startsAt)}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      <Link to="/register" className="btn-primary mt-6 w-full">
        {open.length ? "Ghi tên lên sàn" : "Xem trang giải đấu"}
      </Link>
    </aside>
  );
}

function VideoCard({ video, featured }) {
  const [playing, setPlaying] = useState(false);
  const published = new Date(video.publishedAt);
  const thumb = `https://i.ytimg.com/vi/${video.id}/${featured ? "sddefault" : "hqdefault"}.jpg`;

  return (
    <article
      className={`min-w-0 ${featured ? "md:col-span-2 lg:row-span-2" : ""}`}
    >
      <div className="relative aspect-video overflow-hidden rounded-lg bg-slate-900">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1`}
            title={video.title}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="video-facade"
          >
            <img
              src={thumb}
              alt=""
              loading="lazy"
              decoding="async"
              onError={(event) => {
                if (featured && !event.currentTarget.dataset.fallback) {
                  event.currentTarget.dataset.fallback = "1";
                  event.currentTarget.src = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
                }
              }}
              className="h-full w-full object-cover"
            />
            <span className="video-play">
              <Play aria-hidden="true" className="h-4 w-4 fill-current" />
              Phát video
              <span className="sr-only">: {video.title}</span>
            </span>
          </button>
        )}
      </div>
      <p className="mt-3 text-sm text-slate-400">
        <time dateTime={video.publishedAt}>
          {published.toLocaleDateString("vi-VN", { timeZone: TIME_ZONE })}
        </time>
      </p>
      <h3
        className={`mt-1 text-white ${featured ? "text-xl leading-8 font-bold sm:text-2xl sm:leading-9" : "text-base leading-7 font-semibold"}`}
      >
        {video.title}
      </h3>
    </article>
  );
}

export default function Home() {
  const { brands } = useBrands();
  const {
    videos,
    channelUrl,
    loading: videosLoading,
    error: videosError,
    retry: retryVideos,
  } = useYouTubeVideos();
  const socialChannels = getGamingChannels(
    brands.length ? brands : defaultBrands,
  );
  const youtube = socialChannels.find((channel) => channel.id === "youtube");
  const follow = socialChannels.filter((channel) => channel.url);

  return (
    <>
      <section aria-labelledby="home-heading">
        <div className="page-container home-hero grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <div>
            <p className="eyebrow">Ocvoivoii Gaming và Hang Ocvoivoii</p>

            <h1 id="home-heading" className="home-hero-title">
              Chơi hết mình.
              <br />
              Vui hết cỡ.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Ốc livestream VALORANT, mở giải cỏ Ốc Thượng Đài và rủ cả khung
              chat cùng lên kèo. Thắng thua tính sau, chơi đẹp là trước.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/register" className="btn-primary">
                Đăng ký giải đấu
              </Link>
              <Link to="/rules" className="btn-secondary">
                Đọc quy chế giải
              </Link>
            </div>

            {follow.length > 0 && (
              <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3">
                <p className="text-sm text-slate-400">Theo dõi Ốc</p>
                <ul className="flex flex-wrap gap-2">
                  {follow.map((channel) => (
                    <li key={channel.id}>
                      <a
                        href={channel.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-icon-link"
                        title={channel.label}
                      >
                        <PlatformIcon platform={channel.id} className="h-5 w-5" />
                        <span className="sr-only">
                          {channel.label} (mở trong tab mới)
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <KeoBoard />
        </div>
      </section>

      <section
        id="videos"
        aria-labelledby="videos-heading"
        className="border-t border-white/10"
      >
        <div className="page-container py-16 lg:py-20">
          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <h2 id="videos-heading" className="section-title">
                Video mới trên kênh
              </h2>
              <p className="mt-3 max-w-xl text-slate-400">
                Những trận đấu và khoảnh khắc mới nhất của Ocvoivoii Gaming.
              </p>
            </div>

            <ExternalLink
              href={channelUrl || youtube?.url}
              className="btn-secondary shrink-0"
            >
              <PlatformIcon platform="youtube" className="h-5 w-5" />
              Mở kênh YouTube
            </ExternalLink>
          </div>

          {videosLoading && (
            <p role="status" className="text-sm text-slate-400">
              Đang tải video mới…
            </p>
          )}

          {videosError && (
            <div role="alert" className="notice notice-error mb-6">
              <p>{videosError}</p>
              <button
                type="button"
                onClick={retryVideos}
                className="btn-secondary mt-3"
              >
                Tải lại video
              </button>
            </div>
          )}

          {videos.length > 0 && (
            <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
              {videos.map((video, index) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  featured={index === 0 && videos.length > 2}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <EcosystemPreview />

      <section className="border-t border-white/10">
        <div className="page-container flex flex-col justify-between gap-5 py-12 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-3xl font-extrabold text-white">
              Ai đứng sau những chiếc kèo?
            </h2>
            <p className="mt-2 text-slate-400">
              Hành trình, câu cửa miệng và góc máy của Ốc.
            </p>
          </div>
          <Link to="/about" className="btn-secondary shrink-0">
            Làm quen với Ốc
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
