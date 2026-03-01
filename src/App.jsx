import { useState, useCallback, useEffect, useRef } from 'react'

function App() {
  const [length, setLength] = useState(8)
  const [includeNumbers, setIncludeNumbers] = useState(false)
  const [includeSymbols, setIncludeSymbols] = useState(false)
  const [password, setPassword] = useState('')

  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let pass = ''
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'

    if (includeNumbers) str += '0123456789'
    if (includeSymbols) str += '!@#$%^&*()_+[]{}~`'

    if (str.length === 0) {
      setPassword('')
      return
    }

    for (let i = 1; i <= length; i++) {
      let charIndex = Math.floor(Math.random() * str.length)
      pass += str.charAt(charIndex)
    }

    setPassword(pass)
  }, [length, includeNumbers, includeSymbols])

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  }, [password])

  useEffect(() => {
    passwordGenerator()
  }, [length, includeNumbers, includeSymbols, passwordGenerator])

  return (
    <div className="min-h-screen bg-neutral-900 flex items-center justify-center p-4">
      <div className='w-full max-w-lg mx-auto shadow-2xl rounded-2xl px-8 py-8 bg-neutral-800 border border-neutral-700 text-orange-500'>
        <h1 className='text-white text-center text-4xl font-bold mb-8 tracking-tight'>
          Password Generator
        </h1>

        <div className='flex shadow-lg rounded-xl overflow-hidden mb-8 border border-neutral-600 focus-within:border-orange-500 transition-colors duration-300'>
          <input
            type='text'
            value={password}
            className='outline-none w-full py-4 px-5 text-xl bg-neutral-700 text-white placeholder-gray-400 font-mono tracking-wider'
            placeholder='Password'
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copyPasswordToClipboard}
            className='outline-none bg-orange-600 hover:bg-orange-700 text-white font-bold px-6 py-2 shrink-0 transition-all duration-200 active:scale-95 uppercase tracking-wide text-sm'
          >
            Copy
          </button>
        </div>

        <div className='flex flex-col gap-6 text-sm'>
          {/* Length Slider */}
          <div className='flex flex-col gap-3'>
            <div className='flex justify-between items-center'>
              <label className='text-gray-300 text-base font-medium'>Length</label>
              <span className='text-orange-500 text-xl font-bold font-mono'>{length}</span>
            </div>
            <input
              type='range'
              min={6}
              max={50}
              value={length}
              className='cursor-pointer w-full h-2 bg-neutral-600 rounded-lg appearance-none accent-orange-500 hover:accent-orange-400 transition-all'
              onChange={(e) => setLength(Number(e.target.value))}
            />
          </div>

          <div className='h-px bg-neutral-700 my-2'></div>

          {/* Checkboxes */}
          <div className='flex flex-row justify-around gap-4'>
            <div className='flex items-center gap-x-3 group cursor-pointer'>
              <input
                type='checkbox'
                checked={includeNumbers}
                id='numberInput'
                onChange={() => setIncludeNumbers((prev) => !prev)}
                className="w-5 h-5 text-orange-600 bg-gray-700 border-gray-600 rounded focus:ring-orange-600 focus:ring-2 cursor-pointer accent-orange-500"
              />
              <label htmlFor='numberInput' className='text-gray-300 group-hover:text-white transition-colors text-base cursor-pointer select-none'>
                Include Numbers
              </label>
            </div>

            <div className='flex items-center gap-x-3 group cursor-pointer'>
              <input
                type='checkbox'
                checked={includeSymbols}
                id='symbolInput'
                onChange={() => setIncludeSymbols((prev) => !prev)}
                className="w-5 h-5 text-orange-600 bg-gray-700 border-gray-600 rounded focus:ring-orange-600 focus:ring-2 cursor-pointer accent-orange-500"
              />
              <label htmlFor='symbolInput' className='text-gray-300 group-hover:text-white transition-colors text-base cursor-pointer select-none'>
                Include Symbols
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
