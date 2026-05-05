"use client";

import Image from "next/image";

// ニュースレター登録セクション (グラデーション背景 + 3Dレンダリング画像)
export function Newsletter() {
  return (
    <section className="px-6 pb-16">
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

        <div className="flex flex-col items-center justify-between gap-10 px-[25px] py-12 lg:flex-row lg:px-12">
          {/* 左側: 見出し + 説明 + 入力フォーム */}
          <div className="w-full max-w-[642px] shrink-0">
            <h2 className="text-center text-[36px] font-semibold leading-[1.2] text-black md:text-[44px] lg:text-left lg:text-[50px]">
              最新の物件情報を受け取る
            </h2>
            <p className="mt-6 max-w-[526px] text-[16px] leading-[24px] text-black">
              新着物件やおすすめ情報をメールでお届けします。気になるエリアの物件情報を、いち早くチェックできます。
            </p>

            <form
              className="mt-10 flex h-[60px] w-full max-w-[450px] items-stretch rounded-[40px] bg-[#fefeff] pl-6"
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

          {/* 右側: 3Dレンダリング画像 */}
          <div className="relative h-[300px] w-full shrink-0 md:h-[400px] lg:h-[479px] lg:w-[522px]">
            <Image
              src="/figma/newsletter-3d.webp"
              alt="3Dレンダリングされた住宅"
              fill
              className="object-contain object-right"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
