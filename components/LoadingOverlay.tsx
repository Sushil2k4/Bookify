import Image from "next/image"

const LoadingOverlay = () => {
  return (
    <div className="loading-wrapper" role="status" aria-live="polite" aria-label="Submitting book">
      <div className="loading-shadow-wrapper bg-[#fff6e5] border border-[var(--border-subtle)] shadow-soft-md">
        <div className="loading-shadow">
          <Image
            src="/assets/loader.png"
            alt="Loading"
            width={56}
            height={56}
            className="loading-animation"
            priority
          />
          <h3 className="loading-title font-serif">Brewing your book assistant...</h3>
        </div>
      </div>
    </div>
  )
}

export default LoadingOverlay
