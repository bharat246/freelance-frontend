function PaymentCard({ payment }) {

  return (

    <div className="bg-white shadow rounded-xl p-5 mb-5">

      <h2 className="text-xl font-bold">

        {payment.contract?.jobTitle}

      </h2>

      <p>

        Client :
        {payment.client?.name}

      </p>

      <p>

        Freelancer :
        {payment.freelancer?.name}

      </p>

      <p>

        Amount :
        ₹ {payment.amount}

      </p>

      <p>

        Status :
        <span className="font-bold text-green-600">

          {payment.status}

        </span>

      </p>

    </div>

  );

}

export default PaymentCard;