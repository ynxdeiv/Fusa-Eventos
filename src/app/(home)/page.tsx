"use client";

import { EventSearchBar } from "@/components/event-search-bar";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { toast } from "react-toastify";
import { Hero } from "./_components/hero";
import { EventsSection } from "@/components/events/events-section";
import { useGetEvents } from "@/hooks/use-get-events";
import { CategoriesSlider } from "./_components/categories-slider";
import { EventsSlider } from "./_components/events-slider";
import { Spinner } from "@/components/ui/spinner";
import { useGetDisabledEvents } from "@/hooks/use-get-disabled-events";

const EVENTS_LIMIT = 8;

export default function Home() {
  const searchParams = useSearchParams();
  const { replace } = useRouter();

  const {
    data: lastEvents,
    isLoading: lastEventsLoading,
    isError: lastEventsError
  } = useGetDisabledEvents({
    params: { limit: EVENTS_LIMIT, timeframe: "past" }
  });

  const {
    data: nextEvents,
    isLoading: nextEventsLoading,
    isError: nextEventsError,
    isSuccess: nextEventsSuccess
  } = useGetEvents({
    params: { active: true, limit: EVENTS_LIMIT, timeframe: "upcoming" }
  });

  useEffect(() => {
    if (searchParams.get("error") === "Unauthorized") {
      toast("Você não tem permissão para acessar esta página.", {
        type: "error",
        theme: "dark",
        autoClose: 1500
      });

      replace("/");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div className="mx-auto w-full max-w-[1208px]">
        <EventSearchBar />
        <Hero />
        <section
          id="novidades"
          className="flex w-full flex-col items-center py-[50px]"
        >
          <h4 className="xs:text-4xl text-2xl font-bold text-white">
            EM DESTAQUE
          </h4>

          {nextEventsSuccess &&
            nextEvents?.data &&
            nextEvents.data.length > 0 && (
              <EventsSlider data={nextEvents.data.slice(0, 5)} />
            )}

          {nextEventsLoading ? (
            <div className="flex h-40 w-full items-center justify-center">
              <Spinner />
            </div>
          ) : (
            nextEventsError && (
              <div className="flex h-40 w-full items-center justify-center text-white">
                Ocorreu um erro ao buscar os eventos!
              </div>
            )
          )}
        </section>

        <section
          id="categorias"
          className="flex w-full flex-col justify-center gap-10 pt-16"
        >
          <div className="mx-auto flex w-full max-w-[1208px] flex-col gap-10 pb-9">
            <span className="text-lg font-bold text-white sm:text-4xl">
              Escolha por categoria
            </span>

            <CategoriesSlider />
          </div>
        </section>

        <section className="space-y-[50px] pb-16">
          <EventsSection
            title="O que vem por aí"
            seeMoreHref="/events?timeframe=upcoming&page=1"
            emptyMessage="Não há eventos para acontecer."
            events={nextEvents?.data}
            errorMessage={nextEventsError}
            isEventsLoading={nextEventsLoading}
          />

          <EventsSection
            title="Últimos shows"
            seeMoreHref="/events?timeframe=past&page=1"
            emptyMessage="Nenhum evento foi finalizado."
            events={lastEvents?.data}
            errorMessage={lastEventsError}
            isEventsLoading={lastEventsLoading}
          />
        </section>
      </div>
    </>
  );
}
