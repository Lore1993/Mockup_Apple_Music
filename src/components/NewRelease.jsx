import { Row, Col, Card, Spinner } from "react-bootstrap";
import { FaAngleRight, FaHeart } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../redux/reducers/favoriteSlice";
import { useState, useEffect } from "react";

function NuoveUsciteSection() {
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const favorites = useSelector(state => state.favorites.items);

  useEffect(() => {
    const fetchTracks = async () => {
      try {
        const urls = [
          { url: "https://striveschool-api.herokuapp.com/api/deezer/search?q=foofighters", limit: 4 },
          { url: "https://striveschool-api.herokuapp.com/api/deezer/search?q=theclutch", limit: 4 },
          { url: "https://striveschool-api.herokuapp.com/api/deezer/search?q=pupo", limit: 2 }
        ];

        let allTracks = [];

        for (let u of urls) {
          const res = await fetch(u.url);
          const data = await res.json();
          const selected = data.data.slice(0, u.limit);
          // aggiungiamo id unico per Redux
          const mapped = selected.map(track => ({
            id: track.id,
            title: track.title,
            artist: track.artist.name,
            image: track.album.cover_medium
          }));
          allTracks = allTracks.concat(mapped);
        }

        setTracks(allTracks);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };

    fetchTracks();
  }, []);

  if (loading) {
    return <Spinner animation="border" variant="light" />;
  }

  return (
    <section className="mb-4">
      <h3 className="text-white mb-3">
        NuoveUscite <FaAngleRight />
      </h3>
      <Row className="g-3">
        {tracks.map(track => {
          const isFavorite = favorites.some(f => f.id === track.id);

          return (
            <Col
              key={track.id}
              xs={4}
              md={3}
              className="d-flex align-items-stretch"
            >
              <Card className="bg-dark text-white w-100 d-flex flex-column">
                <Card.Img variant="top" src={track.image} />
                <Card.Body className="mt-auto d-flex justify-content-between align-items-start">
                  <div>
                    <Card.Title className="text-white-50 small mb-1">{track.title}</Card.Title>
                    <Card.Text className="text-white-50 small mb-0">{track.artist}</Card.Text>
                  </div>
                  <FaHeart
                    color={isFavorite ? "white" : "black"}
                    style={{ cursor: "pointer" }}
                    onClick={() => dispatch(toggleFavorite(track))}
                  />
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>
    </section>
  );
}

export default NuoveUsciteSection;
