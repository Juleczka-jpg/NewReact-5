import UserCard from './UserCard'
import Button from './Button'

function App() {
    return (
        <>
            <UserCard
                name="Kotomiller1"
                role="Programista"
                avatarUrl="https://i.pinimg.com/736x/a9/c2/dc/a9c2dc88da90a75c10ee66860eee6fd2.jpg"
                isOnline={true}
            />
            <UserCard
                name="Kotomiller2"
                role="Grafik"
                avatarUrl="https://i.pinimg.com/736x/3f/d2/1f/3fd21f1d369d7ac64eee3b50f3c0bfde.jpg"
            />
            <UserCard
                name="Kotomiller3"
                role="Tester"
                avatarUrl="https://i.pinimg.com/736x/3a/96/d0/3a96d07f6ebc321b782792bcb7f0130c.jpg"
                isOnline={false}
            />

            <Button label="Primary" variant="primary" />
            <Button label="Secondary" variant="secondary" />
            <Button label="Danger" variant="danger" />

            <Button label="Maly" size="sm" />
            <Button label="Sredni" size="md" />
            <Button label="Duzy" size="lg" />

            <Button label="Wylaczony" disabled={true} />
        </>
    )
}

export default App