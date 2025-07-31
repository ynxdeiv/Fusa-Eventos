import { ArrowRight } from "@/components/icons";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem
} from "@/components/ui/carousel";
import { Spinner } from "@/components/ui/spinner";
import { useCategories } from "@/hooks/use-categories";
import { PrismicNextImage } from "@prismicio/next";
import { useEffect } from "react";
import { toast } from "react-toastify";

export function CategoriesSlider() {
  const { categories, isLoading, isError } = useCategories();

  function handleSearchCategory(categoryName: string) {
    window.location.href = `/events/?page=1&category=${categoryName}`;
  }

  useEffect(() => {
    if (isError) {
      toast("Não foi possível buscar as categorias", {
        autoClose: 1500,
        theme: "dark",
        type: "error"
      });
    }
  }, [isError]);

  if (isLoading) return <Spinner />;

  return (
    <Carousel>
      <CarouselContent className="-ml-4">
        {categories?.map((category) => {
          return (
            <CarouselItem
              key={crypto.randomUUID()}
              className="basis-[300px] pl-4 sm:basis-[376px]"
            >
              <div className="rounded-custom relative h-[193px] w-full self-start">
                <div className="relative z-[2] flex h-full flex-col justify-between p-[30px]">
                  <span className="text-[2rem] font-bold text-white">
                    {category.categorytext}
                  </span>

                  <Button
                    className="bg-blue/80 hover:bg-blue/50 rounded-custom h-auto self-end border-0 px-3 py-1"
                    onClick={() =>
                      handleSearchCategory(String(category.categorytext))
                    }
                  >
                    <ArrowRight className="h-6 w-6 text-white" />
                  </Button>
                </div>
                <PrismicNextImage
                  field={category.categoryimage}
                  className="rounded-custom absolute top-0 h-full w-full object-cover"
                />
                <div className="rounded-custom pointer-events-none absolute inset-0 bg-black/25" />
              </div>
            </CarouselItem>
          );
        })}
      </CarouselContent>
    </Carousel>
  );
}
