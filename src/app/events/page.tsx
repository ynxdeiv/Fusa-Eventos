"use client";

import { EventPagination } from "./_components/event-pagination";
import { EventSearchBar } from "@/components/event-search-bar";
import { EventCard } from "@/components/events/event-card";
import { Footer } from "@/components/footer";
import { Spinner } from "@/components/ui/spinner";
import { useGetEvents } from "@/hooks/use-get-events";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const EVENTS_PER_PAGE = 6;

type Pagination = {
  start: number;
  end: number;
};

export default function EventsPage() {
  const searchParams = useSearchParams();
  const [pagination, setPagination] = useState<Pagination>({
    start: 0,
    end: EVENTS_PER_PAGE
  });

  const { data, isLoading, isError, isSuccess } = useGetEvents({
    params: {
      name: searchParams.get("name") ?? "",
      date: searchParams.get("date") ?? "",
      category: searchParams.get("category") ?? ""
    }
  });

  const eventsFiltered = data?.slice(pagination?.start, pagination?.end);

  function handleChangePage(activePage: number) {
    if (data) {
      const paginationStart = EVENTS_PER_PAGE * (activePage - 1);

      setPagination({
        start: paginationStart,
        end: paginationStart + EVENTS_PER_PAGE
      });
    }
  }

  useEffect(() => {
    if (isError) {
      toast("Não foi possível obter os eventos", {
        autoClose: 1500,
        theme: "dark",
        type: "error"
      });
    }
  }, [isError]);

  return (
    <main className="min-h-dvh w-full pt-8">
      <div className="mx-auto w-full max-w-[1208px]">
        <div className="flex flex-col gap-20">
          <EventSearchBar />

          {isLoading && (
            <div className="mx-auto w-full">
              <Spinner />
            </div>
          )}

          {isSuccess && (
            <>
              <section className="grid grid-cols-3 gap-x-10 gap-y-[50px]">
                {eventsFiltered?.map((event) => {
                  return (
                    <Link href={`/events/${event.id}`} key={event.id}>
                      <EventCard event={event} />
                    </Link>
                  );
                })}
              </section>

              {isSuccess && data && (
                <EventPagination
                  eventsCount={data.length}
                  handleChangePage={handleChangePage}
                  eventsPerPage={EVENTS_PER_PAGE}
                />
              )}
            </>
          )}

          {isError && (
            <div className="mx-auto h-full text-white">
              Não foi possível obter os eventos
            </div>
          )}
        </div>

        <Footer />
      </div>
    </main>
  );
}
