import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-paper px-6 text-center">
      <p className="eyebrow mb-8">Error 404</p>
      <h1 className="display text-[26vw] leading-none text-ink sm:text-[12rem]">404</h1>
      <p className="mt-4 max-w-md text-pretty text-[15px] leading-relaxed text-ink-soft">
        This page has drifted off the map. Let’s get you back to solid ground.
      </p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
        <Button href="/" variant="solid" size="lg">Back home</Button>
        <Button href="/properties" variant="outline" size="lg" withArrow={false}>Browse residences</Button>
      </div>
    </div>
  );
}
