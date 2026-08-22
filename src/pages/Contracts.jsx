import { useEffect, useState } from "react";
import axios from "axios";
import ContractCard from "../components/ContractCard";
import toast from "react-hot-toast";

function Contracts() {

  const [contracts, setContracts] = useState([]);

  const loadContracts = async () => {

    try {

      const res = await axios.get(

        "http://localhost:5000/api/contracts",

        {
          headers: {
            authorization: localStorage.getItem("token"),
          },
        }

      );

      setContracts(res.data);

    } catch {

      toast.error("Unable to Load Contracts");

    }

  };

  useEffect(() => {

    loadContracts();

  }, []);

  return (

    <div className="p-8">

      <h1 className="text-3xl font-bold mb-6">

        Contracts

      </h1>

      {

        contracts.length === 0

          ? <h2>No Contracts Found</h2>

          : contracts.map((item) => (

            <ContractCard

              key={item._id}

              contract={item}

              refresh={loadContracts}

            />

          ))

      }

    </div>

  );

}

export default Contracts;