import { defineEventHandler, getQuery } from 'h3'

export default defineCachedEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const apiKey = config.GOOGLE_PLACES_API_KEY
  const { query } = getQuery(event)

  if (!query) {
    return { image: null }
  }

  if (!apiKey) {
    console.error('GOOGLE_PLACES_API_KEY is missing')
    return { image: null }
  }

  try {
    // 1. Find Place ID and Photos
    const searchUrl = `https://maps.googleapis.com/maps/api/place/findplacefromtext/json?input=${encodeURIComponent(query as string)}&inputtype=textquery&fields=photos&key=${apiKey}`
    const searchRes: any = await $fetch(searchUrl)

    if (searchRes.status !== 'OK' || !searchRes.candidates?.length) {
      return { image: null }
    }

    const place = searchRes.candidates[0]
    if (!place.photos?.length) {
      return { image: null }
    }

    const photoRef = place.photos[0].photo_reference
    
    // 2. Get Photo URL (resolve redirect)
    const photoUrl = `https://maps.googleapis.com/maps/api/place/photo?maxwidth=800&photo_reference=${photoRef}&key=${apiKey}`
    
    // Use native fetch to follow redirect and get final URL
    const response = await fetch(photoUrl)
    
    if (response.ok) {
        return { image: response.url }
    }
    
    return { image: null }

  } catch (e) {
    console.error('Google Places Photo Error:', e)
    return { image: null }
  }
}, {
  maxAge: 60 * 60 * 24, // Cache for 24 hours
  getKey: (event) => String(getQuery(event).query)
})