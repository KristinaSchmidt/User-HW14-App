import { connect } from "react-redux";

const User = ({ username, status }) => (
    <div>
       <h2>User: </h2> 
       <p><strong>Name:</strong> {username}</p>
        <p><strong>Status:</strong> {status}</p> 
    </div>
);

const mapStateToProps = (state) => ({
    username: state.user.username,
    status: state.user.status
});

export default connect(mapStateToProps)(User);