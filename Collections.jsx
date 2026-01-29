function Collections() {
  return (
    <div className="container page-offset">
      <h2 className="text-center mb-5">Our Collections</h2>

      <div className="row g-4">
        <div className="col-md-4">
          <img src="/images/bangles.jpg" className="img-fluid rounded" />
          <h5 className="text-center mt-2">Gold Collection</h5>
        </div>

        <div className="col-md-4">
          <img src="/images/diamond.jpg" className="img-fluid rounded" />
          <h5 className="text-center mt-2">Diamond Collection</h5>
        </div>

        <div className="col-md-4">
          <img src="/images/rose-gold.jpg" className="img-fluid rounded" />
          <h5 className="text-center mt-2">Rose Gold Collection</h5>
        </div>
      </div>
    </div>
  );
}

export default Collections;
