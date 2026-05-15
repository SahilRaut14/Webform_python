import { useEffect, useState } from "react";
import axios from "axios";

function DataPage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/api/forms/");

      setData(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8">Submitted Data</h1>

      <div className="grid gap-4">
        {data.map((item) => (
          <div key={item.id} className="bg-white p-5 rounded shadow">
            <h2 className="font-bold text-xl">{item.name}</h2>

            <p>Email: {item.email}</p>

            <p>Phone: {item.phone_number}</p>

            <p>Message: {item.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DataPage;
