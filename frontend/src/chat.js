// n8n-in rəsmi chat pəncərəsi. Ünvan .env-dən /api/ayarlar vasitəsilə gəlir.

// Paket bu xəta mətnini tərcümə etməyə imkan vermir, ona görə ekranda əvəz edirik.
const PAKET_XETASI = 'Error: Failed to receive response'
const XETA = 'Cavab almaq mümkün olmadı. Bir az sonra yenidən cəhd edin.'

export async function chatiQos() {
  try {
    const r = await fetch('/api/ayarlar')
    if (!r.ok) throw new Error(`/api/ayarlar: ${r.status}`)
    const { chat_url } = await r.json()
    if (!chat_url) throw new Error('.env faylında CHAT_URL yoxdur')

    // Ayrıca yüklənir ki, səhifənin açılışını ləngitməsin.
    const [{ createChat }, { watch }] = await Promise.all([
      import('@n8n/chat'),
      import('vue'),
      import('@n8n/chat/style.css'),
    ])
    await import('./chat.css')

    const app = createChat({
      webhookUrl: chat_url,
      mode: 'window',
      showWelcomeScreen: false,
      // Açıq olsa, n8n cavab verməyəndə yazı sahəsi yerinə başlanğıc düyməsi qalır.
      loadPreviousSession: false,
      initialMessages: ['Salam! Sualınızı yazın.'],
      // Paket yalnız "en" açarını tanıyır, mətnlər isə Azərbaycan dilindədir.
      i18n: {
        en: {
          title: 'Sual-cavab',
          subtitle: '',
          footer: '',
          getStarted: 'Yeni söhbət',
          inputPlaceholder: 'Sualınızı yazın…',
          closeButtonTooltip: 'Bağla',
          repostButton: 'Yenidən göndər',
          reuseButton: 'Yenidən istifadə et',
        },
      },
    })

    const { messages } = app.config.globalProperties.$chat
    watch(
      messages,
      (siyahi) => {
        for (const m of siyahi) if (m.text === PAKET_XETASI) m.text = XETA
      },
      { deep: true },
    )
  } catch (e) {
    console.error('Chat qoşulmadı:', e)
  }
}
