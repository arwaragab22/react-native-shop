
import { Slider as SliderPrimitive } from "@base-ui/react/slider"
import { cn } from "cn"

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  ...props
}: SliderPrimitive.Root.Props) {
  const _values = Array.isArray(value)
    ? value
    : Array.isArray(defaultValue)
      ? defaultValue
      : [min, max]

  return (
    <SliderPrimitive.Root
      className={cn("data-horizontal:w-full data-vertical:h-full", className)}
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      thumbAlignment="edge"
      {...props}
    >
      <SliderPrimitive.Control className="relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-vertical:h-full data-vertical:min-h-40 data-vertical:w-auto data-vertical:flex-col">

        <SliderPrimitive.Track className="relative grow rounded-full bg-gray-300 h-4 w-full">
          <SliderPrimitive.Indicator className="absolute bg-blue-600 h-full rounded-full" />
        </SliderPrimitive.Track>

        {Array.from({ length: _values.length }, (_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            index={index}
            className="size-5 shrink-0 rounded-full border-2 border-primary bg-white ring-primary/50 transition-shadow hover:ring-4 focus-visible:ring-4 focus-visible:ring-primary focus-visible:outline-none"
          />
        ))}

      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

export { Slider }
