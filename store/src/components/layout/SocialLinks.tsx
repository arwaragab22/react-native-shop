const socials = [
  {
    label: "Twitter",
    filled: true,
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    label: "Facebook",
    filled: false,
    path: "M14.5 8.5h-2V7.2c0-.5.3-.6.6-.6H14.5V4.2h-2.2C9.9 4.2 9 5.6 9 7.1v1.4H7.5V11H9v7h3.5v-7h2.1l.4-2.5z",
  },
  {
    label: "Instagram",
    filled: false,
    path: "M8 4.5h8A3.5 3.5 0 0 1 19.5 8v8a3.5 3.5 0 0 1-3.5 3.5H8A3.5 3.5 0 0 1 4.5 16V8A3.5 3.5 0 0 1 8 4.5zm8 1.5H8A2 2 0 0 0 6 8v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2zm-4 2.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm0 1.5A2.3 2.3 0 1 0 14.3 12 2.3 2.3 0 0 0 12 9.7zM16.8 7.1a.9.9 0 1 1-.9.9.9.9 0 0 1 .9-.9z",
  },
  {
    label: "GitHub",
    filled: false,
    path: "M12 .3C5.37.3 0 5.67 0 12.3c0 5.3 3.44 9.8 8.2 11.38.6.12.82-.26.82-.58 0-.28-.01-1.04-.02-2.04-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.62-5.47 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.9-.01 3.29 0 .32.22.69.83.57A12.01 12.01 0 0 0 24 12.3C24 5.67 18.63.3 12 .3z",
  },
];

function SocialLinks() {
  return (
    <ul className="mt-5 flex items-center gap-3">
      {socials.map((social) => (
        <li key={social.label}>
          <a
            href="#"
            aria-label={social.label}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full ${
              social.filled
                ? "bg-black text-white"
                : "border border-black/20 bg-white text-black"
            }`}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
              <path fill="currentColor" d={social.path} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default SocialLinks;
