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

interface EventsSliderProps {
  data: Event[];
}

const positions = ["center", "left1", "left", "right", "right1"];

const imageVariants = {
  center: { x: "0%", scale: 1, zIndex: 5 },
  left1: { x: "-25%", scale: 0.7, zIndex: 3 },
  left: { x: "-40%", scale: 0.5, zIndex: 2 },
  right: { x: "40%", scale: 0.5, zIndex: 1 },
  right1: { x: "25%", scale: 0.7, zIndex: 3 }
};

interface EventSlide extends Event {
  address: AddressFromCep;
}

export function EventsSlider({ data }: EventsSliderProps) {
  const [positionIndexes, setPositionIndexes] = useState([0, 1, 2, 3, 4]);
  const [events, setEvents] = useState<EventSlide[]>([]);
  const [showSlide, setShowSlide] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  function handleNext() {
    setPositionIndexes((prevIndexes) => {
      const updatedIndexes = prevIndexes.map(
        (prevIndex) => (prevIndex + 1) % 5
      );
      return updatedIndexes;
    });
  }

  function handleBack() {
    setPositionIndexes((prevIndexes) => {
      const updatedIndexes = prevIndexes.map(
        (prevIndex) => (prevIndex + 4) % 5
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
    const response = await getCepData(rawCep);
    const cep = response?.data;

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

      let filledSlides = [...slides];
      while (filledSlides.length < 5) {
        const missing = 5 - filledSlides.length;
        filledSlides = filledSlides.concat(filledSlides.slice(0, missing));
      }

      setEvents(filledSlides);
      setShowSlide(true);
      setIsLoading(false);
    } else {
      setIsLoading(false);
    }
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
      <div className="xs:h-[340px] relative flex h-[200px] w-full items-center justify-between sm:h-[400px] md:h-[500px]">
        <button className="hidden sm:block">
          <ArrowCircleLeft
            className="size-16 text-white"
            onClick={handleBack}
          />
        </button>

        {showSlide && (
          <motion.div
            className="relative mx-auto flex h-full w-full cursor-grab items-center justify-center"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={handleDragEnd}
          >
            {events.map((event, index) => (
              <motion.img
                key={index}
                src={event.image}
                alt={event.name}
                className="rounded-custom absolute max-h-[440px] w-[80%] sm:w-[60%]"
                initial="left"
                animate={positions[positionIndexes[index]]}
                variants={imageVariants}
                transition={{ duration: 0.5 }}
                draggable={false}
              />
            ))}
          </motion.div>
        )}

        <button className="hidden sm:block">
          <ArrowCircleRight
            className="size-16 text-white"
            onClick={handleNext}
          />
        </button>
      </div>

      <div className="mx-auto flex items-center gap-3 pb-12 sm:hidden">
        <button>
          <ArrowCircleLeft className="size-9 text-white" onClick={handleBack} />
        </button>

        <button>
          <ArrowCircleRight
            className="size-9 text-white"
            onClick={handleNext}
          />
        </button>
      </div>

      <div className="mx-auto flex max-w-[618px] flex-col items-center gap-5">
        <h6 className="text-center text-4xl font-bold text-white">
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
      </div>
    </div>
  );
}
