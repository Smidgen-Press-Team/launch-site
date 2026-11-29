// TODO: replace GUIDE_URL with the real link to the guide
const GUIDE_URL = "#";

export function DeadlineBanner() {
  return (
    <div className="bg-rust text-white text-center py-4 px-6 text-[0.9375rem]">
      Project information, timeline, and FAQs:{" "}
      <a href={GUIDE_URL} className="font-semibold underline underline-offset-4 hover:opacity-80">
        View the guide&nbsp;<span aria-hidden="true">→</span>
      </a>
    </div>
  );
}
