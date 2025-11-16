'use client'

import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = useMemo(
    () => [
      {
        quote:
          "I was skeptical at first, but Fintrack truly simplifies my financial life. It was the best decision I've ever made.",
        name: 'Benjamin Carter',
        role: 'Senior Analyst',
        company: 'Veridian Dynamics',
        image: '/image2.jpg',
      },
      {
        quote:
          'The AI templates boosted our content output by 3x while keeping quality high. Our team loves it.',
        name: 'Sophia Reed',
        role: 'Content Lead',
        company: 'Nebula Media',
        image: '/image2.jpg',
      },
      {
        quote:
          'Clean UI, fast results, and great customization. It fits perfectly into our workflow.',
        name: 'Dylan Brooks',
        role: 'Product Manager',
        company: 'Orion Labs',
        image: '/image2.jpg',
      },
    ],
    []
  )

  useEffect(() => {
    const id = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(id)
  }, [testimonials.length])

  const currentTestimonial = testimonials[currentIndex]

  return (
    <section id='testimonials' className='z-50 px-10 mx-auto py-12 pb-24'>
      <div className=''>
        <div className='text-center mb-12'>
          <div className='flex justify-center gap-4 mb-8'>
            <div className='bg-primary/10 rounded-full w-fit justify-start p-[6px] items-start flex'>
              <span className='ml-3 mr-1 text-primary max-sm:text-[11px] hidden'>
                Testimonials
              </span>
            </div>
          </div>
          <h2 className='text-[43px] z-50 font-bold max-sm:text-[27px] mx-auto max-lg:w-full w-[800px] leading-tight'>
            Hear From Our Happy Customers
          </h2>
          <p className='pt-4 opacity-45 px-10 mx-auto w-[800px] max-lg:w-full'>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis vel
            risus at ligula interdum vestibulum. Mauris quis convallis nunc.
            Class aptent taciti sociosqu.
          </p>
        </div>

        <div className='rounded-xl border text-card-foreground border-none shadow-lg overflow-hidden w-[970px] max-lg:w-full mx-auto bg-primary bg-gradient-to-b from-[#5f0e7d] to-[#210a36]'>
          <div className='flex max-lg:flex-col flex-row'>
            <div
              key={`img-${currentIndex}`}
              className='flex items-center w-[400px] h-[400px] max-lg:w-full max-lg:h-[400px] justify-center relative animate-fade-in-scale'
            >
              <div
                className='absolute inset-0 pointer-events-none'
                style={{
                  background:
                    'radial-gradient(circle at center, transparent 50%, rgba(0, 0, 0, 0.5))',
                  zIndex: 1,
                }}
              ></div>
              <Image
                src={currentTestimonial.image}
                alt={currentTestimonial.name}
                width={400}
                height={400}
                className='w-full h-full object-cover object-center transition-opacity duration-300'
              />
            </div>
            <div className='w-1/2 max-lg:w-[80%] p-8 flex flex-col justify-center'>
              <div
                key={`text-${currentIndex}`}
                className='mb-6 animate-fade-in-up'
              >
                <p className='text-sm font-medium mb-2'>Customer says:</p>
                <blockquote className='text-lg opacity-55 leading-relaxed min-h-[120px] transition-all duration-300'>
                  &quot;{currentTestimonial.quote}&quot;
                </blockquote>
              </div>
              <div
                key={`author-${currentIndex}`}
                className='mb-6 animate-fade-in'
              >
                <p className='font-semibold'>{currentTestimonial.name}</p>
                <p className='text-sm opacity-55'>
                  {currentTestimonial.role}, {currentTestimonial.company}
                </p>
              </div>
              <div className='flex items-center justify-between'>
                <div className='flex items-center space-x-4'>
                  <button
                    className='gap-2 whitespace-nowrap rounded-full text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50 border border-white/30 bg-white/10 text-white shadow-sm hover:bg-white/20 px-4 py-2 flex items-center justify-center w-10 h-10 transition-all duration-200 hover:scale-105'
                    aria-label='Previous testimonial'
                    onClick={() =>
                      setCurrentIndex((prev) =>
                        prev > 0 ? prev - 1 : testimonials.length - 1
                      )
                    }
                  >
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='24'
                      height='24'
                      viewBox='0 0 24 24'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='2'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      className='lucide lucide-chevron-left w-5 h-5 text-white'
                    >
                      <path d='m15 18-6-6 6-6'></path>
                    </svg>
                  </button>
                  <button
                    className='gap-2 whitespace-nowrap rounded-full text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 flex border-none shadow items-center justify-center w-10 h-10 transition-all duration-200 hover:scale-105'
                    aria-label='Next testimonial'
                    onClick={() =>
                      setCurrentIndex((prev) =>
                        prev < testimonials.length - 1 ? prev + 1 : 0
                      )
                    }
                  >
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='24'
                      height='24'
                      viewBox='0 0 24 24'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='2'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      className='lucide lucide-chevron-right w-5 h-5 text-white'
                    >
                      <path d='m9 18 6-6-6-6'></path>
                    </svg>
                  </button>
                </div>
                <div className='flex items-center gap-2'>
                  {testimonials.map((_, i) => (
                    <span
                      key={i}
                      aria-label={`Slide ${i + 1}`}
                      className={`block rounded-full transition-all ${
                        i === currentIndex
                          ? 'w-3 h-3 bg-white'
                          : 'w-2 h-2 bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
