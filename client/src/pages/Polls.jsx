import { useState } from "react";
import {
  FiBarChart2,
  FiPlus,
  FiTrash2,
  FiCheckCircle,
} from "react-icons/fi";

function Polls() {
  const [polls, setPolls] = useState(
    JSON.parse(localStorage.getItem("polls")) || []
  );

  const [formData, setFormData] = useState({
    question: "",
    optionA: "",
    optionB: "",
  });

  const addPoll = () => {
    if (
      !formData.question ||
      !formData.optionA ||
      !formData.optionB
    )
      return;

    const newPoll = {
      id: Date.now(),
      question: formData.question,
      optionA: formData.optionA,
      optionB: formData.optionB,
      votesA: 0,
      votesB: 0,
      createdAt: new Date().toLocaleDateString(),
    };

    const updated = [...polls, newPoll];

    setPolls(updated);

    localStorage.setItem(
      "polls",
      JSON.stringify(updated)
    );

    setFormData({
      question: "",
      optionA: "",
      optionB: "",
    });
  };

  const vote = (id, option) => {
    const updated = polls.map((poll) => {
      if (poll.id === id) {
        if (option === "A") {
          return {
            ...poll,
            votesA: poll.votesA + 1,
          };
        }

        return {
          ...poll,
          votesB: poll.votesB + 1,
        };
      }

      return poll;
    });

    setPolls(updated);

    localStorage.setItem(
      "polls",
      JSON.stringify(updated)
    );
  };

  const deletePoll = (id) => {
    const updated = polls.filter(
      (poll) => poll.id !== id
    );

    setPolls(updated);

    localStorage.setItem(
      "polls",
      JSON.stringify(updated)
    );
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">
          Society Polls
        </h1>

        <p className="text-gray-500">
          Create polls and collect resident votes
        </p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-5">

        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500">
            Total Polls
          </p>

          <h2 className="text-4xl font-bold text-blue-600 mt-2">
            {polls.length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500">
            Total Votes
          </p>

          <h2 className="text-4xl font-bold text-green-600 mt-2">
            {polls.reduce(
              (total, poll) =>
                total +
                poll.votesA +
                poll.votesB,
              0
            )}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500">
            Active Polls
          </p>

          <h2 className="text-4xl font-bold text-purple-600 mt-2">
            {polls.length}
          </h2>
        </div>

      </div>

      {/* Create Poll */}
      <div className="bg-white p-6 rounded-2xl shadow">

        <div className="flex items-center gap-2 mb-5">
          <FiPlus />
          <h2 className="text-xl font-bold">
            Create New Poll
          </h2>
        </div>

        <div className="grid gap-4">

          <input
            type="text"
            placeholder="Poll Question"
            value={formData.question}
            onChange={(e) =>
              setFormData({
                ...formData,
                question: e.target.value,
              })
            }
            className="border p-3 rounded-xl"
          />

          <input
            type="text"
            placeholder="Option A"
            value={formData.optionA}
            onChange={(e) =>
              setFormData({
                ...formData,
                optionA: e.target.value,
              })
            }
            className="border p-3 rounded-xl"
          />

          <input
            type="text"
            placeholder="Option B"
            value={formData.optionB}
            onChange={(e) =>
              setFormData({
                ...formData,
                optionB: e.target.value,
              })
            }
            className="border p-3 rounded-xl"
          />

          <button
            onClick={addPoll}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl"
          >
            Create Poll
          </button>

        </div>

      </div>

      {/* Poll List */}
      <div className="space-y-5">

        {polls.length > 0 ? (
          polls.map((poll) => (

            <div
              key={poll.id}
              className="bg-white p-6 rounded-2xl shadow"
            >

              <div className="flex justify-between items-start">

                <div>

                  <h2 className="text-xl font-bold">
                    {poll.question}
                  </h2>

                  <p className="text-gray-400 text-sm mt-1">
                    {poll.createdAt}
                  </p>

                </div>

                <button
                  onClick={() =>
                    deletePoll(poll.id)
                  }
                  className="bg-red-500 text-white p-2 rounded-lg"
                >
                  <FiTrash2 />
                </button>

              </div>

              <div className="grid md:grid-cols-2 gap-4 mt-6">

                <div className="border rounded-xl p-4">

                  <h3 className="font-semibold">
                    {poll.optionA}
                  </h3>

                  <p className="text-2xl font-bold text-blue-600 mt-2">
                    {poll.votesA} Votes
                  </p>

                  <button
                    onClick={() =>
                      vote(poll.id, "A")
                    }
                    className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg"
                  >
                    Vote
                  </button>

                </div>

                <div className="border rounded-xl p-4">

                  <h3 className="font-semibold">
                    {poll.optionB}
                  </h3>

                  <p className="text-2xl font-bold text-purple-600 mt-2">
                    {poll.votesB} Votes
                  </p>

                  <button
                    onClick={() =>
                      vote(poll.id, "B")
                    }
                    className="mt-3 w-full bg-purple-600 text-white py-2 rounded-lg"
                  >
                    Vote
                  </button>

                </div>

              </div>

            </div>

          ))
        ) : (

          <div className="bg-white rounded-2xl shadow py-16 text-center">

            <FiBarChart2 className="mx-auto text-6xl text-gray-300 mb-4" />

            <h2 className="text-xl font-semibold">
              No Polls Found
            </h2>

            <p className="text-gray-500">
              Create your first society poll.
            </p>

          </div>

        )}

      </div>

    </div>
  );
}

export default Polls;