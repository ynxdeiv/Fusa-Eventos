import { SelectField } from "@/components/form/select-field";
import { CreateEventFormHandlerType } from "@/types";
import { GroupField } from "@prismicio/client";
import { Controller } from "react-hook-form";
import {
  CategoryDocumentDataCategoryItem,
  Simplify
} from "../../../../../../prismicio-types";
import { SelectItem } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import SelectAttractions from "../select-attractions";
import { ErrorMessage } from "@/components/error-message";
import { EventTooltip } from "./event-attraction-tooltip";

interface EventCategoryForm extends CreateEventFormHandlerType {
  categories:
    | GroupField<Simplify<CategoryDocumentDataCategoryItem>>
    | undefined;
}

export function EventCategoryForm({ form, categories }: EventCategoryForm) {
  const {
    control,
    formState: { errors }
  } = form;

  return (
    <div className="xs:grid-cols-[140px_1fr] grid grid-cols-1 gap-5 sm:gap-16">
      <Controller
        control={control}
        name="category"
        render={({ field: { onChange, value } }) => {
          return (
            <SelectField
              error={!!errors.category}
              errorMessage={errors.category?.message}
              id="category"
              label="Categoria"
              placeholder="Categoria"
              onValueChange={onChange}
              selectValue={value}
            >
              {categories?.map((category) => {
                return (
                  <SelectItem
                    key={category.categoryimage.id}
                    value={category.categorytext as string}
                  >
                    {category.categorytext}
                  </SelectItem>
                );
              })}
            </SelectField>
          );
        }}
      />

      <div className="flex flex-col gap-1">
        <Label htmlFor="select-tags" className="flex items-center gap-1">
          Atrações{" "}
          <EventTooltip message="Digite o nome da atração e clique no botão ou ENTER para adicionar." />
        </Label>
        <Controller
          control={control}
          name="attractions"
          render={({ field: { onChange, value, ...rest } }) => {
            return (
              <SelectAttractions
                defaultSelectValue={value}
                onValueChange={onChange}
                {...rest}
                aria-invalid={!!errors.attractions}
              />
            );
          }}
        />
        <ErrorMessage
          isError={!!errors.attractions}
          message={errors.attractions?.message}
        />
      </div>
    </div>
  );
}
