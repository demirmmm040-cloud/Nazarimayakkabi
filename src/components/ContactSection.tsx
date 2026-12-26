import {FormEvent, useState} from 'react';
import {
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {STORE_CONFIG} from '../data/storeData';
import {InstagramButton} from './InstagramButton';

interface FormState {
  fullName: string;
  contactInfo: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  contactInfo: '',
  subject: 'Ürün ve Model Bilgisi',
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [whatsappNotice, setWhatsappNotice] = useState(false);

  const whatsappUrl = STORE_CONFIG.whatsappNumber
    ? `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
        STORE_CONFIG.whatsappDefaultMessage
      )}`
    : null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.contactInfo.trim() || !form.message.trim()) {
      setError('Lütfen ad soyad, iletişim bilgisi ve mesaj alanlarını doldurun.');
      return;
    }
    setError(null);
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  return (
    <section
      id="iletisim"
      aria-labelledby="iletisim-heading"
      className="border-t border-[#EEEEEE] bg-[#FFFFFF] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Contact Details Column (Dark Contrast Card) */}
          <div className="flex flex-col justify-between bg-[#141518] p-7 text-[#FFFFFF] sm:p-10 lg:col-span-5">
            <div>
              <p className="mb-3 text-[12px] font-semibold tracking-[0.18em] uppercase text-[#C8A97E]">
                İletişim
              </p>
              <h2
                id="iletisim-heading"
                className="font-display text-balance text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.1] font-bold text-[#FFFFFF]"
              >
                Sorularınız İçin Buradayız
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-[1.7] text-[#E5E7EB]/80">
                Mağazamızdaki spor ayakkabı çeşitleri veya ziyaret bilgileri hakkında
                saygılı ve şeffaf bilgi almak için bize ulaşabilirsiniz.
              </p>

              <div className="mt-9 space-y-6 border-t border-[#FFFFFF]/12 pt-8">
                <div className="flex items-start gap-4">
                  <Phone
                    aria-hidden="true"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#C8A97E]"
                  />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C8A97E]">
                      Telefon Numarası
                    </p>
                    {STORE_CONFIG.phone ? (
                      <a
                        href={`tel:${STORE_CONFIG.phone.replace(/\s+/g, '')}`}
                        className="mt-1 inline-block text-[15px] font-semibold text-[#FFFFFF] tabular-nums hover:text-[#C8A97E]"
                      >
                        {STORE_CONFIG.phone}
                      </a>
                    ) : (
                      <p className="mt-1 text-[14px] text-[#E5E7EB]/75">
                        Doğrulanmış mağaza telefonu eklendiğinde bu alanda görünecektir.
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin
                    aria-hidden="true"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#C8A97E]"
                  />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C8A97E]">
                      Mağaza Adresi
                    </p>
                    <p className="mt-1 text-[15px] leading-relaxed text-[#FFFFFF]">
                      {STORE_CONFIG.address.full}
                    </p>
                    <a
                      href={STORE_CONFIG.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-[13px] font-semibold text-[#C8A97E] underline decoration-[#C8A97E]/70 underline-offset-4 hover:text-[#FFFFFF]"
                    >
                      Google Haritalar bağlantısı
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp & Instagram Buttons */}
            <div className="mt-9 space-y-3">
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[#25D366] px-6 py-3 text-sm font-bold text-[#FFFFFF] transition-colors duration-200 hover:bg-[#1fb858]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp ile İletişim
                </a>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setWhatsappNotice(true)}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[#C8A97E] px-6 py-3 text-sm font-bold text-[#141518] transition-colors duration-200 hover:bg-[#d8be98]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp ile İletişim
                  </button>
                  {whatsappNotice && (
                    <p
                      role="status"
                      className="mt-3 text-[13px] leading-relaxed text-[#E5E7EB]/78"
                    >
                      WhatsApp hattı numarası henüz tanımlanmamıştır. Mağaza sahibi iletişim
                      numarasını eklediğinde bu buton doğrudan sohbete yönlendirecektir;
                      şimdilik sağdaki formu kullanabilir veya mağazamızı ziyaret
                      edebilirsiniz.
                    </p>
                  )}
                </>
              )}

              <InstagramButton variant="gradient" showHandle fullWidth />
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="border border-[#171717]/10 bg-[#ECEAE5] p-6 sm:p-10 lg:col-span-7">
            <h3 className="font-display text-2xl font-bold text-[#171717]">
              Mesaj Gönderin
            </h3>
            <p className="mt-2 text-[14px] text-[#171717]/72">
              İade, değişim, model çeşitleri veya mağaza ziyaretiyle ilgili sorularınızı
              iletebilirsiniz.
            </p>

            {submitted ? (
              <div
                role="status"
                className="mt-8 border border-[#EEEEEE] bg-[#FFFFFF] p-7 text-center"
              >
                <CheckCircle2 className="mx-auto mb-3 h-8 w-8 text-[#C8A97E]" />
                <h4 className="font-display text-xl font-semibold text-[#171717]">
                  Mesajınız Kaydedildi (Önizleme)
                </h4>
                <p className="mx-auto mt-2 max-w-md text-[14px] leading-relaxed text-[#171717]/75">
                  Bu site şimdilik dijital vitrin önizlemesidir. Gerçek iletişim hattı
                  bağlandığında mesajlarınız doğrudan mağazaya iletilecektir.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 inline-flex min-h-[42px] items-center justify-center bg-[#171717] px-6 py-2.5 text-sm font-medium text-[#FFFFFF]"
                >
                  Yeni Mesaj Yaz
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-[13px] font-medium text-[#171717]"
                    >
                      Ad Soyad
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({...form, fullName: e.target.value})}
                      placeholder="Adınız ve soyadınız"
                      className="min-h-[46px] w-full border border-[#171717]/15 bg-[#FFFFFF] px-4 py-2.5 text-[14px] text-[#171717] placeholder:text-[#171717]/40 focus:border-[#171717] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-info"
                      className="mb-1.5 block text-[13px] font-medium text-[#171717]"
                    >
                      Telefon veya E-posta
                    </label>
                    <input
                      id="contact-info"
                      type="text"
                      required
                      value={form.contactInfo}
                      onChange={(e) => setForm({...form, contactInfo: e.target.value})}
                      placeholder="Size ulaşabileceğimiz bilgi"
                      className="min-h-[46px] w-full border border-[#171717]/15 bg-[#FFFFFF] px-4 py-2.5 text-[14px] text-[#171717] placeholder:text-[#171717]/40 focus:border-[#171717] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-[13px] font-medium text-[#171717]"
                  >
                    Konu
                  </label>
                  <select
                    id="contact-subject"
                    value={form.subject}
                    onChange={(e) => setForm({...form, subject: e.target.value})}
                    className="min-h-[46px] w-full border border-[#171717]/15 bg-[#FFFFFF] px-4 py-2.5 text-[14px] text-[#171717] focus:border-[#171717] focus:outline-none"
                  >
                    <option value="Ürün ve Model Bilgisi">Ürün ve Model Bilgisi</option>
                    <option value="İade ve Değişim Koşulları">
                      İade ve Değişim Koşulları
                    </option>
                    <option value="Mağaza Ziyareti ve Adres">
                      Mağaza Ziyareti ve Adres
                    </option>
                    <option value="Öneri ve Geri Bildirim">
                      Öneri ve Geri Bildirim
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-[13px] font-medium text-[#171717]"
                  >
                    Mesajınız
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({...form, message: e.target.value})}
                    placeholder="İncelemek istediğiniz model veya sorunuzu yazabilirsiniz..."
                    className="w-full resize-y border border-[#171717]/15 bg-[#FFFFFF] px-4 py-3 text-[14px] text-[#171717] placeholder:text-[#171717]/40 focus:border-[#171717] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-[13px] font-medium text-[#991B1B]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#171717] px-7 py-3 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#171717]/85 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  Mesajı Gönder
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
