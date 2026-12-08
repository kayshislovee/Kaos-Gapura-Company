import { site, waLink } from '../data/site.js'

function WhatsAppIcon() {
    return (
        <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
            <path d="M16.04 3C9.4 3 4 8.38 4 15c0 2.12.56 4.19 1.62 6L4 29l8.2-1.58A12.05 12.05 0 0 0 16.04 27C22.68 27 28 21.62 28 15S22.68 3 16.04 3zm0 21.9c-1.8 0-3.56-.48-5.1-1.4l-.37-.22-4.87.94.97-4.74-.24-.38A9.8 9.8 0 0 1 6.2 15c0-5.42 4.42-9.82 9.84-9.82 5.43 0 9.85 4.4 9.85 9.82s-4.42 9.9-9.85 9.9zm5.4-7.35c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.46-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.57-.48-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.48.71.3 1.27.49 1.7.63.72.22 1.37.19 1.88.12.57-.09 1.75-.72 2-1.4.24-.7.24-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
        </svg>
    )
}

export default function WhatsAppFloat() {
    return (
        <a
            className="wa-float"
            href={waLink(site.whatsappGreeting)}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat via WhatsApp"
        >
            <span className="wa-float-label">Chat WhatsApp</span>
            <span className="wa-float-icon">
                <WhatsAppIcon />
            </span>
        </a>
    )
}