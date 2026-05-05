import Image from "next/image";

// 3ステップの紹介
const steps = [
  {
    icon: "/figma/messages.svg",
    title: "質問に答える",
    description: "希望条件を入力するだけで、簡単にスタートできます。",
  },
  {
    icon: "/figma/sms-tracking.svg",
    title: "プランを選ぶ",
    description: "条件に合った物件やサービス内容を比較して選べます。",
  },
  {
    icon: "/figma/edit-2.svg",
    title: "登録完了",
    description: "登録後は、担当者がスムーズにご案内します。",
  },
];

// 「Everything should be this easy.」のステップ紹介セクション
export function Steps() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto w-full max-w-[1384px]">
        {/* セクション見出し */}
        <div className="text-center">
          <p className="text-[16px] leading-[1.2] text-black">
            たった3ステップ。わずか3分。
          </p>
          <h2 className="mx-auto mt-4 max-w-[788px] text-[36px] font-semibold leading-[1.2] text-black md:text-[44px] lg:text-[50px]">
            物件探しは、もっと簡単でいい。
          </h2>
        </div>

        {/* 3カラムのステップ */}
        <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
          {steps.map((step) => (
            <div key={step.title} className="flex flex-col items-start gap-[22px]">
              <Image
                src={step.icon}
                alt=""
                width={75}
                height={75}
                className="h-[75px] w-[75px]"
              />
              <h3 className="text-[28px] font-semibold leading-[1.2] text-black">
                {step.title}
              </h3>
              <p className="max-w-[329px] text-[16px] leading-[24px] text-black">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
