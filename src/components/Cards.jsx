// TODO: Update this component to use dynamic data, like we did in List.jsx
function Cards() {
  return (
    <>
      <div id="cards" class="row g-3">
        // Example of a single card structure // TODO: Replace the static
        content (Card Title, Card Description, image-url) with dynamic data
        <div class="col-12 col-sm-6 col-lg-4">
          <div class="card h-100 shadow-sm">
            <img src={"image-url"} class="card-img-top" alt="Card Image" />
            <div class="card-body">
              <h5 class="card-title">{"Card Title"}</h5>
              <p class="card-text">{"Card Description"}</p>
              <button class="btn btn-primary">Like</button>
            </div>
          </div>
        </div>
      </div>
      <hr class="my-5" />
    </>
  );
}

export default Cards;
