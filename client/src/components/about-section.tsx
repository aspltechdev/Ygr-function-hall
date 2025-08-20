export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4" data-testid="about-title">
              About <span className="text-gold-500">YGR Function Hall</span>
            </h2>
            <div className="w-24 h-1 bg-gold-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="about-subtitle">
              Creating unforgettable experiences for life's most precious moments
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-playfair font-semibold mb-6" data-testid="about-story-title">
                Our Story
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed" data-testid="about-story-p1">
                YGR Function Hall stands as a testament to elegance and celebration in the heart of Coimbatore. 
                Since our inception, we have been dedicated to providing a sophisticated venue where families 
                and businesses can host their most important events with style and grace.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed" data-testid="about-story-p2">
                Our mission is simple: to create memorable experiences that exceed expectations. From intimate 
                gatherings to grand celebrations, every event at YGR is crafted with attention to detail and 
                a commitment to excellence that sets us apart.
              </p>
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gold-500" data-testid="stat-years">10+</div>
                  <div className="text-sm text-gray-600">Years of Service</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gold-500" data-testid="stat-events">1000+</div>
                  <div className="text-sm text-gray-600">Events Hosted</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gold-500" data-testid="stat-satisfaction">95%</div>
                  <div className="text-sm text-gray-600">Happy Clients</div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1464207687429-7505649dae38?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300" 
                alt="Function hall interior" 
                className="rounded-lg shadow-lg"
                data-testid="about-image-1"
              />
              <img 
                src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300" 
                alt="Wedding setup" 
                className="rounded-lg shadow-lg mt-8"
                data-testid="about-image-2"
              />
              <img 
                src="https://images.unsplash.com/photo-1505236858219-8359eb29e329?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300" 
                alt="Corporate event setup" 
                className="rounded-lg shadow-lg"
                data-testid="about-image-3"
              />
              <img 
                src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300" 
                alt="Dining arrangements" 
                className="rounded-lg shadow-lg mt-8"
                data-testid="about-image-4"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
