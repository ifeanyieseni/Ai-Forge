export default function BackgroundEffects() {
  return (
    <>
      <div className="absolute top-[-320px] max-sm:top-[-400px] blur-[200px] h-60 bg-primary w-80 left-1/2 -translate-x-1/2"></div>
      <div className="absolute opacity-50 dark:opacity-100 top-[-320px] max-sm:top-[-400px] blur-[200px] h-60 bg-primary w-[900px] left-1/2 -translate-x-1/2"></div>
      <div className="absolute top-[1000px] blur-[100px] h-60 bg-primary w-96 max-sm:w-[200px] left-1/2 -translate-x-1/2"></div>
      <div className="absolute opacity-30 dark:opacity-40 top-[2100px] blur-[130px] h-[260px] bg-primary w-[1000px] max-sm:w-[200px] left-1/2"></div>
      <div className="absolute opacity-30 dark:opacity-40 top-[3100px] blur-[130px] h-[260px] bg-primary w-[900px] max-sm:w-[200px] left-[-440px]"></div>
      <div className="absolute opacity-30 dark:opacity-40 left-1/2 -translate-x-1/2 top-[4300px] blur-[130px] h-[260px] bg-primary w-[900px] max-sm:w-[200px]"></div>
      <div className="absolute opacity-30 dark:opacity-40 left-1/2 -translate-x-1/2 bottom-[900px] blur-[130px] h-[260px] bg-primary w-[1100px] max-sm:w-[200px]"></div>
    </>
  )
}
