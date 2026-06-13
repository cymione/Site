import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import Modal from './Modal';


export default function ContactModal({ open, onClose, plan }) {
  // Dodaj pole phone do formularza
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Resetuj formularz i sent po zamknięciu modala lub zmianie planu
  React.useEffect(() => {
    if (!open) {
      setForm({ name: '', email: '', phone: '', message: '' });
      setSent(false);
      setLoading(false);
      setError('');
    }
  }, [open, plan]);

  // Determine if this is a general contact or a plan
  const isGeneral = !plan || plan === 'Ogólny kontakt';
  const planLabel = isGeneral ? 'Kontakt' : `Wyślij zapytanie o pakiet ${plan.toUpperCase()}`;
  const messageIntro = isGeneral ? 'Zapytanie ogólne' : `Zapytanie o pakiet ${plan.toUpperCase()}`;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      // UZUPEŁNIJ DANE EMAILJS TUTAJ:
      // 1. 'service_xxxxx' - Twój SERVICE ID
      // 2. 'template_xxxxx' - Twój TEMPLATE ID
      // 3. 'user_xxxxx' - Twój PUBLIC KEY
      await emailjs.send(
        'zapytania_cmmsmanager', // <-- Uzupełnij swoim ID usługi
        'CMMSManager', // <-- Uzupełnij swoim ID szablonu
        {
          from_name: form.name,
          from_email: form.email,
          phone: form.phone,
          message: `${messageIntro}\n${form.message}`,
          time: new Date().toLocaleString('pl-PL'),
        },
        'YbNS-4-03-MOljtTR' // <-- Uzupełnij swoim publicznym kluczem
      );
      setSent(true);
    } catch (err) {
      setError('Wystąpił błąd podczas wysyłania. Spróbuj ponownie.');
    }
    setLoading(false);
  };
  return (
    <Modal open={open} onClose={onClose}>
      {sent ? (
        <div className="text-center">
          <div className="text-2xl text-accent font-bold mb-2">Dziękujemy!</div>
          <div className="text-gray-200 mb-4">Twoja wiadomość została wysłana.</div>
          <button onClick={onClose} className="bg-accent text-primary px-4 py-2 rounded-lg font-semibold">Zamknij</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="text-xl font-bold text-accent mb-2 text-center">
            {isGeneral ? 'Kontakt' : `Wyślij zapytanie o pakiet ${plan.toUpperCase()}`}
          </div>
          <input
            type="text"
            name="name"
            placeholder="Imię i nazwisko"
            className="w-full p-2 rounded bg-primary/20 border border-white/10 text-white"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Adres e-mail"
            className="w-full p-2 rounded bg-primary/20 border border-white/10 text-white"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Telefon (opcjonalnie)"
            className="w-full p-2 rounded bg-primary/20 border border-white/10 text-white"
            value={form.phone}
            onChange={handleChange}
          />
          <textarea
            name="message"
            placeholder={isGeneral ? 'Wiadomość' : `Wiadomość (opcjonalnie)`}
            className="w-full p-2 rounded bg-primary/20 border border-white/10 text-white"
            rows={3}
            value={form.message}
            onChange={handleChange}
          />
          <div className="text-sm text-gray-400 mb-2">{messageIntro}</div>
          {error && <div className="text-red-400 text-sm">{error}</div>}
          <button
            type="submit"
            className="bg-accent text-primary px-4 py-2 rounded-lg font-semibold w-full disabled:opacity-60"
            disabled={loading}
          >
            {loading ? 'Wysyłanie...' : 'Wyślij'}
          </button>
        </form>
      )}
    </Modal>
  );
}
