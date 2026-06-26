import { useState } from "react";
import {
FiPlus,
FiTrash2,
FiUsers,
FiUser,
FiPhone,
FiBriefcase,
FiX,
} from "react-icons/fi";
import StatCard from "../components/StatCard";

function FamilyMembers() {
const [members, setMembers] = useState(
JSON.parse(localStorage.getItem("familyMembers")) || []
);

const [showModal, setShowModal] = useState(false);

const [formData, setFormData] = useState({
image: "",
name: "",
relation: "",
age: "",
phone: "",
occupation: "",
});

const handleImage = (e) => {
const file = e.target.files[0];

```
if (!file) return;

const reader = new FileReader();

reader.onloadend = () => {
  setFormData({
    ...formData,
    image: reader.result,
  });
};

reader.readAsDataURL(file);
```

};

const addMember = () => {
if (
!formData.name ||
!formData.relation
)
return;

```
const updated = [
  ...members,
  {
    id: Date.now(),
    ...formData,
  },
];

setMembers(updated);

localStorage.setItem(
  "familyMembers",
  JSON.stringify(updated)
);

setFormData({
  image: "",
  name: "",
  relation: "",
  age: "",
  phone: "",
  occupation: "",
});

setShowModal(false);
```

};

const deleteMember = (id) => {
const updated = members.filter(
(member) => member.id !== id
);

```
setMembers(updated);

localStorage.setItem(
  "familyMembers",
  JSON.stringify(updated)
);
```

};

const adults = members.filter(
(m) => Number(m.age) >= 18
).length;

const children = members.filter(
(m) => Number(m.age) < 18
).length;

return ( <div className="p-6 space-y-8">

  <div className="flex justify-between items-center">

    <div>
      <h1 className="text-3xl font-bold">
        Family Members
      </h1>

      <p className="text-gray-500">
        Manage all members living in your flat
      </p>
    </div>

    <button
      onClick={() =>
        setShowModal(true)
      }
      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl flex items-center gap-2"
    >
      <FiPlus />
      Add Member
    </button>

  </div>

  <div className="grid md:grid-cols-3 gap-6">

    <StatCard
      title="Total Members"
      value={members.length}
      icon={<FiUsers />}
      color="blue"
    />

    <StatCard
      title="Adults"
      value={adults}
      icon={<FiUser />}
      color="green"
    />

    <StatCard
      title="Children"
      value={children}
      icon={<FiUsers />}
      color="purple"
    />

  </div>

  <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

    {members.map((member) => (
      <div
        key={member.id}
        className="bg-white rounded-3xl p-6 shadow hover:shadow-xl transition"
      >

        <div className="flex justify-center">

          <img
            src={
              member.image ||
              "https://ui-avatars.com/api/?name=" +
                member.name
            }
            alt=""
            className="w-24 h-24 rounded-full object-cover border-4 border-blue-500"
          />

        </div>

        <h2 className="text-center text-xl font-bold mt-4">
          {member.name}
        </h2>

        <p className="text-center text-gray-500">
          {member.relation}
        </p>

        <div className="mt-5 space-y-2 text-sm">

          <p>
            Age : {member.age}
          </p>

          <p className="flex items-center gap-2">
            <FiPhone />
            {member.phone}
          </p>

          <p className="flex items-center gap-2">
            <FiBriefcase />
            {member.occupation}
          </p>

        </div>

        <button
          onClick={() =>
            deleteMember(member.id)
          }
          className="mt-5 w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl flex justify-center items-center gap-2"
        >
          <FiTrash2 />
          Delete
        </button>

      </div>
    ))}

  </div>

  {showModal && (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white w-full max-w-lg rounded-3xl p-6">

        <div className="flex justify-between items-center mb-5">

          <h2 className="text-2xl font-bold">
            Add Family Member
          </h2>

          <button
            onClick={() =>
              setShowModal(false)
            }
          >
            <FiX size={24} />
          </button>

        </div>

        <div className="space-y-4">

          <input
            type="file"
            onChange={handleImage}
            className="w-full border p-3 rounded-xl"
          />

          <input
            type="text"
            placeholder="Full Name"
            value={formData.name}
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value,
              })
            }
            className="w-full border p-3 rounded-xl"
          />

          <input
            type="text"
            placeholder="Relation"
            value={formData.relation}
            onChange={(e) =>
              setFormData({
                ...formData,
                relation:
                  e.target.value,
              })
            }
            className="w-full border p-3 rounded-xl"
          />

          <input
            type="number"
            placeholder="Age"
            value={formData.age}
            onChange={(e) =>
              setFormData({
                ...formData,
                age: e.target.value,
              })
            }
            className="w-full border p-3 rounded-xl"
          />

          <input
            type="text"
            placeholder="Phone"
            value={formData.phone}
            onChange={(e) =>
              setFormData({
                ...formData,
                phone: e.target.value,
              })
            }
            className="w-full border p-3 rounded-xl"
          />

          <input
            type="text"
            placeholder="Occupation"
            value={
              formData.occupation
            }
            onChange={(e) =>
              setFormData({
                ...formData,
                occupation:
                  e.target.value,
              })
            }
            className="w-full border p-3 rounded-xl"
          />

          <button
            onClick={addMember}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl"
          >
            Save Member
          </button>

        </div>

      </div>

    </div>
  )}

</div>

);
}

export default FamilyMembers;
