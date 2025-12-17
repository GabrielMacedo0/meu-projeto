import * as React from "react"
import { ResponsiveContainer, Tooltip } from "recharts"
import type { TooltipProps } from "recharts"


import { cn } from "../../../src/components/lib/utils"


export function ChartContainer({
  children,
  className,
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("w-full h-[350px]", className)}>
      <ResponsiveContainer>{children}</ResponsiveContainer>
    </div>
  )
}

type ChartTooltipProps = TooltipProps<number, string> & {
  className?: string
}

export function ChartTooltip({ className, ...props }: ChartTooltipProps) {

  return (
    <Tooltip
      cursor={false}
      content={({ active, payload, label }) => {
        if (!active || !payload?.length) return null

        return (
          <div
            className={cn(
              "rounded-lg border bg-background p-2 text-sm shadow-md",
              className
            )}
          >
            <div className="mb-1 font-medium">{label}</div>
            <div className="space-y-1">
              {payload.map((item, index) => (
                <div key={index} className="flex justify-between gap-4">
                  <span>{item.name}</span>
                  <span className="font-mono">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        )
      }}
      {...props}
    />
  )
}
