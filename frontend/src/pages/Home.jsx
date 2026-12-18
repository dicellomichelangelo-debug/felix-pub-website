import { Carousel, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { gallery } from "../data/gallery";

function Home() {
  return (
    <div className="home-hero">
      <div className="home-hero-media">
        <Carousel fade className="home-carousel">
          {gallery.map((img, index) => (
            <Carousel.Item key={img.src} interval={4500}>
              <img
                src={img.src}
                alt={img.alt}
                className="home-carousel-img"
                loading={index === 0 ? "eager" : "lazy"}
              />
              <Carousel.Caption className="home-carousel-caption">
                <p>{img.caption}</p>
              </Carousel.Caption>
            </Carousel.Item>
          ))}
        </Carousel>
      </div>

      <div className="home-hero-text text-center text-lg-start">
        <h1 className="page-title mb-4">Pub Paninoteca Felix</h1>
        <p className="home-intro">
          Panini farciti, fritti croccanti, taglieri e una buona selezione di
          birre, in un'atmosfera calda da pub classico. Vieni a trovarci.
        </p>

        <div className="home-buttons">
          <Button as={Link} to="/menu" className="btn-gold">
            Scopri il menu
          </Button>
          <Button as={Link} to="/birre" className="btn-gold-outline">
            Birre e bibite
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Home;
