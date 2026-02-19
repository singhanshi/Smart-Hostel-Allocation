import { useState, useEffect } from "react";

function App() {
  const [roomNo, setRoomNo] = useState("");
  const [capacity, setCapacity] = useState("");
  const [hasAC, setHasAC] = useState(false);
  const [hasWashroom, setHasWashroom] = useState(false);
  const [message, setMessage] = useState("");
  const [rooms, setRooms] = useState([]);
 const [minCapacity, setMinCapacity] = useState("");
const [searchAC, setSearchAC] = useState(false);
const [searchWashroom, setSearchWashroom] = useState(false);
const [searchResults, setSearchResults] = useState([]);

const [students, setStudents] = useState("");
const [allocateAC, setAllocateAC] = useState(false);
const [allocateWashroom, setAllocateWashroom] = useState(false);
const [allocationResult, setAllocationResult] = useState("");


  const fetchRooms = async () => {
    try {
      const response = await fetch("http://localhost:5000/rooms");
      const data = await response.json();
      setRooms(data);
    } catch (error) {
      console.error("Error fetching rooms");
    }
  };

  const handleSearch = async () => {
  try {
    const response = await fetch(
      `http://localhost:5000/search?minCapacity=${minCapacity}&needsAC=${searchAC}&needsWashroom=${searchWashroom}`
    );
    const data = await response.json();
    setSearchResults(data);
  } catch (error) {
    console.error("Search error");
  }
};

const handleAllocate = async () => {
  try {
    const response = await fetch("http://localhost:5000/allocate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        students: Number(students),
        needsAC: allocateAC,
        needsWashroom: allocateWashroom,
      }),
    });

    const data = await response.json();

    if (data.room) {
      setAllocationResult(
        `Allocated Room: ${data.room.roomNo} (Capacity: ${data.room.capacity})`
      );
    } else {
      setAllocationResult(data.message);
    }
  } catch (error) {
    setAllocationResult("Error connecting to server");
  }
};


  useEffect(() => {
    fetchRooms();
  }, []);

  const handleAddRoom = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/add-room", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          roomNo,
          capacity: Number(capacity),
          hasAC,
          hasAttachedWashroom: hasWashroom,
        }),
      });

      const data = await response.json();
      setMessage(data.message);

      if (response.ok) {
        setRoomNo("");
        setCapacity("");
        setHasAC(false);
        setHasWashroom(false);
        fetchRooms(); // refresh room list
      }
    } catch (error) {
      setMessage("Error connecting to server");
    }
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial", maxWidth: "900px", margin: "auto" }}>

      <h1>Smart Hostel Room Allocation System</h1>

      <h2>Add Room</h2>
      <form onSubmit={handleAddRoom}>
        <div>
          <label>Room Number: </label>
          <input
            type="text"
            value={roomNo}
            onChange={(e) => setRoomNo(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Capacity: </label>
          <input
            type="number"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            required
          />
        </div>

        <div>
          <label>
            <input
              type="checkbox"
              checked={hasAC}
              onChange={(e) => setHasAC(e.target.checked)}
            />
            Has AC
          </label>
        </div>

        <div>
          <label>
            <input
              type="checkbox"
              checked={hasWashroom}
              onChange={(e) => setHasWashroom(e.target.checked)}
            />
            Has Attached Washroom
          </label>
        </div>

        <button type="submit">Add Room</button>
      </form>

      {message && <p>{message}</p>}

      <h2>All Rooms</h2>
      {rooms.length === 0 ? (
        <p>No rooms available</p>
      ) : (
        <table border="1" cellPadding="5">
          <thead>
            <tr>
              <th>Room No</th>
              <th>Capacity</th>
              <th>AC</th>
              <th>Attached Washroom</th>
            </tr>
          </thead>
          <tbody>
            {rooms.map((room, index) => (
              <tr key={index}>
                <td>{room.roomNo}</td>
                <td>{room.capacity}</td>
                <td>{room.hasAC ? "Yes" : "No"}</td>
                <td>{room.hasAttachedWashroom ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h2>Search Rooms</h2>

<div>
  <input
    type="number"
    placeholder="Minimum Capacity"
    value={minCapacity}
    onChange={(e) => setMinCapacity(e.target.value)}
  />

  <label>
    <input
      type="checkbox"
      checked={searchAC}
      onChange={(e) => setSearchAC(e.target.checked)}
    />
    Needs AC
  </label>

  <label>
    <input
      type="checkbox"
      checked={searchWashroom}
      onChange={(e) => setSearchWashroom(e.target.checked)}
    />
    Needs Washroom
  </label>

  <button onClick={handleSearch}>Search</button>
</div>

{searchResults.length > 0 && (
  <table border="1" cellPadding="5">
    <thead>
      <tr>
        <th>Room No</th>
        <th>Capacity</th>
        <th>AC</th>
        <th>Washroom</th>
      </tr>
    </thead>
    <tbody>
      {searchResults.map((room, index) => (
        <tr key={index}>
          <td>{room.roomNo}</td>
          <td>{room.capacity}</td>
          <td>{room.hasAC ? "Yes" : "No"}</td>
          <td>{room.hasAttachedWashroom ? "Yes" : "No"}</td>
        </tr>
      ))}
    </tbody>
  </table>
)}

<h2>Allocate Room</h2>

<div>
  <input
    type="number"
    placeholder="Number of Students"
    value={students}
    onChange={(e) => setStudents(e.target.value)}
  />

  <label>
    <input
      type="checkbox"
      checked={allocateAC}
      onChange={(e) => setAllocateAC(e.target.checked)}
    />
    Needs AC
  </label>

  <label>
    <input
      type="checkbox"
      checked={allocateWashroom}
      onChange={(e) => setAllocateWashroom(e.target.checked)}
    />
    Needs Washroom
  </label>

  <button onClick={handleAllocate}>Allocate</button>
</div>

{allocationResult && <p>{allocationResult}</p>}

    </div>
    
  );

}


export default App;

