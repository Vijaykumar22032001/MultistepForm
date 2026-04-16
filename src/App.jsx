import './App.css'
import MultistepForm from './Components/MultistepForm';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-cyan-50 to-indigo-100 px-4 py-10 md:px-6">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center justify-center">
        <MultistepForm />
      </div>
    </div>
  );
}

export default App;
