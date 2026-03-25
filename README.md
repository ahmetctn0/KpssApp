# KpssApp

KPSS calisan kullanicilar icin gelistirilmis, notlardan veya soru bankasi dosyalarindan soru akisi olusturan bir Expo / React Native mobil uygulamasi.

## Ozellikler

- PDF veya metin dosyasi yukleyerek soru bankasi aktarma
- Not iceriginden API uzerinden yeni soru uretme
- Uretilen sorulari klasor bazli listeleme
- Soru ekrani uzerinde kalem ile cizim yapma
- Sorulara ozel not alma
- Cevap seceneklerini isaretleme ve yerel olarak saklama
- Kullanici tarafinda hata bildirimi kaydetme

## Kullanilan Teknolojiler

- Expo
- React Native
- AsyncStorage
- Axios
- expo-document-picker
- expo-file-system
- react-native-svg

## Proje Yapisi

```text
.
|-- App.js
|-- src
|   |-- components
|   |-- screens
|   `-- services
|-- assets
|-- app.json
`-- package.json
```

## Kurulum

Gereksinimler:

- Node.js
- npm
- Expo CLI veya `npx expo`
- Android Studio emulatoru, fiziksel cihaz veya Expo Go

Kurulum adimlari:

```bash
npm install
npm start
```

Kisayollar:

```bash
npm run android
npm run ios
npm run web
```

## Calisma Mantigi

Uygulama iki temel akis sunar:

1. `Soru bankasi aktar`: PDF veya metin dosyasi secilir ve backend servisine gonderilir.
2. `Soru olustur`: Not dosyasindan yeni sorular uretilir.

Sunucudan donen veri klasor olarak saklanir. Kullanici daha sonra bu klasorleri acip sorular arasinda gezebilir, cevap isaretleyebilir, cizim ekleyebilir ve not alabilir.

## API Baglantisi

Uygulama varsayilan olarak asagidaki backend adresine istek atar:

```text
http://129.159.28.71:8000
```


Soru uretimi icin kullanilan endpoint:

```text
POST /soru-uret/?mod=banka
POST /soru-uret/?mod=not
```

Backend kapaliysa veya erisilemiyorsa dosya yukleme ve soru uretme islemleri basarisiz olur.

## Yerel Veri Saklama

Asagidaki veriler cihazda `AsyncStorage` ile tutulur:

- soru klasorleri
- cizimler
- soru notlari
- secilen cevaplar
- kullanici ad ve soyad bilgisi

Ayrica hata kayitlari cihazda metin dosyasi olarak tutulur.

## Gelistirme Notlari

- Ana uygulama akisi [App.js](/c:/Users/Ahmet/Documents/question_app/KpssZekasi/App.js) icinde yonetilir.
- Ekran bilesenleri [src/screens](/c:/Users/Ahmet/Documents/question_app/KpssZekasi/src/screens) altindadir.
- Kalici veri ve log islemleri [src/services/storage.js](/c:/Users/Ahmet/Documents/question_app/KpssZekasi/src/services/storage.js) icinde toplanmistir.
