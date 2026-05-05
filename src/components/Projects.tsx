import Image from "next/image";

// 物件カードのデータ
const projects = [
  {
    image: "/figma/project1.webp",
    title: "ソラリス・ヴィラズ",
    description: "開放感のある空間設計と、穏やかな街並みに寄り添うレジデンス。",
    rating: 4.84,
  },
  {
    image: "/figma/project2.webp",
    title: "ミラージュ・レジデンス",
    description: "洗練されたデザインと快適な暮らしを両立した、上質な住まい。",
    rating: 4.83,
  },
  {
    image: "/figma/project3.webp",
    title: "グランフォレスト・ハウス",
    description: "自然のぬくもりとモダンな暮らしが調和する、ゆとりある邸宅。",
    rating: 4.83,
  },
];

// 評価点に応じて星 (active 4個 + inactive 1個) を表示
function Stars({ rating }: { rating: number }) {
  // デザイン上はすべて 4個 active + 1個 inactive のため固定で表示
  const activeCount = 4;
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-[5px]">
        {Array.from({ length: 5 }).map((_, i) => (
          <Image
            key={i}
            src={
              i < activeCount
                ? "/figma/star-active.svg"
                : "/figma/star-inactive.svg"
            }
            alt=""
            width={17}
            height={17}
            className="h-[17px] w-[17px]"
          />
        ))}
      </div>
      <span className="ml-3 text-[16px] leading-[1.2] text-black">
        {rating.toFixed(2)}
      </span>
    </div>
  );
}

// 「Our recent projects」セクション
export function Projects() {
  return (
    <section className="px-6 py-16">
      <div className="mx-auto w-full max-w-[1384px]">
        {/* 見出し行 */}
        <p className="text-[16px] leading-[1.2] text-black">
          注目の物件
        </p>
        <div className="mt-4 flex items-center justify-between gap-6">
          <h2 className="text-[36px] font-semibold leading-[1.2] text-black md:text-[44px] lg:text-[50px]">
            最近の掲載物件
          </h2>

          {/* ナビゲーションボタン */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="前のプロジェクト"
              className="grid h-[45px] w-[45px] place-items-center rounded-full border border-[#bebebe] bg-white"
            >
              <Image src="/figma/arrow-left.svg" alt="" width={24} height={24} />
            </button>
            <button
              type="button"
              aria-label="次のプロジェクト"
              className="grid h-[45px] w-[45px] place-items-center rounded-full bg-[#1f1f1f]"
            >
              <Image
                src="/figma/arrow-right.svg"
                alt=""
                width={24}
                height={24}
              />
            </button>
          </div>
        </div>

        {/* 物件カードリスト */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <article key={idx} className="flex flex-col gap-5">
              <div className="relative h-[263px] w-full overflow-hidden rounded-[8px]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-[21px] font-semibold leading-[1.2] text-black">
                {project.title}
              </h3>
              <p className="max-w-[329px] text-[16px] leading-[24px] text-black">
                {project.description}
              </p>
              <Stars rating={project.rating} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
