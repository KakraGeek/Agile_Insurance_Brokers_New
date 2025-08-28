import * as React from 'react'
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// ReUI utility functions
export function createReUIComponent<T extends Record<string, any>>(
  baseComponent: React.ComponentType<T>,
  defaultProps: Partial<T> = {}
) {
  return (props: T) => {
    const mergedProps = { ...defaultProps, ...props }
    return React.createElement(baseComponent, mergedProps)
  }
}

export function withReUIProps<T extends Record<string, any>>(
  Component: React.ComponentType<T>,
  reuiProps: Partial<T>
) {
  return (props: T) => {
    const mergedProps = { ...reuiProps, ...props }
    return React.createElement(Component, mergedProps)
  }
}
