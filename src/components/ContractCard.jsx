import axios from "axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

function ContractCard({ contract, refresh }) {

    const token = localStorage.getItem("token");

    const updateStatus = async (type) => {

        try {

            await axios.put(

                `http://localhost:5000/api/contracts/${contract._id}/${type}`,

                {},

                {
                    headers: {
                        authorization: token,
                    },
                }

            );

            toast.success(`Contract ${type}`);

            refresh();

        } catch {

            toast.error("Action Failed");

        }

    };

    return (

        <div className="bg-white rounded-xl shadow p-5 mb-5">

            <h2 className="text-2xl font-bold">

                {contract.jobTitle}

            </h2>

            <p>

                Budget :
                <strong> ₹ {contract.budget}</strong>

            </p>

            <p>

                Client :
                {contract.client?.name}

            </p>

            <p>

                Freelancer :
                {contract.freelancer?.name}

            </p>

            <p>

                Status :

                <span className="font-bold ml-2">

                    {contract.status}

                </span>

            </p>

            <div className="flex gap-3 mt-5">

                <button
                    onClick={() => updateStatus("accept")}
                    className="bg-green-600 text-white px-4 py-2 rounded"
                >

                    Accept

                </button>

                <button
                    onClick={() => updateStatus("reject")}
                    className="bg-red-600 text-white px-4 py-2 rounded"
                >

                    Reject

                </button>

                <button
                    onClick={() => updateStatus("complete")}
                    className="bg-blue-700 text-white px-4 py-2 rounded"
                >

                    Complete

                </button>
                <Link
                    to={`/contracts/${contract._id}/milestones`}
                    className="bg-purple-600 text-white px-4 py-2 rounded inline-block mt-4"
                >
                    View Milestones
                </Link>

            </div>

        </div>

    );

}

export default ContractCard;