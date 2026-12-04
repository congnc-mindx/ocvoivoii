// src/components/Footer.jsx
import { Link } from "react-router-dom";
import { navigation } from "../config/site";
import PlatformIcon from "./icons/PlatformIcon";
import BrandMark, { Wordmark } from "./BrandMark";

import useBrands from "../hooks/useBrands";
import { defaultBrands, getGamingChannels } from "../data/ecosystem";

export default function Footer() {
  const { brands } = useBrands();
  const source = brands.length ? brands : defaultBrands;
  const socialChannels = getGamingChannels(source);
  const ecosystemDirectory = source.filter((brand) => brand.group === "main");
  return (
    <footer className="mt-auto border-t border-white/10 bg-slate-950">
      <div className="page-container grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr]">
        <div>
          <Link
            to="/"
            aria-label="Ocvoivoii, về trang chủ"
            className="inline-flex items-center gap-2.5 rounded-lg"
          >
            <BrandMark className="h-9 w-9" />
            <Wordmark />
          </Link>

          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
            Chơi hết mình, vui hết cỡ. Góc nhỏ của Ốc cho game, những câu
            chuyện và cộng đồng Hang Ocvoivoii.
          </p>

          <ul
            aria-label="Mạng xã hội của Ocvoivoii Gaming"
            className="mt-5 flex flex-wrap gap-2"
          >
            {socialChannels.map((channel) => (
              <li key={channel.id}>
                {channel.url ? (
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
                ) : (
                  <span
                    className="social-icon-link opacity-35"
                    title={`${channel.label}: sắp cập nhật`}
                  >
                    <PlatformIcon platform={channel.id} className="h-5 w-5" />
                    <span className="sr-only">
                      {channel.label}: sắp cập nhật
                    </span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <nav aria-labelledby="footer-explore">
          <h2 id="footer-explore" className="text-sm font-semibold text-white">
            Khám phá
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1 md:grid-cols-1">
            {navigation.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="inline-block rounded py-1.5 text-sm text-slate-400 transition hover:text-white"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-ecosystem">
          <h2 id="footer-ecosystem" className="text-sm font-semibold text-white">
            Hệ sinh thái của Ốc
          </h2>
          <ul className="mt-4 space-y-1">
            {ecosystemDirectory.map((item) => (
              <li key={item.id}>
                <Link
                  to={{ pathname: "/ecosystem", hash: `#${item.id}` }}
                  className="inline-block rounded py-1.5 text-sm text-slate-400 transition hover:text-white"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/ecosystem" className="text-link mt-3 inline-block text-sm">
            Xem toàn bộ hệ sinh thái
          </Link>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="page-container flex flex-col gap-2 py-6 text-xs text-slate-400 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Ocvoivoii. Chơi vui, sống chất.</p>
          <p>Được tạo nên cùng cộng đồng Hang Ocvoivoii.</p>
        </div>
      </div>
    </footer>
  );
}
