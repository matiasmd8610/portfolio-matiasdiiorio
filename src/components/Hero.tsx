// import React from 'react'

const Hero = () => {
  return (
    <section className="hero h-screen">
      <div className="container h-screen relative flex flex-col justify-center">
        <h1 className="text-4xl font-bold">Bienvenido a mi portfolio</h1>
        <p className="text-lg mt-4">Soy un desarrollador full-stack apasionado por crear soluciones innovadoras.</p>
        <img src="/images/matias_diiorio_photo.png" alt="" width="600" className="h-[80vh] w-auto absolute bottom-0 -right-1" />
      </div>
    </section>
  )
}

export default Hero