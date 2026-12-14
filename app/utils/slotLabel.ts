export function slotLabel(value: string) {
  const words = value.replace(/([a-z])([A-Z])/g, '$1 $2').replaceAll('-', ' ')
  return {
    value,
    label: words.replace(/\b\w/g, letter => letter.toUpperCase()) + ' Slot',
    description: `<template #${value}>`
  }
}
