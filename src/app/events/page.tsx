"use client";

import { EventPagination } from "./_components/event-pagination";
import { EventSearchBar } from "@/components/event-search-bar";
import { EventCard } from "@/components/events/event-card";
import { Spinner } from "@/components/ui/spinner";
import { useGetEvents } from "@/hooks/use-get-events";
import { AxiosError } from "axios";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const EVENTS_PER_PAGE = 6;

const errorType: Record<number, string> = {
  400: "Erro ao buscar os eventos.",
  401: "Sem permissão para realizar esse tipo de busca.",
  404: "Não foram encontrado eventos com o filtro selecionado."
};

export default function EventsPage() {
  const { replace } = useRouter();
  const searchParams = useSearchParams();
  const [activePage, setActivePage] = useState(
    Number(searchParams.get("page")) || 1
  );

  const { data, isLoading, isError, isSuccess, error } = useGetEvents({
    params: {
      name: searchParams.get("name") ?? "",
      date: searchParams.get("date") ?? "",
      category: searchParams.get("category") ?? "",
      limit: EVENTS_PER_PAGE,
      page: activePage,
      active: searchParams.get("active")
        ? searchParams.get("active") === "true"
        : true,
      timeframe:
        String(searchParams.get("timeframe")) === "past"
          ? "past"
          : String(searchParams.get("timeframe")) === "upcoming"
            ? "upcoming"
            : undefined
    }
  });

  function handleSetURLParams(page: number) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", page.toString());

    replace(`/events?${params.toString()}`);
  }

  function handleChangePage(activePage: number) {
    setActivePage(activePage);
    handleSetURLParams(activePage);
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

  useEffect(() => {
    if (!searchParams.get("page")) {
      handleSetURLParams(1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main className="min-h-dvh w-full pt-8">
      <div className="mx-auto w-full max-w-[1208px] px-5">
        <div className="flex flex-col gap-20">
          <EventSearchBar />

          {isLoading && (
            <div className="mx-auto w-full">
              <Spinner />
            </div>
          )}

          {isSuccess && (
            <>
              <section className="grid grid-cols-1 gap-x-10 gap-y-[50px] sm:grid-cols-2 lg:grid-cols-3">
                {data?.data?.map((event) => {
                  return (
                    <Link href={`/events/${event.id}`} key={event.id}>
                      <EventCard event={event} showTags />
                    </Link>
                  );
                })}
              </section>

              {data?.data.length === 0 && (
                <div className="mx-auto h-full text-white">
                  Não tem eventos nessa página.
                </div>
              )}

              {isSuccess && data && (
                <EventPagination
                  activePage={activePage}
                  eventsCount={data.meta.totalEvents}
                  handleChangePage={handleChangePage}
                  eventsPerPage={data.meta.eventsPerPage}
                />
              )}
            </>
          )}

          {isError && (
            <div className="mx-auto h-full text-white">
              {errorType[(error as AxiosError).status as number]}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
