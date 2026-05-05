import Image from "next/image";

// 会社紹介セクションの統計
const stats = [
  { value: "12+", label: "Customers" },
  { value: "14+", label: "Offices" },
  { value: "10+", label: "Students" },
];

// 「We are a global, boutique real estate brokerage」セクション
export function About() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto w-full max-w-[1384px]">
        {/* セクション見出し */}
        <h2 className="mx-auto max-w-[785px] text-center text-[36px] font-semibold leading-[1.2] text-black md:text-[44px] lg:text-[50px]">
          物件探しは、プロにおまかせ。
        </h2>

        <div className="mt-16 grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          {/* 左側: 説明・CTA・統計 */}
          <div className="flex flex-col gap-16">
            <div>
              <h3 className="text-[28px] font-semibold leading-[1.2] text-black md:text-[34px] lg:text-[38px]">
                不動産取引を、よりスムーズに。
              </h3>
              <p className="mt-6 max-w-[474px] text-[16px] leading-[24px] text-black">
                物件探しから契約まで、お客様の希望に寄り添いながら丁寧にサポートします。住まい選びに関する不安や疑問も、お気軽にご相談ください。
              </p>
            </div>

            {/* CTAボタン (Book Now! / Read More) */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#"
                className="flex h-[60px] items-center justify-center rounded-[40px] bg-[#1f1f1f] px-9 text-[16px] text-[#fefeff] hover:opacity-90"
              >
                Book Now!
              </a>
              <a
                href="#"
                className="flex h-[60px] items-center justify-center rounded-[40px] border border-[#bebebe] bg-[#fefeff] px-9 text-[16px] text-[#1f1f1f] hover:opacity-90"
              >
                Read More
              </a>
            </div>

            {/* 数値ハイライト */}
            <dl className="flex flex-wrap gap-x-20 gap-y-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-[52px] font-semibold leading-[1.2] text-black md:text-[60px] lg:text-[67px]">
                    {stat.value}
                  </dt>
                  <dd className="mt-2 text-[16px] leading-[1.2] text-black">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* 右側: 画像 */}
          <div className="relative h-[400px] w-full overflow-hidden rounded-[8px] lg:h-[577px]">
            <Image
              src="/figma/about.webp"
              alt="不動産取引のスタッフ"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
