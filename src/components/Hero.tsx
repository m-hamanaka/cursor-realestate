"use client";

import Image from "next/image";

// ヒーローセクション: グラデーション背景の大型バナー
export function Hero() {
  return (
    <section className="px-6 pt-12">
      <div
        className="relative isolate mx-auto w-full max-w-[1384px] overflow-hidden rounded-[15px]"
        // 下層: 線形グラデーション (#C1DEE8 → #FBD9B9)
        style={{
          background: "linear-gradient(90deg, #C1DEE8 0%, #FBD9B9 100%)",
        }}
      >
        {/* 上層: ノイズパターンを 50% 不透明で重ねる (Figma の元レイヤー指定に合わせる) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-50"
          style={{
            backgroundImage: "url('/figma/pattern.webp')",
            backgroundSize: "100px 100px",
            backgroundRepeat: "repeat",
          }}
        />

        <div className="flex flex-col items-center justify-between gap-10 px-[25px] py-12 lg:h-[550px] lg:flex-row lg:px-12">
          {/* 左側: テキストとメール入力 */}
          <div className="w-full max-w-[479px] shrink-0">
            <p className="text-[16px] leading-[1.2] text-black">
              不動産管理を、もっと簡単に。
            </p>
            <h1 className="mt-7 text-[44px] font-semibold leading-[1.2] text-black md:text-[56px] lg:text-[67px]">
              物件管理を、
              <br />
              スマートに。
            </h1>
            <p className="mt-7 max-w-[435px] text-[16px] leading-[24px] text-black">
              スーパー、駅、バス停など、暮らしに必要な環境がそろった物件をご提案します。
            </p>

            {/* メール入力 + Get a Quote ボタン */}
            <form
              className="mt-10 flex h-[60px] w-full max-w-[438px] items-stretch rounded-[40px] bg-[#fefeff] pl-6"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Enter your email"
                aria-label="Email"
                // min-w-0 がないと <input> の intrinsic 幅でボタンが押し出される
                className="h-full min-w-0 flex-1 bg-transparent text-[16px] leading-[24px] text-black outline-none placeholder:text-black/45"
              />
              <button
                type="submit"
                className="shrink-0 rounded-[40px] bg-[#1f1f1f] px-[25px] text-[16px] font-semibold leading-[24px] text-[#fefeff] hover:opacity-90"
              >
                Get a Quote
              </button>
            </form>
          </div>

          {/* 右側: 建物画像 */}
          <div className="relative h-[300px] w-full shrink-0 md:h-[420px] lg:h-[550px] lg:w-[648px]">
            <Image
              src="/figma/hero.webp"
              alt="モダンな住宅のイメージ"
              fill
              className="object-contain object-right"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
