import Image from "next/image";

// ナビゲーションリンク
const navLinks = ["About us", "Projects", "Agents", "Services", "Listings"];

// ヘッダー: ロゴ・ナビゲーション・「Other services」「Contact us」を含む丸枠バー
export function Header() {
  return (
    <header className="px-6 pt-6">
      <div className="mx-auto flex h-[86px] w-full max-w-[1384px] items-center justify-between rounded-[70px] bg-[#fafafa] px-9">
        {/* ロゴ */}
        <a href="#" className="flex items-center gap-[10px]" aria-label="Build">
          <Image
            src="/figma/logo-mark.svg"
            alt=""
            width={16}
            height={28}
            className="h-7 w-4"
          />
          <Image
            src="/figma/logo-text.svg"
            alt="Build"
            width={68}
            height={17}
            className="h-[17px] w-[68px]"
          />
        </a>

        {/* メインナビゲーション */}
        <nav className="hidden h-[60px] items-center rounded-[40px] bg-[#fefeff] px-9 lg:flex">
          <ul className="flex items-center gap-[26px] text-[16px] text-[#1f1f1f]">
            {navLinks.map((label) => (
              <li key={label}>
                <a href="#" className="whitespace-nowrap hover:opacity-70">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          {/* 検索アイコン */}
          <button
            type="button"
            aria-label="Search"
            className="ml-7 grid h-6 w-6 place-items-center"
          >
            <Image
              src="/figma/search.svg"
              alt=""
              width={24}
              height={24}
            />
          </button>
        </nav>

        {/* 右側: Other services / Contact us */}
        <div className="hidden items-center gap-6 lg:flex">
          <button
            type="button"
            className="flex items-center gap-2 text-[16px] text-[#1f1f1f] hover:opacity-70"
          >
            Other services
            <Image
              src="/figma/arrow-right.svg"
              alt=""
              width={18}
              height={18}
              className="rotate-90"
            />
          </button>
          <a
            href="#"
            className="flex h-[60px] items-center justify-center rounded-[40px] border border-[#bebebe] bg-[#fefeff] px-[35px] text-[16px] text-[#1f1f1f] hover:opacity-90"
          >
            Contact us
          </a>
        </div>
      </div>
    </header>
  );
}
