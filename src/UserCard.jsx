
function UserCard({ name, role, avatarUrl, isOnline = false })
{
    return (
        <div style={{ padding: '16px'}}>
            <img src={avatarUrl}
                style={{ width: '80px', height: '80px', borderRadius: '50%' }}/>
            <h3>{name}</h3>
            <p>{role}</p>
            <span style={{ color: isOnline ? 'green' : 'gray' }} >
                {isOnline ? 'Online' : 'Offline'}
            </span>
        </div>
    );
} 

export default UserCard
