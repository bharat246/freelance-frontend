function MilestoneCard({ milestone }) {
  return (
    <div className="border rounded-lg p-4 mb-3 bg-gray-50">

      <h3 className="text-lg font-semibold">
        {milestone.title}
      </h3>

      <p>
        Amount : ₹ {milestone.amount}
      </p>

      <p>
        Status :
        <span
          className={
            milestone.status === "Completed"
              ? "text-green-600 font-bold ml-2"
              : "text-orange-600 font-bold ml-2"
          }
        >
          {milestone.status}
        </span>
      </p>

    </div>
  );
}

export default MilestoneCard;