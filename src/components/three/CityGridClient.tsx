'use client'
// Thin client-only wrapper — imported via next/dynamic with ssr:false.
// Keeps all R3F / Three.js code out of the server module graph entirely.
export { default } from './CityGrid'
