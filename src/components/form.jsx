import { useState } from "react"
import { Pagination } from "./pagination"

export const CreateForm = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        id: '',
        password: '',
        image: null   // will hold the actual File object
    })
    const [prev, setPrev] = useState(null)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const [msg, setMsg] = useState('')

    const handleSubmit = async (event) => {
        event.preventDefault()
        if (!formData.username || !formData.email || !formData.id || !formData.password) {
            setError('Please fill all the fields')
            return
        }
        setError('')
        setLoading(true)
        try {
            // FormData is needed to send a file
            const body = new FormData()
            body.append('username', formData.username)
            body.append('email', formData.email)
            body.append('id', formData.id)
            body.append('password', formData.password)
            if (formData.image) body.append('image', formData.image)

            // don't set Content-Type, the browser sets it with the boundary
            const res = await fetch('https://fakestoreapi.com/users', {
                method: 'POST',
                body
            })
            const data = await res.json()
            console.log(data)
            setMsg('Form submitted successfully')
            setTimeout(() => setMsg(''), 5000)
        } catch (err) {
            setError('Error submitting form')
        } finally {
            setLoading(false)
        }
    }

    const uploadImage = (event) => {
        const file = event.target.files[0]
        if (!file) return

        // preview
        const reader = new FileReader()
        reader.onload = () => setPrev(reader.result)
        reader.readAsDataURL(file)

        // store the actual file for submission
        setFormData((old) => ({ ...old, image: file }))
    }

    return (
        <section className="pt-20">
            <>
            <form className="flex flex-col gap-4 w-[300px] mx-auto" onSubmit={handleSubmit}>
                {error && <p className="text-red-500">{error}</p>}
                {msg && <p className="text-green-500">{msg}</p>}

                <input type="text" name="username" placeholder="Username" className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" value={formData.username} onChange={(e) => setFormData({ ...formData, username: e.target.value })} />
                <input type="email" name="email" placeholder="Email" className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                <input type="text" name="id" placeholder="ID" className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" value={formData.id} onChange={(e) => setFormData({ ...formData, id: e.target.value })} />
                <input type="password" name="password" placeholder="Password" className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} />

                {prev && <img src={prev} alt="Preview" className="w-32 h-32 object-cover rounded-md" />}

                <input type="file" name="image" accept="image/*" className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" onChange={uploadImage} />

                <button type="submit" className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500" disabled={loading}>
                    {loading ? 'Submitting...' : 'Submit'}
                </button>
            </form>
            </>
            <Pagination/>
        </section>
    )
}