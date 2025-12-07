import Card from "./Card";

function Tours({ tours, removeTour }) {
  return (
    <div>
      <div>
        <h2>Plan with Mansoor</h2>
      </div>

      <div className="tours-container">
        {tours.map((tour) => (
          <Card key={tour.id} {...tour} removeTour={removeTour} />
        ))}
      </div>
    </div>
  );
}

export default Tours;
