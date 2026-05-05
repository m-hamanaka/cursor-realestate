import { About } from "@/components/About";
import { FadeIn } from "@/components/FadeIn";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Newsletter } from "@/components/Newsletter";
import { Projects } from "@/components/Projects";
import { Steps } from "@/components/Steps";

// 不動産ランディングページのトップページ
// 各セクションを FadeIn でラップしてスクロール時にふわっと表示する
export default function Home() {
  return (
    <main className="flex w-full flex-1 flex-col bg-white">
      <Header />
      <FadeIn>
        <Hero />
      </FadeIn>
      <FadeIn>
        <Steps />
      </FadeIn>
      <FadeIn>
        <Projects />
      </FadeIn>
      <FadeIn>
        <About />
      </FadeIn>
      <FadeIn>
        <Newsletter />
      </FadeIn>
    </main>
  );
}
