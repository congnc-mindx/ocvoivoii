import { Link } from "react-router-dom";
import useBrands from "../../hooks/useBrands";

export default function EcosystemPreview() {
  const { brands, loading, error } = useBrands();
  const featured = brands.filter((brand) => brand.group === "main");
  return (
    <section
      id="ecosystem"
      aria-labelledby="ecosystem-heading"
      className="border-t border-white/10"
    >
      <div className="page-container py-16 lg:py-20">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h2 id="ecosystem-heading" className="section-title">
              Ngoài game, Ốc còn làm gì?
            </h2>
            <p className="mt-3 max-w-xl text-slate-400">
              Những chuyến đi, âm nhạc và các dự án mang dấu ấn riêng của Ốc.
            </p>
          </div>
          <Link to="/ecosystem" className="btn-secondary shrink-0">
            Xem toàn bộ hệ sinh thái
          </Link>
        </div>

        {loading ? (
          <p role="status" className="mt-8 text-sm text-slate-400">
            Đang tải các nhánh của Ốc…
          </p>
        ) : error || !featured.length ? (
          <p className="mt-8 text-sm text-slate-400">
            Danh mục đang được cập nhật. Ghé lại sau nhé.
          </p>
        ) : (
          <ul className="mt-10 grid border-t border-white/10 md:grid-cols-2 md:gap-x-10">
            {featured.map((brand) => (
              <li key={brand.id} className="border-b border-white/10">
                <Link
                  to={{ pathname: "/ecosystem", hash: `#${brand.id}` }}
                  className="group block py-6"
                >
                  <span className="font-display text-3xl font-extrabold text-white transition-colors group-hover:text-cyan-300">
                    {brand.name}
                  </span>
                  <span className="mt-2 block max-w-md text-[0.9375rem] leading-7 text-slate-400">
                    {brand.description}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
