import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import HeroText from './components/HeroText'
import MoodSelector from './components/MoodSelector'

function App() {
  const [customMood, setCustomMood] = useState("")
  const [activeLabel, setActiveLabel] = useState(null)
  const [books, setBooks] = useState([])
  const [status, setStatus] = useState('idle') // idle | loading | done | error

  const MOODS = [
    { id: "Fiction", emoji: "📚", label: "Adventurous", color: "from-green-400 to-teal-500", bg: "bg-green-50", border: "border-green-300" },
    { id: "Science-Fic", emoji: "🧬", label: "Romantic", color: "from-pink-400 to-rose-500", bg: "bg-pink-50", border: "border-pink-300" },
    { id: "Mystery", emoji: "🕵️‍♂️", label: "Stressed", color: "from-purple-400 to-indigo-500", bg: "bg-purple-50", border: "border-purple-300" },
    { id: "Romance", emoji: "💕", label: "Sad", color: "from-blue-400 to-cyan-500", bg: "bg-blue-50", border: "border-blue-300" },
  ]

  // predefined moods hit the subjects endpoint, custom text falls back to full-text search
  const fetchBooks = async (mood) => {
    setStatus('loading')
    setActiveLabel(mood.label)
    try {
      const url = mood.subject
        ? `https://openlibrary.org/subjects/${mood.subject}.json?limit=12`
        : `https://openlibrary.org/search.json?q=${encodeURIComponent(mood.label)}&sort=rating&limit=12`

      const response = await fetch(url)
      if (!response.ok) throw new Error('request failed')
      const data = await response.json()

      const raw = mood.subject ? (data.works || []) : (data.docs || [])
      const results = raw
        .filter((b) => mood.subject ? b.cover_id : b.cover_i)
        .map((b) => ({
          key: mood.subject ? b.key : b.key,
          title: b.title,
          authors: mood.subject
            ? (b.authors || []).map((a) => a.name).join(', ') || 'Unknown author'
            : (b.author_name || []).join(', ') || 'Unknown author',
          cover: `https://covers.openlibrary.org/b/id/${mood.subject ? b.cover_id : b.cover_i}-M.jpg`,
          year: mood.subject ? b.first_publish_year : b.first_publish_year,
          link: `https://openlibrary.org${mood.subject ? b.key : b.key}`,
        }))

      setBooks(results)
      setStatus('done')
    } catch (error) {
      console.log(error)
      setStatus('error')
    }
  }

  const handleMoodSelect = (mood) => {
    setCustomMood("") //if by mistake any thing is typed in input box then it will be empty
    fetchBooks(mood)
  }

  const handleCustomMoodSubmit = (e) => {
    e.preventDefault()
    if (customMood) {
      fetchBooks({ id: "custom", emoji: "📖", label: customMood })
    }
  }

  const activeMood = MOODS.find((m) => m.label === activeLabel)

  return (
    <>
      <Header />
      <HeroText />
      <MoodSelector moods={MOODS} onMoodSelect={handleMoodSelect} customMood={customMood} setCustomMood={setCustomMood} onCustomSubmit={handleCustomMoodSubmit} />

      <div className='mx-auto max-w-6xl px-8 pb-20'>
        {status === 'loading' && (
          <p className='text-center google-sans text-neutral-400 mt-10'>finding books for "{activeLabel}"…</p>
        )}

        {status === 'error' && (
          <p className='text-center google-sans text-neutral-400 mt-10'>couldn't reach Open Library, try another mood</p>
        )}

        {status === 'done' && (
          <>
            <p className='google-sans text-lg font-light mt-10 mb-6'>
              {activeMood ? activeMood.blurb : `Books that might match feeling "${activeLabel}".`}
            </p>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
              {books.map((book) => (
                <a
                  key={book.key}
                  href={book.link}
                  target='_blank'
                  rel='noreferrer'
                  className='bg-neutral-900 text-white p-6 rounded-3xl flex gap-5 hover:bg-neutral-800 transition-colors'
                >
                  <img src={book.cover} alt={book.title} className='w-24 h-36 object-cover rounded-xl flex-shrink-0' />
                  <div>
                    <p className='text-xl google-sans font-bold leading-snug'>{book.title}</p>
                    <p className='text-neutral-400 google-sans text-sm mt-1'>{book.authors}</p>
                    {book.year && (
                      <p className='bg-white text-black rounded-full w-fit px-3 py-1 text-xs mt-4'>{book.year}</p>
                    )}
                  </div>
                </a>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  )
}

export default App
