type Props = {
  locale: string;
};

export default function Footer({ locale }: Props) {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="container-Sum-Si-Sum-Ha flex flex-col items-center justify-between gap-3 text-center text-sm text-white/55 md:flex-row">
        <div>© 2026 Sum-Si-Sum-Ha</div>
        <div>
          {locale === "th"
            ? "แอปสุ่มสุดสวยสำหรับทุกโมเมนต์"
            : "A beautiful random app for every fun moment"}
        </div>
      </div>
    </footer>
  );
}
