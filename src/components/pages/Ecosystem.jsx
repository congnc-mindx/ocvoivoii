import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Loader2 } from "lucide-react";
import PageLayout from "../PageLayout";
import BrandCard from "../ecosystem/BrandCard";
import useBrands from "../../hooks/useBrands";
import { ecosystemGroups } from "../../data/ecosystem";

export default function Ecosystem() {
  const { brands, loading, error, reload } = useBrands();
  const { hash } = useLocation();

  // Danh mục tải bất đồng bộ: cuộn tới thương hiệu được chọn khi dữ liệu đã có.
  useEffect(() => {
    if (loading || !hash) return;
    try {
      document
        .getElementById(decodeURIComponent(hash.slice(1)))
        ?.scrollIntoView({ block: "start" });
    } catch {
      /* hash không hợp lệ: bỏ qua */
    }
  }, [loading, hash]);
  return (
    <PageLayout
      title="Thế giới của Ocvoivoii"
      description="Bắt đầu từ game, mở ra những chuyến đi, âm nhạc và các dự án được xây dựng cùng nhau."
    >
      {loading ? (
        <div
          role="status"
          className="flex items-center gap-3 py-12 text-slate-400"
        >
          <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin" />
          Đang tải hệ sinh thái…
        </div>
      ) : error ? (
        <div role="alert" className="notice notice-error max-w-2xl">
          <p>{error}</p>
          <button type="button" onClick={reload} className="btn-secondary mt-3">
            Tải lại danh mục
          </button>
        </div>
      ) : brands.length ? (
        <div className="space-y-16">
          {ecosystemGroups.map((group) => {
            const entries = brands.filter((brand) => brand.group === group.id);
            if (!entries.length) return null;
            return (
              <section key={group.id} aria-labelledby={`group-${group.id}`}>
                <h2 id={`group-${group.id}`} className="section-title">
                  {group.title}
                </h2>
                <p className="mt-3 max-w-2xl leading-7 text-slate-400">
                  {group.description}
                </p>
                <div
                  className={`mt-7 grid gap-5 md:grid-cols-2 ${group.id === "main" ? "xl:grid-cols-2" : ""}`}
                >
                  {entries.map((brand) => (
                    <BrandCard key={brand.id} brand={brand} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="glass-panel max-w-2xl p-6 sm:p-8">
          <h2 className="font-display text-3xl font-extrabold text-white">
            Hẹn gặp những câu chuyện mới.
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-400">
            Danh mục hệ sinh thái đang được chuẩn bị. Trong lúc chờ, xem video
            mới nhất của Ocvoivoii Gaming trên trang chủ.
          </p>
        </div>
      )}
    </PageLayout>
  );
}
