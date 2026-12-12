import { useState } from 'react'
import { ratings as published } from './ratings.js'

const STORAGE_KEY = 'monster-can-ratings'

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}
  } catch {
    return {}
  }
}

export function useRatings() {
  const [local, setLocal] = useState(load)
  const ratings = { ...published, ...local }

  // Pressing the current rating again clears it.
  function rate(id, stars) {
    const next = { ...local, [id]: ratings[id] === stars ? 0 : stars }
    setLocal(next)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // storage unavailable: the rating lasts until the page is closed
    }
  }

  return { ratings, rate }
}
