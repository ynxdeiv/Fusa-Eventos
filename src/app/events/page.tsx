import { EventPagination } from "./_components/event-pagination";
import { EventSearchBar } from "@/components/event-search-bar";
import { EventCard } from "@/components/events/event-card";
import { Footer } from "@/components/footer";
import Link from "next/link";

export default function EventsPage() {
  return (
    <main className="w-full pt-8">
      <div className="mx-auto w-full max-w-[1208px]">
        <div className="flex flex-col gap-20">
          <EventSearchBar />

          <section className="grid grid-cols-3 gap-x-10 gap-y-[50px]">
            {Array.from({ length: 5 }).map(() => {
              return (
                <Link href="/" key={crypto.randomUUID()}>
                  <EventCard />
                </Link>
              );
            })}
          </section>

          <EventPagination />
        </div>

        <Footer />
      </div>
    </main>
  );
}
