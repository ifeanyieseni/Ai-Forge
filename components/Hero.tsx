import Link from 'next/link'
import Image from 'next/image'

// Note: Avatar images from randomuser.me are replaced with gradient placeholders
// If you have the actual avatar images, place them in /public and update the paths

export default function Hero() {
  return (
    <section className="relative rounded-b-2xl w-full overflow-hidden py-20 pt-40">
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <div className="flex justify-center mb-6 sm:mb-8">
            <div className="inline-flex items-center border text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-foreground py-2 px-4 rounded-full">
              <div className="mr-2">
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 24 24"
                  height="15"
                  width="15"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path fill="none" d="M0 0h24v24H0z"></path>
                  <path d="M14.69 2.21 4.33 11.49c-.64.58-.28 1.65.58 1.73L13 14l-4.85 6.76c-.22.31-.19.74.08 1.01.3.3.77.31 1.08.02l10.36-9.28c.64-.58.28-1.65-.58-1.73L11 10l4.85-6.76c.22-.31.19-.74-.08-1.01a.77.77 0 0 0-1.08-.02z"></path>
                </svg>
              </div>
              <span className="text-xs sm:text-sm">Generate content for every platform</span>
            </div>
          </div>

          <h1 className="text-[70px] pb-14 max-lg:text-[50px] max-md:text-[40px] max-[430px]:text-[28px] leading-tight font-bold pt-8">
            <span className="block">
              <span className="text-primary">Unleash</span> Your Content
            </span>
            <span className="block">Superpowers With AI</span>
          </h1>

          <p className="opacity-70 text-base sm:text-lg md:text-xl max-w-3xl mx-auto mb-8 sm:mb-10 leading-relaxed px-4">
            Create high-quality, engaging content in seconds, not hours. From blogs to social media posts, our AI is your ultimate writing partner.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 sm:mb-12">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-11 rounded-full sm:h-12 w-full sm:w-auto min-w-[160px] text-sm sm:text-base bg-gradient-to-r from-[#b861ff] to-[#5238ad] py-7 px-6"
            >
              Start Generating Now
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input shadow-sm hover:bg-accent hover:text-accent-foreground px-4 py-2 h-11 rounded-full sm:h-12 w-full sm:w-auto min-w-[160px] text-sm sm:text-base border-none bg-transparent"
            >
              Explore all features
            </Link>
          </div>

          <div className="flex justify-center">
            <div className="inline-flex items-center border px-2.5 transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-foreground rounded-full sm:px-5 py-1 font-medium text-xs sm:text-sm text-opacity-60 sm:max-w-none">
              <span className="inline-flex items-center -space-x-2 sm:-space-x-3">
                <span className="relative flex shrink-0 overflow-hidden rounded-full size-6 sm:size-7 border-2 bg-gradient-to-br from-purple-400 to-purple-600"></span>
                <span className="relative flex shrink-0 overflow-hidden rounded-full size-6 sm:size-7 border-2 bg-gradient-to-br from-pink-400 to-pink-600"></span>
                <span className="relative flex shrink-0 overflow-hidden rounded-full size-6 sm:size-7 border-2 bg-gradient-to-br from-blue-400 to-blue-600"></span>
                <span className="relative flex shrink-0 overflow-hidden rounded-full size-6 sm:size-7 border-2 bg-gradient-to-br from-green-400 to-green-600"></span>
                <span className="relative flex shrink-0 overflow-hidden rounded-full size-6 sm:size-7 border-2 bg-gradient-to-br from-orange-400 to-orange-600"></span>
              </span>
              <span className="ml-2 sm:ml-3">Loved by 1000+ customers</span>
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Image Section */}
      <div className="bg-primary mx-auto relative flex flex-col items-center justify-end pb-8 sm:pb-12 lg:pb-16 mt-32 sm:mt-48 lg:mt-64 w-[1500px] max-2xl:w-[89%] rounded-[50px] max-2xl:rounded-[30px] max-sm:rounded-2xl bg-gradient-to-b from-[#5f0e7d] to-[#210a36]">
        <div className="bg-gray-100 rounded-2xl sm:rounded-3xl shadow-2xl absolute top-[-25px] max-sm:top-[0px] left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[75%] h-[220px] sm:h-[300px] md:h-[400px] lg:h-[500px] xl:h-[600px]">
          <div className="w-full h-full rounded-2xl sm:rounded-3xl backdrop-blur-lg flex items-center justify-center">
            <Image
              src="/dashboard.PNG"
              alt=""
              width={1200}
              height={800}
              className="object-fill h-[98%] w-[99%] bg-transparent rounded-[20px] max-md:rounded-2xl"
            />
          </div>
        </div>
        <div className="w-[90%] pb-10 mx-auto flex justify-center sm:px-6 lg:px-8 mb-6 sm:mb-8 lg:mb-10 mt-[180px] sm:mt-60 lg:mt-80 xl:mt-96">
          <div className="inline-flex items-center border transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 bg-white/20 backdrop-blur-sm text-[10px] lg:text-[14px] border-none text-white border-white/30 rounded-full px-4 sm:px-6 py-2 font-normal text-center">
            Discover what makes our platform the perfect choice for your business needs
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 w-[90%] sm:w-[85%] lg:w-[80%] px-4 sm:px-0 pb-7"></div>
      </div>
    </section>
  )
}
