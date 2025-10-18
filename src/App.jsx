import React, { useState } from "react";

const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];

const App = () => {
  const[friends, setFriends] = useState(initialFriends)
  const[isAddFriendVisible, setisAddFriendVisible] = useState(false)
  const [selected, setSelected] = useState(null)
  console.log(friends)
  return (
    <div className="app">
      <div className="sidebar">
        <FriendsList friends = {friends} selected={selected} setSelected={setSelected}/>
        {
          isAddFriendVisible && <AddFriendForm setFriends={setFriends}/>
        }
        <Button onClick={()=>{setisAddFriendVisible(!isAddFriendVisible)}}>{isAddFriendVisible ?"Close" : "Add Friend"} </Button>
      </div>
      {
        selected && <SplitBillForm friend={selected} setFriends={setFriends}/>
      }
    </div>
  );
};

function FriendsList({friends, selected, setSelected}) {
  return (
    <ul>
      {
        friends.map((friend)=>(
          <Friend key={friend.id} friend={friend} selected={selected} setSelected={setSelected}/>
        ) )
      }
    </ul>
  );
}

const Friend = ({friend, selected, setSelected}) => {
  const {id, name, image, balance} = friend
  return (
  <li key={id}>
  <img src={image} alt={name} />
  <h3>{name}</h3>
  <p
    className={
      balance > 0 ? "green" : balance < 0 ? "red" : "even"
    }
  >
    {balance > 0
      ? `${name} owes you ₹${balance}`
      : balance < 0
      ? `You owe ${name} ₹${Math.abs(balance)}`
      : `You and ${name} are even.`}
  </p>
  <Button onClick={() => setSelected(selected?.id === id ? null : { id, name })}>
  {selected?.id === id ? "Close" : "Select"}
</Button>

</li>
  );
};

function Button({ onClick, children }) {
  return (
    <button className="button" onClick={onClick}>
      {children}
    </button>
  );
}


const AddFriendForm = ( {setFriends}) => {
  const [name, setName] = useState("")
  const [image, setImage] = useState("");

  function handleAdd(e) {
    e.preventDefault();
    if (!name) return;
    const id = Date.now();
    setFriends((friends) => [
      ...friends,
      { id, name, image: image || `https://i.pravatar.cc/48?u=${id}`, balance: 0 },
    ]);
    setName("");
    setImage("");
  }
  

  return (
    <form onSubmit={handleAdd}  className="form-add-friend">
      <label>👀Friend Name</label>
      <input onChange={(e) => setName(e.target.value)}
        type="text"
        name='friendName'
        value={name}
      />
      <label>🌅Image URL</label>
      <input
      value={image}
      onChange={(e) => setImage(e.target.value)}
        type="text"
        name='friendImage'
      />
      <Button>Add</Button>
    </form>
  );
};

const SplitBillForm = ({friend,setFriends}) => {
  const [bill, setBill] = useState("");
  const [yourExpense, setYourExpense] = useState("");
  const [whoPaid, setWhoPaid] = useState("You");

  const friendExpense = bill ? bill - yourExpense : "";

  function handleSplit(e){
    e.preventDefault();
    const amount = whoPaid == "You" ? friendExpense : yourExpense
    setFriends(
      (prev)=>prev.map(
        (friends)=> friends.id == friend.id ? {...friends, balance : friends.balance+amount} : friends
    ))
  }
  return (
    <form className="form-split-bill" onSubmit={handleSplit}>
      <h2>Split a bill with {friend.name}</h2>

      <label>💰 Bill Value</label>
      <input
        type="number"
        value={bill}
        onChange={(e) => setBill(Number(e.target.value))}
      />

      <label>🙎🏻‍♂️ Your expense</label>
      <input
        type="number"
        value={yourExpense}
        onChange={(e) => {
          const val = Number(e.target.value);
          if (val <= bill) setYourExpense(val);
        }}
      />

      <label>🙍🏼‍♂️ {friend.name}'s expense</label>
      <input type="number" disabled value={friendExpense} />

      <label>💰 Who is paying the bill?</label>
      <select value={whoPaid} onChange={(e) => setWhoPaid(e.target.value)}>
        <option value="You">You</option>
        <option value={friend.name}>{friend.name}</option>
      </select>

      <Button>Split Bill</Button>
    </form>
  );
};

export default App;
