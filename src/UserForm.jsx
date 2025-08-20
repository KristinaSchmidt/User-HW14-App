import { useState } from "react";
import { connect} from "react-redux";
import { setUserInfo } from "./redux/actions";


const  UserForm =({setUserInfo}) => {
    const [username, setUserName] = useState("");
    const [status, setStatus] = useState ("");
   
    const handleSubmit= (event) => {
        event.preventDefault();
        setUserInfo(username, status);
        setUserName("");
        setStatus("");
    };

  return (
<form onSubmit={handleSubmit}>
<h2>Change Data</h2>
<label>
Username:
<input value={username} onChange={(e) => setUserName(e.target.value)} />
</label>
<label>
<br />
Status:
<input value={status} onChange={(e) => setStatus(e.target.value)} />
</label>
<button type="submit">Save</button>
</form>
);
};


const mapDispatchToProps = { setUserInfo };


export default connect(null, mapDispatchToProps)(UserForm);





