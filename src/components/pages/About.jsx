// src/pages/About.jsx
import { Link } from "react-router-dom";
import PageLayout from "../PageLayout";
import ExternalLink from "../ExternalLink";
import PlatformIcon from "../icons/PlatformIcon";
import { defaultBrands, getGamingChannels } from "../../data/ecosystem";
import useBrands from "../../hooks/useBrands";
import aboutPortrait from "../../assets/ocvoivoii-about.jpeg";
import { milestones, catchphrases } from "../../data/about";

const setup = [
  { label: "Bộ xử lý", value: "Intel Core i5-14600K" },
  { label: "Card đồ họa", value: "MSI RTX 3060 Ventus 2X OC 12GB" },
  { label: "Bộ nhớ", value: "Kingston Fury Beast RGB 64GB DDR4 3600" },
  { label: "Lưu trữ", value: "Kingston KC3000 1TB" },
  { label: "Màn hình chính", value: "LG UltraGear 27G610A-B, QHD 200Hz" },
  { label: "Chuột", value: "Logitech G304 / G305" },
  { label: "Tai nghe", value: "Razer BlackShark V2 X USB" },
];

const interests = ["Gaming", "Livestream", "Du lịch", "Âm nhạc"];

export default function About() {
  const { brands } = useBrands();
  const socialChannels = getGamingChannels(
    brands.length ? brands : defaultBrands,
  );
  return (
    <PageLayout
      eyebrow="Hề internet, Vua Guardian"
      title="Chào bạn, mình là Ốc"
      description="Nguyễn Chí Công, người đứng sau Ocvoivoii Gaming, những buổi livestream và giải cỏ Ốc Thượng Đài."
    >
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
        <figure className="lg:sticky lg:top-24 lg:col-span-5 lg:col-start-8 lg:row-start-1">
          <div className="overflow-hidden rounded-xl border border-white/10 bg-slate-900">
            <img
              src={aboutPortrait}
              alt="Ốc (Nguyễn Chí Công) bên góc máy livestream"
              width={900}
              height={1200}
              decoding="async"
              className="aspect-[4/5] w-full object-cover object-[center_30%]"
            />
          </div>
          <figcaption className="mt-4 flex flex-wrap gap-2">
            {interests.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/15 px-3 py-1 text-sm text-slate-300"
              >
                {tag}
              </span>
            ))}
          </figcaption>
        </figure>

        <div className="min-w-0 lg:col-span-7 lg:row-start-1">
          <div className="max-w-[65ch] space-y-5 text-[1.0625rem] leading-8 text-slate-300">
            <p>
              Mình là Nguyễn Chí Công, được mọi người biết đến với cái tên
              Ocvoivoii. Mình làm nội dung gaming, livestream và tổ chức những
              hoạt động để mọi người có thêm cơ hội chơi cùng nhau.
            </p>
            <p>
              VALORANT là một phần quen thuộc của kênh. Ngoài những trận đấu,
              mình thích chia sẻ các tình huống vui, những lần xử lý chưa tới và
              cả quá trình từng chút một chơi tốt hơn.
            </p>
            <p>
              Với mình, một buổi lên sóng đáng nhớ không chỉ nằm ở thắng thua.
              Đó còn là lúc có người ghé vào trò chuyện, một nhóm tìm được đồng
              đội hay cả phòng cùng bật cười.
            </p>
          </div>

          <section aria-labelledby="about-timeline-title" className="mt-16">
            <h2 id="about-timeline-title" className="section-title">
              Hành trình của một streamer cỏ
            </h2>

            <ol className="mt-8 border-l border-white/15">
              {milestones.map(({ id, dateLabel, title, description }) => (
                <li key={id} className="relative pb-10 pl-7 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute top-2 -left-[5px] h-2.5 w-2.5 rounded-full bg-purple-600 ring-4 ring-slate-950"
                  />
                  {dateLabel && (
                    <p className="text-sm font-semibold text-cyan-300">
                      {dateLabel}
                    </p>
                  )}
                  <h3 className="mt-1 text-xl leading-8 font-bold text-white">
                    {title}
                  </h3>
                  <p className="mt-2 max-w-[62ch] leading-8 text-slate-400">
                    {description}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>

      <div className="mt-20 grid gap-12 lg:grid-cols-12 lg:gap-14">
        <section aria-labelledby="about-catchphrases-title" className="lg:col-span-5">
          <h2 id="about-catchphrases-title" className="section-title">
            Nghe là biết Ốc
          </h2>
          <p className="mt-3 max-w-md leading-7 text-slate-400">
            Ai hay ngồi trong khung chat chắc đã nghe mấy câu này đến thuộc.
          </p>
          <ul className="mt-8 space-y-6">
            {catchphrases.map(({ id, text }) => (
              <li key={id}>
                <blockquote className="font-display text-4xl leading-tight font-extrabold text-cyan-300 sm:text-5xl">
                  “{text}”
                </blockquote>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="about-setup-title" className="lg:col-span-7">
          <h2 id="about-setup-title" className="section-title">
            Góc máy của Ốc
          </h2>
          <dl className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {setup.map(({ label, value }) => (
              <div
                key={label}
                className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-4"
              >
                <dt className="text-sm text-slate-400">{label}</dt>
                <dd className="font-medium text-slate-100">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section
        aria-labelledby="about-connect-title"
        className="mt-20 border-t border-white/10 pt-12"
      >
        <h2 id="about-connect-title" className="section-title">
          Kết nối với Ốc
        </h2>
        <p className="mt-3 max-w-xl leading-7 text-slate-400">
          Anh em bốn bể một nhà, người dưng khác họ mãi là anh em.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {socialChannels.map((channel) => (
            <ExternalLink
              key={channel.id}
              href={channel.url}
              className="btn-secondary"
            >
              <PlatformIcon platform={channel.id} className="h-5 w-5" />
              {channel.label}
            </ExternalLink>
          ))}
        </div>
        <p className="mt-8 text-slate-400">
          Muốn biết Ốc còn làm gì ngoài game?{" "}
          <Link to="/ecosystem" className="text-link">
            Xem hệ sinh thái Ocvoivoii
          </Link>
        </p>
      </section>
    </PageLayout>
  );
}
