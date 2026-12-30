// Source dictionary: the translation key type is derived from this object.
export const tr = {
  'app.title': 'Kargo listesi',
  'app.description':
    'Kargo kayıtlarını tek bir ekranda arayın, filtreleyin ve sıralayın.',
  'languageSwitcher.label': 'Dil seçimi',
  'shipments.caption': 'Kargolar',
  'shipments.loading': 'Kargolar yükleniyor…',
  'shipments.error': 'Kargolar yüklenemedi.',
  'shipments.total': 'Toplam kayıt',
  'pagination.label': 'Sayfalar',
  'pagination.previous': 'Önceki',
  'pagination.next': 'Sonraki',
  'pagination.page': 'Sayfa',
  'column.trackingNumber': 'Takip numarası',
  'column.recipient': 'Alıcı',
  'column.origin': 'Çıkış',
  'column.destination': 'Varış',
  'column.status': 'Durum',
  'column.created': 'Oluşturulma',
  'column.weight': 'Ağırlık',
  'status.created': 'Oluşturuldu',
  'status.inTransit': 'Yolda',
  'status.outForDelivery': 'Dağıtımda',
  'status.delivered': 'Teslim edildi',
  'status.returned': 'İade edildi',
}

export type TranslationKey = keyof typeof tr
export type Dictionary = Record<TranslationKey, string>
