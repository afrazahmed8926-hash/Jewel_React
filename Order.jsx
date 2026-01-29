function Order() {
  return (
    <div className="container page-offset">
      <h2 className="text-center mb-4">Place Your Order</h2>

      <form className="order-form">
        <input placeholder="Full Name" />
        <input placeholder="Email" />
        <input placeholder="Phone" />
        <textarea placeholder="Delivery Address"></textarea>
        <button className="btn btn-gold">Place Order</button>
      </form>
    </div>
  );
}

export default Order;
