import Image from 'next/image'

export default function WhyUs() {
  const stats = [
    {
      value: '100+',
      title: 'Words Generated',
      description: 'By our powerful AI engine.',
    },
    {
      value: '50+',
      title: 'Templates Available',
      description: 'For all your content needs.',
    },
    {
      value: '100+',
      title: 'Users Empowered',
      description: 'A global community of creators.',
    },
    {
      value: '90%+',
      title: 'Time Saved',
      description: 'On content generation workflows.',
    },
  ]

  return (
    <section id="whyus" className="py-16 px-16 max-lg:px-10 relative bg-gradient-to-br z-50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-16">
          <div className="flex-1 space-y-8">
            <div className="border transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent text-primary-foreground hover:bg-primary/80 bg-primary/10 rounded-full shadow-none w-fit justify-start p-[6px] text-sm font-light items-start flex">
              <span className="ml-3 mr-1 text-primary max-sm:text-[11px] hidden">Testimonials</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl font-bold z-50">
                <span className="text-primary">Unlock</span>
                <span> Your Creative Flow with AI Forge.</span>
              </h1>
              <p className="opacity-60 text-lg leading-relaxed max-w-lg">
                Revolutionize your content creation process. From blog posts and social media captions to code snippets and marketing emails, generate high-quality, unique content instantly.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-8">
              {stats.map((stat, index) => (
                <div key={index} className="space-y-2">
                  <div className="text-3xl font-bold">{stat.value}</div>
                  <div className="text-sm font-semibold opacity-70">{stat.title}</div>
                  <div className="text-xs opacity-50 leading-relaxed">{stat.description}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 flex justify-center items-center">
            <Image
              src="/chart.PNG"
              alt=""
              width={450}
              height={450}
              className="object-fill aspect-auto w-[450px]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
