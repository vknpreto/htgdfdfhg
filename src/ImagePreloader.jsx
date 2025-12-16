import { useEffect, useState } from 'react'

export function ImagePreloader({ images, onComplete }) {
    const [loaded, setLoaded] = useState(false)

    useEffect(() => {
        if (!images || images.length === 0) {
            onComplete()
            return
        }

        let loadedCount = 0
        const totalImages = images.length

        // Create image elements with high priority
        const imagePromises = images.map((src, index) => {
            return new Promise((resolve) => {
                const img = new Image()

                // Set high priority for critical images
                if (index < 10) {
                    img.fetchPriority = 'high'
                }

                img.onload = () => {
                    loadedCount++
                    resolve()
                }
                img.onerror = () => {
                    loadedCount++
                    resolve() // Continue even if it fails
                }

                // Start loading immediately
                img.src = src
            })
        })

        Promise.all(imagePromises).then(() => {
            setLoaded(true)
            onComplete()
        })
    }, [images, onComplete])

    return null
}

export const QUIZ_IMAGES = [
    '/step10-characters.png',
    '/step10-character1.png',
    '/step10-character2.png',
    '/step10-character3.png',
    '/step10-character4.png',
    '/step11-nativity.png',
    '/step12-battle1.png',
    '/step12-battle2.png',
    '/step12-battle3.png',
    '/step12-battle4.png',
    '/step13-jericho.png',
    '/step14-rainbow.png',
    '/step15-prophets.png',
    '/step16-kings.png',
    '/step17-martyrs.png',
    '/author-photo.png',
    '/testimonial_maria.png',
    '/testimonial_carlos.png',
    '/testimonial_lucia.png',
    '/testimonial_juan.png',
    '/testimonial_sofia.png',
    '/whatsapp-icon.png',
    '/guarantee-badge.png',
    '/payment-info.png',
    'https://img.youtube.com/vi/EzPn6dCA2TM/maxresdefault.jpg',
    '/results-jesus.png',
    '/results-product.png',
    '/logo-vida-centro-biblico.png',
    '/sales-product-hero.png',
    '/pain-difficult.png',
    '/pain-order.png',
    '/pain-forget.png',
    '/pain-lost.png',
    '/bonus-app.png',
    '/bonus-summary.png',
    '/bonus-prayer.png',
    '/bonus-prophecies.png',
    '/extra-bonus-commandments.png',
    '/extra-bonus-plan.png',
    '/extra-bonus-women.png',
    '/extra-bonus-miracles.png',
    '/bonus-kids.png'
]
