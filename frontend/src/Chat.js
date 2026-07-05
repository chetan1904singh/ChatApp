import {React,useState,useEffect} from 'react'

function Chat({socket,username,room,setShowChats}) {
    const [message,setMessage]=useState("");
    const [messageList,setMessageList]=useState([]);
    
    
    const handleclick= async()=>{
        if(message!==""){
        
        const messageData = {
        room: room,
        author: username,
        message: message,
        time:
        new Date(Date.now()).getHours() +
          ":" +
          new Date(Date.now()).getMinutes(),
      };

      await socket.emit("send_message", messageData);
      setMessageList((prevlist)=>[...prevlist,messageData]);
      setMessage("");
      
        }
    };
     useEffect(() => {
    socket.off("receive_message").on("receive_message", (data) => {
         setMessageList((list) => [...list, data]);
    });
  }, [socket]);
  return (
    <div className='chat-window'>
     <div className='chat-header'>
        <p>Live Chat</p>
     </div>
     <div className='chat-body'>
        {messageList.map((messageContent,index)=>{
            return (
                 <div
                className="message"
                id={username === messageContent.author ? "you" : "other"}
              >
                <div>
                  <div className="message-content">
                    <p>{messageContent.message}</p>
                  </div>
                  <div className="message-meta">
                    <p id="time">{messageContent.time}</p>
                    <p id="author">{messageContent.author}</p>
                  </div>
                </div>
              </div>
            )
        })}
     </div>
     <div className='chat-footer'>
        <input 
        value={message}
        type='text' 
        placeholder='Enter Message'
        onChange={(e)=>setMessage(e.target.value)}
        ></input>
        <button onClick={handleclick}>Send Message</button>     
     </div>
    </div>
  )
}

export default Chat