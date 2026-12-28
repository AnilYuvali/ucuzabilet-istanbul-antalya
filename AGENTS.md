# Proje talimatları

Bu dosya, projede çalışan bütün ajanlar (Claude, Codex) ve yeni açılan her sohbet için geçerlidir. Talimatları yalnızca burada tut. Projeye `CLAUDE.md` ya da `CLAUDE.local.md` ekleme; eklenirse Claude Code varsayılan olarak bu dosyayı okumayı bırakır.

Kullanıcıyla Türkçe konuş. Commit mesajları, PR'lar, kod yorumları ve README'ler İngilizcedir.

## Değişmez kural

Canlı sitelere yalnızca `main`'deki değişiklikler yansır. Başka bir branch ya da worktree canlı siteyi hiçbir şekilde etkilememeli. Vercel, GitHub Pages veya iş akışı ayarlarını bu kuralı bozacak şekilde değiştirme.

## Proje

- İstanbul–Antalya uçak bileti sayfasının React 19, Vite 6 ve Tailwind 3 ile yapılmış kopyası. Kaynağın tamamı `replica/` içinde.
- İçerik ve fiyatlar 21 Aralık 2026 tarihli anlık görüntüdür. Kapsam için `replica/README.md`, görsel kontroller için `replica/design-qa.md` dosyasına bak.
- Depo herkese açık. Gizli bilgi, anahtar ya da kişisel veri commit etme.

## Worktree'ler

Her ajan kendi klasöründe ve kendi branch'inde çalışır. Başka bir worktree'nin dosyalarına kullanıcı istemeden dokunma.

| Klasör | Branch | Port |
| --- | --- | --- |
| depo kökü | `main` | 5173 |
| `.worktrees/Claude Opus` | `claude-opus` | 5174 |
| `.worktrees/Claude Fable` | `claude-fable` | 5175 |
| `.worktrees/Codex Astra` | `codex-astra` | 5176 |
| `.worktrees/Claude Opus Juice Design` | `claude-opus-juice-design` | 5177 |

- 5173 yalnızca `main` içindir. Port doluysa başka porta geçme; portu hangi klasördeki sürecin tuttuğunu bul ve kullanıcıya söyle. Kendi başlatmadığın bir süreci izinsiz durdurma.
- Port, klasör adına göre `replica/vite.config.mjs` içindeki `worktreePorts` listesinden seçilir. Listede olmayan ya da adı değişen klasör 5173'e düşer ve `main` ile çakışır.
- `.worktrees/`, `.gitignore`'da değil, yerel `.git/info/exclude` dosyasında yok sayılır.

### Yeni worktree ekleme

1. `main`'in güncel halinden aç: `git worktree add -b <branch-adi> ".worktrees/<Klasör Adı>" main`. Branch adı küçük harfli ve tirelidir.
2. Yeni klasörün `replica/` dizininde `npm ci` çalıştır.
3. Sıradaki boş portu şu dört yere ekle: `replica/vite.config.mjs`, `.claude/launch.json`, `README.md` ve yukarıdaki tablo.
4. Derlemeyi, testleri ve portu dene.

### Worktree'leri güncelleme

`main`'e birleşen değişiklik diğer worktree'lere kendiliğinden gelmez. Kullanıcı isteyince, önce temiz olduklarını kontrol et, sonra her birinde `git merge --ff-only origin/main` çalıştırıp branch'i push et. Temiz olmayan ya da ileri sarılamayan worktree'yi atla ve kullanıcıya bildir.

## Çalıştırma ve kontrol

Komutlar `replica/` içinde çalışır:

```sh
npm ci
npm run dev
npm run build
node --test tests/*.test.mjs
```

- Testlerden önce derle; testler `dist/` çıktısını okur.
- `replica/.openai/hosting.json` depoda yoktur ve isteğe bağlıdır. Dosya yoksa Sites paketleme adımı ve ilgili test atlanır. Bu bir hata değildir.
- Derleme çıktısını (`replica/dist/`) commit etme ve depo köküne kopyalama. Kökteki eski derleme dosyaları bilerek silindi.
- Bir işi bitti saymadan önce derlemeyi ve testleri çalıştır, sonucu olduğu gibi bildir.

## Git akışı

- `main`'e doğrudan push yapma; değişiklikler PR ile birleşir.
- Commit, push, PR ve birleştirme adımlarını kullanıcı isteyince ya da onaylayınca yap. `main`'e birleştirmek canlı siteleri günceller.
- PR'ı kontroller geçtikten sonra merge commit ile birleştir.
- Yukarıdaki kalıcı worktree branch'lerini birleştirmeden sonra silme. Yalnızca kendi açtığın geçici branch'leri temizle.
- `.github/workflows/` altındaki dosyaları push etmek `gh` oturumunda `workflow` iznini gerektirir. Push reddedilirse kullanıcıdan `gh auth refresh -h github.com -s workflow` çalıştırmasını iste.

## Yayın

`main`'e birleşen her değişiklikten sonra siteler `replica/`'yı kendileri derler. Dosya kopyalamak gerekmez.

| Site | Yayınlayan |
| --- | --- |
| https://ub-from-to.anilyuvali.com | Vercel projesi `ucuzabilet-istanbul-antalya` |
| https://ucuzabilet-from-to-new.vercel.app | Vercel projesi `ucuzabilet-from-to-new` |
| https://anilyuvali.github.io/ucuzabilet-istanbul-antalya/ | GitHub Actions, `.github/workflows/pages.yml` |

- Vercel'de Production Branch `main`, Root Directory `replica`'dır. Derleme ayarları `replica/vercel.json` içindedir. Diğer branch'ler yalnızca preview oluşturur.
- Yalnızca `replica/` dışındaki dosyalar değişirse Vercel dağıtımı atlayabilir. Bu normaldir.
- GitHub Pages'in kaynağı "GitHub Actions" olmalıdır. İş akışı yalnızca `main`'den yayınlar.
- Pages siteyi bir alt yolda sunar; bu yüzden Vite'taki `base: "./"` ayarını koru.
- Birleştirmeden sonra dağıtımların başarılı olduğunu ve canlı sitelerin açıldığını kontrol et.

## Bu dosyayı güncel tut

Port, worktree, yayın ya da çalışma kuralı değişirse bu dosyayı aynı değişiklikte güncelle.
