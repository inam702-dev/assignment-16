import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const CardDetails = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);

      try {
        const response = await axios.get(
          `https://jsonplaceholder.typicode.com/posts/${id}`,
        );

        setData(response.data);
      } catch (error) {
        console.log(error);
        setData(null);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [id]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!data) {
    return <p className="text-white">Post not found!</p>;
  }

  return (
    <div className="p-10 text-white h-130 sm:h-150 md:h-230 lg:h-150 flex items-center justify-center">
      <div className="border p-2 w-70 sm:w-70 md:w-88">
        <p className="text-xl md:text-2xl">User ID: {data.userId}</p>

        <p className="text-xl md:text-2xl">Post ID: {data.id}</p>

        <h2 className="text-2xl md:text-3xl font-semibold mt-4">
          {" "}
          Title: {data.title}
        </h2>

        <p className="md:text-lg mt-4">Description: {data.body}</p>
      </div>
    </div>
  );
};

export default CardDetails;
