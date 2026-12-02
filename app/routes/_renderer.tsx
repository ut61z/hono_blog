import { jsxRenderer } from 'hono/jsx-renderer'

const themeInit = `try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='light'}`

const themeToggle = `var b=document.getElementById('theme-toggle');function sync(){var d=document.documentElement.dataset.theme==='dark';b.textContent=d?'LIGHT':'DARK';b.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode')}b.addEventListener('click',function(){var next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;try{localStorage.setItem('theme',next)}catch(e){}sync()});sync()`

export default jsxRenderer(({ children, title, frontmatter }) => {
  return (
    <html lang='ja'>
      <head>
        <meta charset='UTF-8' />
        <meta name='viewport' content='width=device-width, initial-scale=1.0' />
        {<title>{title ?? frontmatter?.title ?? 'ut61z\'s Blog'}</title>}
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <link rel='stylesheet' href='/static/style.css' />
        <link rel='stylesheet' href='https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@11/build/styles/github-dark.min.css' />
      </head>
      <body>
        <header>
          <div class='site-spec'>
            <span>
              <span class='reg'>+</span> FIG.01 — BLOG / OCHRE × VIOLET
            </span>
            <button id='theme-toggle' class='theme-toggle' type='button'>
              DARK
            </button>
          </div>
          <h1>
            <a href='/'>ut61z's Blog</a>
          </h1>
        </header>
        <main>
          <p>{frontmatter?.date}</p>
          <article>{children}</article>
        </main>
        <footer>
          <div class='barcode' aria-hidden='true'></div>
          <p>&copy; {new Date().getFullYear()} ut61z's Blog. All rights reserved.</p>
        </footer>
        <script dangerouslySetInnerHTML={{ __html: themeToggle }} />
      </body>
    </html>
  )
})
