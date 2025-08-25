function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 font-sans p-4">
      <img src='/logo.jpeg' alt='Project logo' className="w-24 h-24 rounded-xl" />
      <h1 className="text-2xl m-0">React + Vite Template</h1>
      <p className="opacity-80 m-0">Use this repository as a starter template.</p>
      <div className="max-w-[720px] text-left p-4 border border-gray-200 rounded-xl bg-white dark:bg-neutral-900">
        <ol className="m-0 pl-5 leading-7 list-decimal">
          <li>Click "Use this template" on GitHub.</li>
          <li>
            Clone your new repo and run: <code>npm i</code> then <code>npm run dev</code>.
          </li>
          <li>
            Replace this page with your app. Keep <code>public/favicon.ico</code> and <code>public/logo.jpeg</code>.
          </li>
        </ol>
      </div>
    </div>
  );
}

export default App;
