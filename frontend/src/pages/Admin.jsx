import { useEffect,useState }
from "react";

import axios from "axios";

import "./Admin.css";

function Admin(){

const [data,setData] =
useState({});

useEffect(()=>{

axios.get(
"http://localhost:5000/api/admin/dashboard"
)
.then((res)=>{

setData(res.data);

});

},[]);

return(

<div className="admin-container">

<div className="admin-card">

<h1>
👨‍💼 Admin Dashboard
</h1>

<div className="stats">

<div className="box">

<h2>
{data.users}
</h2>

<p>
Students
</p>

</div>

<div className="box">

<h2>
{data.profiles}
</h2>

<p>
Profiles
</p>

</div>

<div className="box">

<h2>
{data.scores}
</h2>

<p>
Assessments
</p>

</div>

</div>

</div>

</div>

);

}

export default Admin;