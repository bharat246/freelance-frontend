import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import MilestoneCard from "../components/MilestoneCard";
import toast from "react-hot-toast";

function Milestones() {

  const { id } = useParams();

  const [contract, setContract] = useState(null);

  useEffect(() => {

    loadContract();

  }, []);

  const loadContract = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/contracts",
        {
          headers: {
            authorization: localStorage.getItem("token"),
          },
        }
      );

      const data = res.data.find((item) => item._id === id);

      setContract(data);

    } catch {

      toast.error("Unable to Load");

    }

  };

  if (!contract) {

    return <h2 className="p-8">Loading...</h2>;

  }

  return (

    <div className="p-8">

      <h1 className="text-3xl font-bold mb-6">

        Milestones

      </h1>

      {contract.milestones.length === 0 ? (

        <p>No Milestones Added</p>

      ) : (

        contract.milestones.map((item, index) => (

          <MilestoneCard
            key={index}
            milestone={item}
          />

        ))

      )}

    </div>

  );

}

export default Milestones;