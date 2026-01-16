import React, { useState } from "react";

const BotListManager = () => {
  const [bots, setBots] = useState([
    {
      id: 1,
      name: "Email Extractor",
      status: "Running",
      task: "Extracting Emails",
    },
    {
      id: 2,
      name: "Notification Sender",
      status: "Completed",
      task: "Sending Notifications",
    },
    { id: 3, name: "Data Analyzer", status: "Stopped", task: "Analyzing Data" },
  ]);
  //state for the new bot form
  const [newBot, setNewBot] = useState({
    name: "",
    task: "",
  });
  // status for the filter
  const [statusFilter, setStatusFilter] = useState("All");

  const triggerJob = (id) => {
    setBots((prevBots) =>
      prevBots.map((bot) =>
        bot.id == id
          ? {
              ...bot,
              status:
                bot.status === "Stopped"
                  ? "Running"
                  : bot.status === "Running"
                  ? "Completed"
                  : "Stopped",
            }
          : bot
      )
    );
  };

  //Delete bot function
  const deleteBot = (id) => {
    setBots((prevBots) => prevBots.filter((bot) => bot.id !== id));
  };

  //Handle input change for new bot form
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewBot((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  //Add new bot
  const addBot = () => {
    if (!newBot.name.trim() || !newBot.task.trim()) {
      alert("Please fill in both name and task");
      return;
    }
    const newBotEntry = {
      id: bots.length > 0 ? Math.max(...bots.map((b) => b.id)) + 1 : 1,
      status: "Stopped",
      task: newBot.task,
    };
    setBots((prev) => [...prev, newBotEntry]);

    setNewBot({ name: "", task: "" });
  };
  const filteredBots =
    statusFilter === "All"
      ? bots
      : bots.filter((bot) => bot.status === statusFilter);

  const getStausColor = (status) => {
    switch (status) {
      case "Running":
        return "#4CAF50";
      case "Completed":
        return "blue";
      case "Stopped":
      default:
        return "white";
    }
  };
  const styles = {
    container: {
      maxWidth: "600px",

      margin: "0 auto",

      padding: "20px",

      fontFamily: "Arial, sans-serif",

      backgroundColor: "#f4f4f4",
    },

    header: {
      textAlign: "center",

      color: "#333",
    },

    botList: {
      listStyle: "none",

      padding: 0,
    },

    botItem: {
      backgroundColor: "white",

      margin: "10px 0",

      padding: "15px",

      borderRadius: "5px",

      boxShadow: "0 2px 5px rgba(0,0,0,0.1)",

      display: "flex",

      justifyContent: "space-between",

      alignItems: "center",
    },

    button: {
      marginLeft: "10px",

      padding: "5px 10px",

      borderRadius: "3px",

      cursor: "pointer",
    },

    input: {
      width: "100%",

      padding: "10px",

      marginBottom: "10px",

      borderRadius: "4px",

      border: "1px solid #ddd",
    },

    filterSelect: {
      width: "100%",

      padding: "10px",

      marginBottom: "10px",

      borderRadius: "4px",
    },
  };
  return (
    // <div class="bot-list-manager">
    //   <h1>Bot List Manager</h1>
    //   <ul>
    //     {bots.map(({ id, botsname, status, task }) => (
    //       <li key={bots.id}>
    //         <span>
    //           {id}-{botsname}-{status}-{task}
    //           <strong>ID:</strong>
    //           {bots.id}
    //           <button onClick={() => triggerJob(bots, id)}>Trigger</button>
    //         </span>
    //       </li>
    //     ))}
    //   </ul>
    // </div>
    <div style={styles.container}>
      <h1 style={styles.header}>Bot List Manager</h1>
      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        style={styles.filterSelect}
      >
        <option value="All">All Statues</option>
        <option value="Running">Running</option>
        <option value="Completed">Completed</option>
        <option value="Stopped">Stopped</option>
      </select>
      <div>
        <input
          type="text"
          name="name"
          placeholder="Bot Name"
          value={newBot.name}
          onChange={handleInputChange}
          style={styles.input}
        />
        <input
          type="text"
          name="task"
          placeholder="Bot Task"
          value={newBot.task}
          onChange={handleInputChange}
          style={styles.input}
        />
        <button
          onClick={addBot}
          style={{
            ...styles.button,
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            width: "100%",
            padding: "10px",
          }}
        >
          Add New Bot
        </button>
      </div>
      <ul style={styles.botList}>
        {filteredBots.map((bot) => (
          <li key={bot.id} style={styles.botItem}>
            <div>
              <strong>ID:</strong>
              {bot.id}
              <strong>Name:</strong>
              {bot.name}
              <strong>Task:</strong>
              {bot.task}
              <strong>Status:</strong>
              {bot.status}
            </div>
            <button
              onClick={() => triggerJob(bot.id)}
              style={{
                ...styles.button,
                backgroundColor: "green",
                color: "white",
                border: "none",
              }}
            >
              Trigger Job
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default BotListManager;
