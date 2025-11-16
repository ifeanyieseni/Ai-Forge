import Image from 'next/image'

export default function Features() {
  const features = [
    {
      id: 1,
      title: 'Powerful AI Templates',
      description: 'Access a vast library of templates for blog posts, social media, emails, and more, all powered by advanced AI.',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-file-text size-11 text-primary"
        >
          <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path>
          <path d="M14 2v4a2 2 0 0 0 2 2h4"></path>
          <path d="M10 9H8"></path>
          <path d="M16 13H8"></path>
          <path d="M16 17H8"></path>
        </svg>
      ),
    },
    {
      id: 2,
      title: 'Content & Code Generation',
      description: 'Seamlessly switch between generating high-quality text and functional code snippets, all within one platform.',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-code size-11 text-primary"
        >
          <polyline points="16 18 22 12 16 6"></polyline>
          <polyline points="8 6 2 12 8 18"></polyline>
        </svg>
      ),
    },
    {
      id: 3,
      title: 'Track Your Progress',
      description: 'Monitor your total words generated, time saved, and content history from a simple and intuitive dashboard.',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-chart-no-axes-column-increasing size-11 text-primary"
        >
          <line x1="12" x2="12" y1="20" y2="10"></line>
          <line x1="18" x2="18" y1="20" y2="4"></line>
          <line x1="6" x2="6" y1="20" y2="16"></line>
        </svg>
      ),
    },
  ]

  return (
    <section id="features" className="py-12 px-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div>
          <div className="">
            <div className="">
              <div className="items-center border transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80 p-1 font-medium rounded-3xl px-4 text-[13px] hidden">
                Our Mission
              </div>
            </div>
            <div className="grid grid-cols-[1fr_1fr] items-start max-lg:grid-cols-1 pt-5">
              <h2 className="text-3xl font-extrabold pt-5 bg-transparent max-lg:mt-5 sm:text-4xl">
                The All-in-One AI Content Platform.
              </h2>
              <p className="mt-3 text-lg opacity-50 pl-12 max-lg:pl-0 max-lg:pt-5 max-sm:text-[16px]">
                Explore our powerful suite of AI tools designed to help you achieve your content goals, boost your productivity, and grow your online presence with ease.
              </p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_1fr] gap-8 items-center mt-20">
          <div className="flex items-stretch z-50 justify-center">
            <Image
              src="/template_cards.png"
              alt=""
              width={450}
              height={450}
              className="w-full h-full object-cover rounded-lg min-h-[400px] lg:min-h-[450px] max-w-md lg:max-w-lg w-[450px] aspect-square pt-10"
            />
          </div>

          <div className="space-y-3">
            {features.map((feature) => (
              <div
                key={feature.id}
                className="rounded-xl border bg-card text-card-foreground border-l-[5px] py-3 border-l-primary shadow-none dark:shadow-xl bg-gradient-to-l from-primary/5 dark:from-primary/25 to-white dark:to-transparent"
              >
                <div className="p-3 py-5">
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0 p-3 rounded-lg">{feature.icon}</div>
                    <div className="flex-1">
                      <h3 className="text-[22px] font-semibold mb-2">{feature.title}</h3>
                      <p className="opacity-75 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
