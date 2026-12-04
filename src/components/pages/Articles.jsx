import { Link } from "react-router-dom";
import PageLayout from "../PageLayout";

export default function Articles() {
  return (
    <PageLayout
      title="Bài viết"
      description="Tin cộng đồng, thông báo và những câu chuyện sau mỗi giải đấu."
    >
      <div className="glass-panel max-w-2xl p-6 sm:p-8">
        <h2 className="font-display text-3xl font-extrabold text-white">
          Chưa có bài viết nào
        </h2>
        <p className="mt-3 leading-7 text-slate-300">
          Ốc đang gom chuyện hậu trường và tổng kết sau mỗi mùa Ốc Thượng Đài.
          Trong lúc chờ, xem lại các trận đấu hoặc đọc quy chế giải.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to={{ pathname: "/", hash: "#videos" }} className="btn-primary">
            Xem video mới
          </Link>
          <Link to="/rules" className="btn-secondary">
            Đọc quy chế giải
          </Link>
        </div>
      </div>
    </PageLayout>
  );
}
