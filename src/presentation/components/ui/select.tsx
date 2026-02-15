"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/shared/utils/cn"

const Select = ({ value, onValueChange, children }: { value: string, onValueChange: (v: string) => void, children: React.ReactNode }) => {
    return (
        <div className="relative w-full">
            {React.Children.map(children, child => {
                if (React.isValidElement(child)) {
                    return React.cloneElement(child as React.ReactElement<any>, { value, onValueChange });
                }
                return child;
            })}
        </div>
    )
}

const SelectTrigger = ({ className, children, value, onValueChange }: any) => {
    return (
        <div
            className={cn(
                "flex h-10 w-full items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
                className
            )}
        >
            {children}
            <ChevronDown className="h-4 w-4 opacity-50" />
        </div>
    )
}

const SelectValue = ({ placeholder, value, children }: any) => {
    return <span>{value || placeholder}</span>
}

const SelectContent = ({ children, value, onValueChange }: any) => {
    // Simplified: just a native select for now if implementation is too hard without Radix
    return (
        <select
            value={value}
            onChange={(e) => onValueChange(e.target.value)}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        >
            {React.Children.map(children, child => {
                if (React.isValidElement(child) && (child.type as any).displayName === "SelectItem") {
                    const item = child as React.ReactElement<{ value: string; children: React.ReactNode }>;
                    return <option value={item.props.value}>{item.props.children}</option>
                }
                return null;
            })}
        </select>
    )
}

const SelectItem = ({ children, value }: any) => null;
SelectItem.displayName = "SelectItem";

export { Select, SelectTrigger, SelectValue, SelectContent, SelectItem }
