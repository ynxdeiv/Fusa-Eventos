"use client";

import {
  ArrowCircleLeft,
  ArrowCircleRight,
  CalendarBlank,
  MapPin
} from "@/components/icons";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { AddressFromCep, Event } from "@/types";
import { getCepData } from "@/lib/routes";
import { formatEventDate } from "@/lib/utils";
import { isValid } from "date-fns";
import { useRouter } from "next/navigation";
import { ExternalLink } from "lucide-react";

interface EventsSliderProps {
  data: Event[];
}

const positions = ["center", "right1", "right", "left", "left1"];

const imageVariants = {
  center: { x: "0%", scale: 1, zIndex: 5 },
  left1: { x: "25%", scale: 0.7, zIndex: 3 },
  left: { x: "40%", scale: 0.5, zIndex: 2 },
  right: { x: "-40%", scale: 0.5, zIndex: 1 },
  right1: { x: "-25%", scale: 0.7, zIndex: 3 }
};

interface EventSlide extends Event {
  address: AddressFromCep;
}

export function EventsSlider({ data }: EventsSliderProps) {
  const { push } = useRouter();
  const [positionIndexes, setPositionIndexes] = useState<number[]>([]);
  const [events, setEvents] = useState<EventSlide[]>([]);
  const [showSlide, setShowSlide] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  function handleBack() {
    setPositionIndexes((prevIndexes) => {
      const updatedIndexes = prevIndexes.map(
        (prevIndex) => (prevIndex + 1) % events.length
      );
      return updatedIndexes;
    });
  }

  function handleNext() {
    setPositionIndexes((prevIndexes) => {
      const updatedIndexes = prevIndexes.map(
        (prevIndex) => (prevIndex + 4) % events.length
      );

      return updatedIndexes;
    });
  }

  function handleDragEnd(_: unknown, info: { offset: { x: number } }) {
    const dragThreshold = 80;
    if (info.offset.x < -dragThreshold) {
      handleNext();
    } else if (info.offset.x > dragThreshold) {
      handleBack();
    }
  }

  async function handleGetCepData(rawCep: string) {
    const cep = await getCepData(rawCep);

    if (cep) {
      return cep;
    }
  }

  async function handleGetSlides() {
    if (data.length > 0) {
      const slides = await Promise.all(
        data?.map(async (event) => {
          const cepData = await handleGetCepData(event.cep);
          return {
            ...event,
            address: cepData
          };
        }) ?? []
      );

      const positions = Array.from({ length: slides.length }).map((_, i) => i);

      setEvents(slides);
      setShowSlide(true);
      setIsLoading(false);
      setPositionIndexes(positions);
    } else {
      setIsLoading(false);
    }
  }

  function handleGoToEvent(eventId: string) {
    push(`/events/${eventId}`);
  }

  const currentEvent = events[positionIndexes[0]];

  useEffect(() => {
    handleGetSlides();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (events.length === 0 && !isLoading) {
    return (
      <div className="flex h-40 w-full items-center justify-center text-white">
        Não há eventos em destaque!
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col">
      <div className="xs:h-[450px] relative flex h-[300px] w-full items-center justify-between sm:h-[600px] md:h-[500px]">
        <button type="button" className="hidden sm:block" onClick={handleBack}>
          <ArrowCircleLeft className="size-16 text-white" />
        </button>

        {showSlide && (
          <motion.div
            className="relative mx-auto flex h-full w-full cursor-grab items-center justify-center"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={handleDragEnd}
          >
            {positionIndexes.map((eventIndex, i) => {
              const event = events[eventIndex];
              return (
                <motion.img
                  key={event.id}
                  src={event.image}
                  alt={event.name}
                  className="rounded-custom absolute max-h-[440px] w-[80%] sm:w-[60%]"
                  initial="left"
                  animate={positions[i]}
                  variants={imageVariants}
                  transition={{ duration: 0.5 }}
                  draggable={false}
                />
              );
            })}
          </motion.div>
        )}

        <button type="button" className="hidden sm:block" onClick={handleNext}>
          <ArrowCircleRight className="size-16 text-white" />
        </button>
      </div>

      <div className="mx-auto flex items-center gap-3 pb-12 sm:hidden">
        <button type="button" onClick={handleBack}>
          <ArrowCircleLeft className="size-9 text-white" />
        </button>

        <button type="button" onClick={handleNext}>
          <ArrowCircleRight className="size-9 text-white" />
        </button>
      </div>

      <div className="mx-auto flex max-w-[618px] flex-col items-center gap-5">
        <h6 className="flex items-center gap-3 text-center text-4xl font-bold text-white">
          {currentEvent?.name}
        </h6>
        <div className="flex flex-col items-center gap-2 sm:flex-row">
          <div className="flex items-center gap-1 text-white">
            <MapPin /> {currentEvent?.address?.estado} -{" "}
            {currentEvent?.address?.uf}
          </div>
          <div className="flex items-center gap-1 text-white">
            <CalendarBlank className="size-4" />{" "}
            {isValid(new Date(currentEvent?.date)) &&
              formatEventDate(currentEvent?.date)}
          </div>
        </div>
        <button
          type="button"
          onClick={() => handleGoToEvent(currentEvent.id)}
          className="flex items-center gap-1 text-sm text-white"
        >
          Ver evento <ExternalLink size={14} />
        </button>
      </div>
    </div>
  );
}
