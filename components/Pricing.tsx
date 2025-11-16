import Link from 'next/link'

export default function Pricing() {
  const plans = [
    {
      name: 'Personal',
      description: 'For individuals who love AI and want to start',
      price: 35,
      originalPrice: 45,
      icon: (
        <svg
          stroke="currentColor"
          fill="currentColor"
          strokeWidth="0"
          viewBox="0 0 448 512"
          className="text-gray-800 dark:text-white"
          height="23"
          width="23"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M224 256c70.7 0 128-57.3 128-128S294.7 0 224 0 96 57.3 96 128s57.3 128 128 128zm89.6 32h-16.7c-22.2 10.2-46.9 16-72.9 16s-50.6-5.8-72.9-16h-16.7C60.2 288 0 348.2 0 422.4V464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48v-41.6c0-74.2-60.2-134.4-134.4-134.4z"></path>
        </svg>
      ),
      features: [
        'Up to 50 generations/month',
        'Access to 5 AI models',
        'Standard email support',
        'Community forum access',
      ],
      buttonText: 'Start for free',
      buttonClassName: 'border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground',
      isPopular: false,
    },
    {
      name: 'Standard',
      description: 'For growing businesses and professional use',
      price: 57,
      originalPrice: 70,
      icon: (
        <svg
          stroke="currentColor"
          fill="currentColor"
          strokeWidth="0"
          viewBox="0 0 576 512"
          className="text-primary"
          height="23"
          width="23"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M259.3 17.8L194 150.2 47.9 171.5c-26.2 3.8-36.7 36.1-17.7 54.6l105.7 103-25 145.5c-4.5 26.3 23.2 46 46.4 33.7L288 439.6l130.7 68.7c23.2 12.2 50.9-7.4 46.4-33.7l-25-145.5 105.7-103c19-18.5 8.5-50.8-17.7-54.6L382 150.2 316.7 17.8c-11.7-23.6-45.6-23.9-57.4 0z"></path>
        </svg>
      ),
      features: [
        'Up to 500 generations/month',
        'Access to 10 AI models',
        'Priority email support',
        'Community forum access',
      ],
      buttonText: 'Get Standard',
      buttonClassName: 'bg-primary text-primary-foreground shadow hover:bg-primary/90',
      isPopular: true,
    },
  ]

  const CheckIcon = () => (
    <svg
      stroke="currentColor"
      fill="currentColor"
      strokeWidth="0"
      viewBox="0 0 24 24"
      className="w-5 h-5"
      height="1em"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g id="Circle_Check">
        <g>
          <path d="M15.81,10.4a.5.5,0,0,0-.71-.71l-3.56,3.56L9.81,11.52a.5.5,0,0,0-.71.71l2.08,2.08a.513.513,0,0,0,.71,0Z"></path>
          <path d="M12,21.934A9.934,9.934,0,1,1,21.933,12,9.945,9.945,0,0,1,12,21.934ZM12,3.067A8.934,8.934,0,1,0,20.933,12,8.944,8.944,0,0,0,12,3.067Z"></path>
        </g>
      </g>
    </svg>
  )

  return (
    <section id="pricing" className="mx-auto px-20 max-sm:px-5 p-6 pt-10">
      <div className="gap-4 mb-14 flex justify-center">
        <div className="bg-primary/10 rounded-full w-fit justify-start p-[6px] items-start flex hidden">
          <div className="inline-flex items-center border px-2.5 py-0.5 text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary text-primary-foreground hover:bg-primary/80 font-normal max-sm:hidden h-6 rounded-full shadow-none"></div>
          <span className="ml-3 mr-1 text-primary max-sm:text-[11px]"></span>
        </div>
      </div>

      <header>
        <div className="mx-auto w-[80%] max-sm:w-full text-center mb-7">
          <h1 className="text-[49px] font-bold lg:w-[899px] max-sm:text-3xl mx-auto">
            <span className="block">Unlock your creative potential</span>
            <span className="block text-primary"> with flexible plans</span>
          </h1>
          <p className="text-lg opacity-60 mb-8 max-lg:mx-6 pt-5">
            Find the perfect plan for your needs, from a free trial to unlimited access for professionals and teams.
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto pt-10 gap-6 items-start 2xl:w-[80%] 2xl:mx-auto">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`border bg-card text-card-foreground shadow relative rounded-2xl p-10 py-12 ${
              plan.isPopular
                ? 'border-primary bg-gradient-to-t from-primary/15 to-transparent'
                : ''
            }`}
          >
            {plan.isPopular && (
              <div className="absolute top-0 right-7">
                <div className="bg-primary text-white px-4 py-1 rounded-b-lg text-[12px] flex items-center gap-1">
                  Most Popular
                </div>
              </div>
            )}

            <div className="pb-4">
              <div
                className={`size-10 rounded-md flex items-center justify-center ${
                  plan.isPopular ? 'bg-primary/20' : 'bg-foreground/10'
                }`}
              >
                {plan.icon}
              </div>
            </div>

            <div className="text-start mb-6">
              <h3 className="text-2xl font-medium mb-2">{plan.name}</h3>
              <p className="text-sm mb-4 opacity-50">{plan.description}</p>
              <div className="flex items-baseline pt-3 pb-2 gap-2">
                <span className="text-5xl font-semibold">${plan.price}</span>
                <span className="text-5xl line-through font-thin opacity-35">${plan.originalPrice}</span>
              </div>
            </div>

            <Link
              href="/"
              className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 px-4 py-2 h-11 sm:h-12 w-full sm:w-auto min-w-[160px] text-sm sm:text-base ${plan.buttonClassName}`}
            >
              {plan.buttonText}
            </Link>

            <div className="shrink-0 bg-border h-[1px] w-full mt-5"></div>

            <div className="space-y-5 pt-9">
              {plan.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3 text-sm opacity-70">
                  <div className="flex items-center justify-center">
                    <CheckIcon />
                  </div>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
