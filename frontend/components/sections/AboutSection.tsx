import Image from "next/image";

export default function AboutSection() {
  return (
    <section id="about" className="bg-card py-24 px-8 lg:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content */}
        <div className="lg:col-span-7">
          <p className="font-script text-2xl text-terracotta mb-2">Our Story</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-espresso mb-6">
            A Cozy Artisanal Hearth
          </h2>
          <p className="text-espresso/70 leading-relaxed max-w-[55ch] mb-4">
            Zorbox Cafe & Restobar was born out of a passion for great food, exceptional coffee, and the desire to create a welcoming space for the community. We pride ourselves on being the largest aesthetic cafe and restobar in Cateel, Davao Oriental.
          </p>
          <p className="text-espresso/70 leading-relaxed max-w-[55ch]">
            From our rustic brick walls and wooden tables to our carefully curated menu of artisanal dishes and specialty drinks, every detail is designed to make you feel right at home. Whether you're here for a morning brew or an evening celebration, you'll find the perfect atmosphere.
          </p>
          <div className="w-16 h-1 bg-terracotta rounded-full mt-8"></div>
        </div>

        {/* Right Content */}
        <div className="lg:col-span-5 relative mt-12 lg:mt-0">
          <div className="relative w-full aspect-3/4 max-w-sm mx-auto rounded-xl overflow-hidden shadow-2xl">
            <Image 
              src="/images/637927453_1206830721658168_8968815284785144753_n.jpg" 
              alt="Cozy Zorbox Interior" 
              fill 
              className="object-cover" 
            />
          </div>
          <div className="absolute -bottom-12 -right-4 lg:-right-12 w-2/3 max-w-62.5 aspect-square rounded-xl overflow-hidden shadow-2xl border-4 border-card">
            <Image 
              src="/images/647427750_1218156257192281_8084055199145910880_n.jpg" 
              alt="Zorbox Details" 
              fill 
              className="object-cover" 
            />
          </div>
        </div>
      </div>
    </section>
  );
}
