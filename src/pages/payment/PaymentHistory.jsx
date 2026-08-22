import { useEffect, useState } from "react";
import axios from "axios";
import PaymentCard from "../../components/PaymentCard";

function PaymentHistory() {

  const [payments, setPayments] = useState([]);

  useEffect(() => {

    loadPayments();

  }, []);

  const loadPayments = async () => {

    const res = await axios.get(

      "http://localhost:5000/api/payments/history",

      {

        headers: {

          authorization: localStorage.getItem("token"),

        },

      }

    );

    setPayments(res.data);

  };

  return (

    <div className="p-8">

      <h1 className="text-3xl font-bold mb-6">

        Payment History

      </h1>

      {

        payments.map((item)=>

          <PaymentCard

            key={item._id}

            payment={item}

          />

        )

      }

    </div>

  );

}

export default PaymentHistory;