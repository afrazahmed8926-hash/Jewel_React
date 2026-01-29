import hero from "../assets/images/hero.jpg";
import necklace from "../assets/images/necklace.jpg";
import bangles from "../assets/images/bangles.jpg";
import rings from "../assets/images/rings.jpg";

function Home() {
  return (
    <>
      
      <section
        className="hero"
        id="home"
        style={{
          background: `url(${hero}) center/cover no-repeat`
        }}
      >
        <div className="hero-content">
          <h1>Luxury Jewellery Collection</h1>
          <p>Timeless elegance crafted for every moment</p>
          <button className="btn-gold">Explore Collection</button>
        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="best-sellers" id="collections">
        <h2>Our Collections</h2>

        <div className="cards">
          <div className="jewel-card">
            <img src={necklace} alt="Necklace" />
            <h3>Necklace</h3>
            <p>₹1,25,000</p>
          </div>

          <div className="jewel-card">
            <img src={bangles} alt="Bangles" />
            <h3>Bangles</h3>
            <p>₹95,000</p>
          </div>

          <div className="jewel-card">
            <img src={rings} alt="Rings" />
            <h3>Rings</h3>
            <p>₹45,000</p>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="price-section" id="pricing">
        <h2>Pricing Plans</h2>

        <div className="price-cards">
          <div className="price-card gold">
            <h3>Gold</h3>
            <span>₹75,000</span>
          </div>

          <div className="price-card diamond">
            <h3>Diamond</h3>
            <span>₹2,50,000</span>
          </div>

          <div className="price-card rose">
            <h3>Rose Gold</h3>
            <span>₹1,10,000</span>
          </div>
        </div>
      </section>

      {/* DISCOUNT */}
      <section className="discount">
        <h2>Festival Offer</h2>
        <p>A Mega New Year and Pongal Sale  , Flat 20% off on diamond jewellery </p>
      </section>

      {/* ABOUT */}
      <section className="about" id="about">
        <h2>About Us</h2>
        <p>
          Elegance Jewels blends traditional craftsmanship with modern design,
          offering premium jewellery for timeless beauty. Thriving in this Since 1998

          
          
          For Queries : elegancejewels@gmail.com        </p>
      </section>
    </>
  );
}

export default Home;
