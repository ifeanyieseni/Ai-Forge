export default function HowItWorks() {
  const steps = [
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-list-checks"
          aria-label="Choose Your Template Icon"
        >
          <path d="m3 17 2 2 4-4"></path>
          <path d="m3 7 2 2 4-4"></path>
          <path d="M13 6h8"></path>
          <path d="M13 12h8"></path>
          <path d="M13 18h8"></path>
        </svg>
      ),
      title: 'Choose Your Template',
      description: 'Browse a diverse library of AI-powered templates for blogs, social media, marketing, and more to get started instantly.',
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="45"
          height="45"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-cloud"
          aria-label="Provide Your Input Icon"
        >
          <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path>
        </svg>
      ),
      title: 'Provide Your Input',
      description: 'Briefly describe your topic or needs, and let our advanced AI understand your goals and tone of voice.',
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="45"
          height="45"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-chart-bar"
          aria-label="Generate & Track Progress Icon"
        >
          <path d="M3 3v16a2 2 0 0 0 2 2h16"></path>
          <path d="M7 16h8"></path>
          <path d="M7 11h12"></path>
          <path d="M7 6h3"></path>
        </svg>
      ),
      title: 'Generate & Track Progress',
      description: 'Instantly receive high-quality, unique content, and monitor your words generated and time saved from your dashboard.',
    },
  ]

  return (
    <section id="howitworks" className="py-12 z-50 max-xl:px-10 max-lg:px-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div>
          <div>
            <div className="items-center border transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent hover:bg-secondary/80 p-1 font-medium rounded-3xl px-4 text-[13px] bg-primary/10 text-primary hidden">
              What we do
            </div>
            <div className="grid grid-cols-[1fr_1fr] items-start max-lg:grid-cols-1">
              <h2 className="text-3xl font-extrabold z-50 pt-5 bg-transparent max-lg:mt-5 sm:text-4xl">
                Create, Generate, and Succeed in Three Simple Steps
              </h2>
              <p className="mt-3 text-lg pl-24 max-lg:pl-0 opacity-50 max-lg:pt-5 max-sm:text-[16px]">
                Discover how our powerful AI platform can help you achieve your content goals and streamline your workflow.
              </p>
            </div>
          </div>
        </div>

        <ul className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-sm:gap-5 gap-5">
          {steps.map((step, index) => (
            <li key={index}>
              <div className="border bg-card text-card-foreground w-full z-50 backdrop-blur-lg flex flex-col max-sm:h-fit rounded-xl h-fhit shadow-none p-3 h-[350px] border-t-primary border-t-[4px] bg-gradient-to-tl from-primary/5 dark:from-primary/20 to-white dark:to-transparent">
                <div className="flex flex-col space-y-1.5 p-6">
                  <div className="flex h-20 w-20 items-center justify-center rounded-xl mb-4 bg-primary/10">
                    <div className="flex items-center text-primary">{step.icon}</div>
                  </div>
                  <div className="font-semibold leading-none tracking-tight">
                    <h3 className="text-2xl font-medium pt-6">{step.title}</h3>
                  </div>
                </div>
                <div>
                  <div className="p-6 pt-0">
                    <p className="opacity-50">{step.description}</p>
                  </div>
                  <div className="flex items-center p-6 pt-0">
                    <a
                      className="items-center justify-center gap-2 whitespace-nowrap text-sm font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 underline-offset-4 h-9 hover:bg-primary p-5 px-0 hover:px-5 hover:no-underline text-primary rounded-full py-6 hover:text-white no-underline transition-all hidden no-underline"
                      href="#"
                    >
                      Explore More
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
                        className="lucide lucide-arrow-right ml-2 h-4 w-4"
                      >
                        <path d="M5 12h14"></path>
                        <path d="m12 5 7 7-7 7"></path>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
