
function MyParams({id,name,username}:{id:number ,name:string, username:string}){

    return(<>
    <h3>Professor Information</h3>
    <p>Id: {id}</p>
    <p>name: {name}</p>
    <p>username:{username}</p>
     </>
    );
}

export default MyParams;